import logging
from pathlib import Path

from app.ai import run_plan, stream_research
from app.ai.moderator import PolicyViolationError, check_question
from app.config import settings
from app.models import JobStatus, Lesson
from app.renderer import RenderError, render_lesson
from app.store import store
from app.tts import TTSError, add_scene_audio

logger = logging.getLogger(__name__)

LESSONS_DIR = Path(__file__).resolve().parent.parent / "output" / "lessons"

_POLICY_MESSAGES = {
    "harmful": (
        "I can't help with harmful or unsafe requests. Please ask an "
        "educational question instead."
    ),
    "non_educational": (
        "This app only creates educational explanations. Try asking about a "
        "concept, event, or subject you want to understand."
    ),
    "prompt_injection": (
        "Please ask a normal educational question about a topic you want to "
        "learn."
    ),
}
_DEFAULT_POLICY_MESSAGE = (
    "This question is outside the app's educational scope. Please ask a "
    "learning question."
)


def save_lesson_json(job_id: str, lesson: Lesson) -> Path:
    LESSONS_DIR.mkdir(parents=True, exist_ok=True)
    path = LESSONS_DIR / f"{job_id}.json"
    path.write_text(lesson.model_dump_json(indent=2) + "\n", encoding="utf-8")
    return path


def _policy_message(category: str) -> str:
    return _POLICY_MESSAGES.get(category, _DEFAULT_POLICY_MESSAGE)


async def run_pipeline(job_id: str, question: str) -> None:
    """Background job: question -> policy gate -> research -> lesson/storyboard.

    Later stages slot in here: TTS per scene, ffprobe duration, enqueue render.
    """
    try:
        store.update(
            job_id,
            progress=5,
            message="Reviewing the question...",
        )
        decision = await check_question(question)
        if not decision.allowed:
            raise PolicyViolationError(decision.category)

        store.update(
            job_id,
            status=JobStatus.scripting,
            progress=10,
            message="Analyzing the question...",
        )

        store.update(
            job_id,
            progress=22,
            message="Writing the explanation...",
        )

        research_chunks: list[str] = []
        research = ""
        async for chunk in stream_research(question):
            research_chunks.append(chunk)
            research = "".join(research_chunks)
            store.update(
                job_id,
                progress=min(58, 22 + len(research) // 30),
                message="Writing the explanation...",
                research=research,
            )

        research = research.strip()
        if not research:
            raise RuntimeError("The researcher agent returned an empty response.")
        if research == "OUT_OF_SCOPE":
            raise RuntimeError("The question is outside the app's educational scope.")

        store.update(
            job_id,
            progress=60,
            message="Explanation ready. Planning the scenes with ADK...",
            research=research,
        )

        lesson = await run_plan(question, research)

        if not settings.render_enabled:
            lesson_file = save_lesson_json(job_id, lesson)
            store.update(
                job_id,
                progress=100,
                message="Storyboard ready.",
                lesson=lesson,
                lesson_file=str(lesson_file),
                status=JobStatus.storyboard_ready,
            )
            return

        if settings.tts_enabled:
            store.update(
                job_id,
                progress=64,
                message="Storyboard ready. Generating narration voice over...",
                lesson=lesson,
                status=JobStatus.voicing,
            )

            def tts_progress(done: int, total: int, scene_id: str) -> None:
                progress = 64 + round(16 * done / max(1, total))
                store.update(
                    job_id,
                    progress=progress,
                    message=(
                        "Generating narration voice over... "
                        f"scene {done}/{total}"
                    ),
                )

            try:
                lesson = await add_scene_audio(
                    job_id, lesson, on_progress=tts_progress
                )
            except TTSError as exc:
                logger.exception("Job %s voice generation failed", job_id)
                store.update(
                    job_id,
                    status=JobStatus.error,
                    progress=100,
                    message="Voice generation failed.",
                    error=(
                        "The narration audio could not be generated. Check the "
                        "Kokoro TTS setup and try again."
                    ),
                )
                return

        lesson_file = save_lesson_json(job_id, lesson)

        store.update(
            job_id,
            progress=82,
            message="Storyboard ready. Rendering the video with Remotion...",
            lesson=lesson,
            lesson_file=str(lesson_file),
            status=JobStatus.rendering,
        )

        def render_progress(progress: int, message: str) -> None:
            store.update(job_id, progress=progress, message=message)

        try:
            video_file = await render_lesson(
                job_id, lesson_file, on_progress=render_progress
            )
        except RenderError as exc:
            logger.exception("Job %s video rendering failed", job_id)
            store.update(
                job_id,
                status=JobStatus.error,
                progress=100,
                message="Video rendering failed.",
                error=(
                    "The storyboard was created, but the video could not be "
                    "rendered. Please try again."
                ),
            )
            return

        store.update(
            job_id,
            progress=100,
            message="Video ready.",
            video_file=str(video_file),
            video_url=f"/api/jobs/{job_id}/video",
            status=JobStatus.done,
        )
    except PolicyViolationError as exc:
        logger.info("Job %s blocked by policy (%s)", job_id, exc.category)
        store.update(
            job_id,
            status=JobStatus.error,
            progress=100,
            message="Question not accepted.",
            error=_policy_message(exc.category),
        )
    except Exception:  # noqa: BLE001
        logger.exception("Job %s failed", job_id)
        store.update(
            job_id,
            status=JobStatus.error,
            progress=100,
            message="Something went wrong.",
            error=(
                "Something went wrong while generating this explanation. "
                "Please try again."
            ),
        )
