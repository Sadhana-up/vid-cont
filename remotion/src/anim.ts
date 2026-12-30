import type {CSSProperties} from "react";
import {spring} from "remotion";

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const enter = (
  frame: number,
  fps: number,
  delay = 0,
  damping = 200,
): number => {
  const local = frame - delay;
  if (local < 0) {
    return 0;
  }
  return spring({
    frame: local,
    fps,
    config: {damping, stiffness: 120, mass: 0.7},
  });
};

export const fadeIn = (frame: number, delay = 0, length = 12): number =>
  clamp((frame - delay) / Math.max(1, length));

export const riseStyle = (
  progress: number,
  distance = 44,
  extra: CSSProperties = {},
): CSSProperties => ({
  opacity: progress,
  transform: `translateY(${(1 - progress) * distance}px) scale(${0.97 + progress * 0.03})`,
  ...extra,
});

export const chunk = <T,>(items: T[], size: number): T[][] => {
  const rows: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    rows.push(items.slice(index, index + size));
  }
  return rows;
};
