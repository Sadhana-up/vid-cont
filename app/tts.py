import asyncio
import logging
import threading
from collections.abc import Callable
from pathlib import Path
from typing import Any

import soundfile as sf

from app.ai.planner import apply_timing
from app.config import settings
from app.models import Lesson, Scene

logger = logging.getLogger(__name__)

BASE_DIR = Path(__file__).resolve().parent.parent
PUBLIC_AUDIO_DIR = BASE_DIR / "remotion" / "public" / "audio"
AUDIO_TAIL_SEC = 0.45

_kokoro: Any = None
_kokoro_lock = threading.Lock()


class TTSError(RuntimeError):
    pass


def _resolve(path_value: str) -> Path:
    path = Path(path_value)
    return path if path.is_absolute() else BASE_DIR / path


def _load_kokoro() -> Any:
    global _kokoro
    if _kokoro is not None:
        return _kokoro

    provider = settings.tts_provider.strip().lower()
    if provider != "kokoro":
        raise TTSError(f"Unsupported TTS provider: {settings.tts_provider}")

    model_path = _resolve(settings.tts_kokoro_model_path)
    voices_path = _resolve(settings.tts_kokoro_voices_path)
    if not model_path.is_file() or not voices_path.is_file():
        raise TTSError(
            "Kokoro TTS model files are missing. Run "
            "`uv run python scripts/download_kokoro.py` first."
        )

    try:
        from kokoro_onnx import Kokoro
    except ImportError as exc:
        raise TTSError(
            "kokoro-onnx is not installed. Run `uv sync` first."
        ) from exc

    logger.info("Loading Kokoro TTS model from %s", model_path)
    _kokoro = Kokoro(str(model_path), str(voices_path))
    return _kokoro


def _synthesize(text: str, output_path: Path) -> float:
    with _kokoro_lock:
        kokoro = _load_kokoro()
        try:
            samples, sample_rate = kokoro.create(
                text,
                voice=settings.tts_voice,
                speed=settings.tts_speed,
                lang=settings.tts_lang,
            )
        except Exception as exc:  # noqa: BLE001
            raise TTSError(f"Kokoro could not synthesize narration: {exc}") from exc

    if samples is None or len(samples) == 0 or sample_rate <= 0:
        raise TTSError("Kokoro returned empty audio.")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    temporary = output_path.with_name(f".{output_path.name}.tmp")
    sf.write(str(temporary), samples, sample_rate, format="WAV")
    temporary.replace(output_path)

    return len(samples) / float(sample_rate)


async def add_scene_audio(
    job_id: str,
    lesson: Lesson,
    on_progress: Callable[[int, int, str], None] | None = None,
) -> Lesson:
    """Generate Kokoro narration for every scene and re-time the lesson."""
    target_dir = PUBLIC_AUDIO_DIR / job_id
    target_dir.mkdir(parents=True, exist_ok=True)
    total = len(lesson.scenes)
    scenes: list[Scene] = []

    for index, scene in enumerate(lesson.scenes):
        text = (scene.narration or "").strip()
        if not text:
            scenes.append(scene)
            if on_progress is not None:
                on_progress(index + 1, total, scene.id)
            continue

        output_path = target_dir / f"{scene.id}.wav"
        duration = await asyncio.to_thread(_synthesize, text, output_path)
        relative_url = f"audio/{job_id}/{scene.id}.wav"
        scenes.append(
            scene.model_copy(
                update={
                    "audio_url": relative_url,
                    "audio_duration_sec": round(duration, 3),
                    "duration_sec": round(duration + AUDIO_TAIL_SEC, 2),
                }
            )
        )
        logger.info(
            "Job %s scene %s narration generated (%.2fs)",
            job_id,
            scene.id,
            duration,
        )
        if on_progress is not None:
            on_progress(index + 1, total, scene.id)

    updated = lesson.model_copy(update={"scenes": scenes})
    return apply_timing(updated)
