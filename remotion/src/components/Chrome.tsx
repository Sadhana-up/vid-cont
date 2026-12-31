import {useMemo} from "react";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";
import {clamp} from "../anim";
import {useTheme} from "../ThemeContext";
import {withAlpha} from "../themes";
import {activeSceneIndex} from "../timeline";
import type {Lesson, TimedScene} from "../types";
import {Presenter} from "./Presenter";

type Props = {
  lesson: Lesson;
  scenes: TimedScene[];
};

const splitSentences = (text: string): string[] => {
  const trimmed = text.trim();
  if (!trimmed) {
    return [];
  }
  const parts = trimmed.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g);
  return (parts || [trimmed]).map((part) => part.trim()).filter(Boolean);
};

const SpeakerBars: React.FC<{frame: number}> = ({frame}) => {
  const theme = useTheme();
  const heights = [0.45, 0.9, 0.65, 1, 0.55].map((base, index) => {
    const wave = 0.55 + 0.45 * Math.sin(frame / 4 + index * 1.15);
    return 8 + base * wave * 20;
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        height: 30,
        flexShrink: 0,
      }}
    >
      {heights.map((height, index) => (
        <div
          key={index}
          style={{
            width: 4,
            height,
            borderRadius: 4,
            background: theme.colors.accent,
            opacity: 0.9,
          }}
        />
      ))}
    </div>
  );
};

const Captions: React.FC<{
  scene: TimedScene;
  frame: number;
  fps: number;
}> = ({scene, frame, fps}) => {
  const theme = useTheme();
  const sentences = useMemo(
    () => splitSentences(scene.narration || ""),
    [scene.narration],
  );

  if (sentences.length === 0) {
    return null;
  }

  const local = frame - scene.start_frame;
  const progress = clamp(local / Math.max(1, scene.duration_in_frames));
  const weights = sentences.map((sentence) => sentence.length + 20);
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);

  let target = progress * totalWeight;
  let active = sentences.length - 1;
  let startWeight = 0;
  for (let index = 0; index < weights.length; index++) {
    if (target <= weights[index] || index === weights.length - 1) {
      active = index;
      break;
    }
    target -= weights[index];
    startWeight += weights[index];
  }

  const startFrame = Math.round(
    (startWeight / totalWeight) * scene.duration_in_frames,
  );
  const endFrame = Math.round(
    ((startWeight + weights[active]) / totalWeight) * scene.duration_in_frames,
  );
  const fadeFrames = Math.max(4, Math.min(9, fps / 3));
  const fadeIn = clamp((local - startFrame) / fadeFrames);
  const fadeOut =
    active === sentences.length - 1
      ? 1
      : clamp((endFrame - local) / fadeFrames);
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        left: 84,
        right: 340,
        bottom: 46,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "22px 28px",
        borderRadius: 24,
        background: theme.captionBackground,
        border: `1.5px solid ${theme.captionBorder}`,
        boxShadow: theme.captionShadow,
        backdropFilter: "blur(18px)",
        minHeight: 108,
      }}
    >
      <SpeakerBars frame={frame} />
      <div
        style={{
          fontFamily: theme.fontFamily,
          fontSize: 31,
          lineHeight: 1.38,
          fontWeight: 500,
          color: theme.colors.text,
          opacity: 0.35 + opacity * 0.65,
          transform: `translateY(${(1 - opacity) * 6}px)`,
          letterSpacing: 0.1,
          textShadow: theme.isLight
            ? "none"
            : "0 2px 12px rgba(0, 0, 0, 0.45)",
        }}
      >
        {sentences[active]}
      </div>
    </div>
  );
};

export const Chrome: React.FC<Props> = ({lesson, scenes}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const {colors} = theme;
  const sceneIndex = activeSceneIndex(scenes, frame);
  const scene = scenes[sceneIndex];

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        fontFamily: theme.fontFamily,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 34,
          left: 84,
          right: 84,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 32,
        }}
      >
        <div style={{maxWidth: 1280}}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              fontWeight: 650,
              letterSpacing: 2.2,
              textTransform: "uppercase",
              color: colors.accentSoft,
              opacity: 0.95,
            }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: colors.accent,
                boxShadow: `0 0 18px ${withAlpha(colors.accent, 0.8)}`,
                display: "inline-block",
              }}
            />
            {lesson.title}
          </div>
          {scene ? (
            <div
              style={{
                marginTop: 8,
                fontFamily: theme.headingFamily,
                fontSize: 46,
                fontWeight: 750,
                lineHeight: 1.12,
                color: colors.text,
                letterSpacing: -0.8,
                textShadow: theme.headingTextShadow,
              }}
            >
              {scene.heading}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 12,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              padding: "9px 20px",
              borderRadius: 999,
              background: withAlpha(colors.accent, 0.12),
              border: `1.5px solid ${withAlpha(colors.accent, 0.38)}`,
              color: colors.accentSoft,
              fontSize: 22,
              fontWeight: 650,
              letterSpacing: 0.4,
            }}
          >
            {lesson.subject || "Lesson"}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 8,
              color: colors.muted,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            <span style={{color: colors.text, fontSize: 32, fontWeight: 800}}>
              {String(Math.max(1, sceneIndex + 1)).padStart(2, "0")}
            </span>
            / {String(Math.max(1, scenes.length)).padStart(2, "0")}
          </div>
        </div>
      </div>

      {scene ? <Captions scene={scene} frame={frame} fps={fps} /> : null}
      <Presenter />

      {/* Timeline progress bar */}
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          bottom: 22,
          height: 8,
          display: "flex",
          gap: 8,
        }}
      >
        {scenes.map((item, index) => {
          const localProgress = clamp(
            (frame - item.start_frame) / Math.max(1, item.duration_in_frames),
          );
          const isActive = index === sceneIndex;
          return (
            <div
              key={item.id}
              style={{
                flex: item.duration_in_frames,
                borderRadius: 999,
                background: theme.progressTrack,
                overflow: "hidden",
                boxShadow: isActive
                  ? `0 0 14px ${withAlpha(colors.accent, 0.35)}`
                  : undefined,
              }}
            >
              <div
                style={{
                  width: `${localProgress * 100}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: isActive
                    ? `linear-gradient(90deg, ${colors.accent}, ${colors.accent2})`
                    : withAlpha(colors.accentSoft, 0.55),
                }}
              />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
