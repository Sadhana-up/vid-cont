import type {Lesson, TimedScene, Timeline} from "./types";

const WORDS_PER_SECOND = 2.5;
const DEFAULT_FPS = 30;

const positive = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

export const estimateFrames = (scene: TimedScene, fps: number): number => {
  if (positive(scene.duration_in_frames)) {
    return Math.max(1, Math.round(scene.duration_in_frames));
  }
  if (positive(scene.duration_sec)) {
    return Math.max(1, Math.round(scene.duration_sec * fps));
  }
  const words = (scene.narration || "").trim().split(/\s+/).filter(Boolean).length;
  const seconds = Math.max(3, words / WORDS_PER_SECOND || 3);
  return Math.max(1, Math.round(seconds * fps));
};

export const buildTimeline = (lesson: Lesson): Timeline => {
  const fps = positive(lesson.fps) ? Math.round(lesson.fps) : DEFAULT_FPS;
  const width = positive(lesson.width) ? Math.round(lesson.width) : 1920;
  const height = positive(lesson.height) ? Math.round(lesson.height) : 1080;

  let cursor = 0;
  const scenes: TimedScene[] = (lesson.scenes || []).map((scene, index) => {
    const duration = estimateFrames(scene as TimedScene, fps);
    const timed: TimedScene = {
      ...scene,
      id: scene.id || `s${index + 1}`,
      heading: scene.heading || lesson.title,
      narration: scene.narration || "",
      start_frame: cursor,
      duration_in_frames: duration,
    };
    cursor += duration;
    return timed;
  });

  return {
    scenes,
    totalFrames: Math.max(1, cursor),
    fps,
    width,
    height,
  };
};

export const activeSceneIndex = (scenes: TimedScene[], frame: number): number => {
  if (scenes.length === 0) {
    return -1;
  }
  for (let index = scenes.length - 1; index >= 0; index--) {
    if (frame >= scenes[index].start_frame) {
      return index;
    }
  }
  return 0;
};
