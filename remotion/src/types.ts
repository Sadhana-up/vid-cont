export type VisualType = "title" | "bullets" | "diagram" | "equation";

export type Visual = {
  type: VisualType;
  component?: string;
  instructions?: string;
  elements?: string[];
  bullets?: string[];
  props?: Record<string, unknown>;
  cache_key?: string | null;
};

export type Scene = {
  id: string;
  heading: string;
  description?: string;
  narration: string;
  keywords?: string[];
  visual: Visual;
  duration_sec?: number | null;
  start_sec?: number | null;
  end_sec?: number | null;
  audio_url?: string | null;
  audio_duration_sec?: number | null;
  start_frame?: number | null;
  duration_in_frames?: number | null;
};

export type Lesson = {
  schema_version?: string;
  question?: string | null;
  title: string;
  subject?: string;
  summary?: string;
  theme?: string | null;
  language?: string;
  fps?: number;
  width?: number;
  height?: number;
  total_duration_sec?: number | null;
  scenes: Scene[];
};

export type TimedScene = Scene & {
  start_frame: number;
  duration_in_frames: number;
};

export type SceneProps = {
  scene: TimedScene;
  index: number;
  total: number;
  lesson: Lesson;
  duration: number;
};

export type Timeline = {
  scenes: TimedScene[];
  totalFrames: number;
  fps: number;
  width: number;
  height: number;
};
