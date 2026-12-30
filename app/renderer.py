import asyncio
import logging
import re
import time
from collections.abc import Callable
from pathlib import Path

from app.config import settings

logger = logging.getLogger(__name__)

BASE_DIR = Path(__file__).resolve().parent.parent
REMOTION_DIR = BASE_DIR / "remotion"
VIDEOS_DIR = BASE_DIR / "output" / "videos"
RENDER_SCRIPT = REMOTION_DIR / "scripts" / "render.mjs"
REMOTION_BIN = REMOTION_DIR / "node_modules" / ".bin" / "remotion"

_render_lock = asyncio.Lock()
_PROGRESS_RE = re.compile(r"\b(Rendered|Encoded)\s+(\d+)/(\d+)")


class RenderError(RuntimeError):
    pass


def _render_progress(log_path: Path) -> tuple[int, str] | None:
    try:
        text = log_path.read_text(encoding="utf-8", errors="replace")
    except OSError:
        return None
    matches = _PROGRESS_RE.findall(text)
    if not matches:
        return None
    stage, done_text, total_text = matches[-1]
    done = int(done_text)
    total = max(1, int(total_text))
    fraction = min(1.0, done / total)
    if stage == "Encoded":
        progress = 95 + round(fraction * 4)
        message = f"Encoding video... {round(fraction * 100)}%"
    else:
        progress = 84 + round(fraction * 10)
        message = f"Rendering video... {round(fraction * 100)}%"
    return progress, message


def _log_tail(log_path: Path, lines: int = 25) -> str:
    try:
        text = log_path.read_text(encoding="utf-8", errors="replace")
    except OSError:
        return ""
    return "\n".join(text.splitlines()[-lines:])


async def render_lesson(
    job_id: str,
    lesson_path: Path,
    on_progress: Callable[[int, str], None] | None = None,
) -> Path:
    """Render a saved lesson JSON to MP4 using the Remotion engine."""
    if not RENDER_SCRIPT.is_file() or not REMOTION_BIN.exists():
        raise RenderError(
            "Remotion is not installed. Run `npm install` inside remotion/."
        )

    VIDEOS_DIR.mkdir(parents=True, exist_ok=True)
    output_path = VIDEOS_DIR / f"{job_id}.mp4"
    log_path = VIDEOS_DIR / f"{job_id}.render.log"

    async with _render_lock:
        with log_path.open("wb") as log_file:
            try:
                proc = await asyncio.create_subprocess_exec(
                    "node",
                    str(RENDER_SCRIPT),
                    str(lesson_path),
                    str(output_path),
                    cwd=str(REMOTION_DIR),
                    stdout=log_file,
                    stderr=asyncio.subprocess.STDOUT,
                )
            except FileNotFoundError as exc:
                raise RenderError("Node.js is not available on this server.") from exc

            deadline = time.monotonic() + settings.remotion_render_timeout_seconds
            last_progress = -1
            while proc.returncode is None:
                try:
                    await asyncio.wait_for(proc.wait(), timeout=1.5)
                except asyncio.TimeoutError:
                    pass

                if proc.returncode is not None:
                    break
                if time.monotonic() > deadline:
                    proc.kill()
                    await proc.wait()
                    raise RenderError("Video rendering timed out.")

                update = _render_progress(log_path)
                if update is not None and on_progress is not None:
                    progress, message = update
                    if progress > last_progress:
                        last_progress = progress
                        on_progress(progress, message)

        if proc.returncode != 0 or not output_path.is_file():
            logger.error(
                "Remotion render failed for job %s (exit %s):\n%s",
                job_id,
                proc.returncode,
                _log_tail(log_path),
            )
            output_path.unlink(missing_ok=True)
            raise RenderError("Video rendering failed.")

    return output_path
