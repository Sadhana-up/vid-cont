import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {clamp} from "../anim";
import {cardStyleFor, useTheme} from "../ThemeContext";
import {withAlpha} from "../themes";
import type {SceneProps} from "../types";

const pickTitle = (scene: SceneProps["scene"]): {headline: string; sub: string} => {
  const props = scene.visual.props || {};
  const elements = scene.visual.elements || [];
  const headline =
    (typeof props.headline === "string" && props.headline) ||
    elements[0] ||
    scene.heading;
  const sub =
    (typeof props.subheadline === "string" && props.subheadline) ||
    elements.slice(1).join(" ") ||
    "";
  return {headline, sub};
};

export const TitleScene: React.FC<SceneProps> = ({scene, index, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const {colors} = theme;
  const {headline, sub} = pickTitle(scene);

  const headlineDelay = 8;
  const subDelay = 24;
  const chipDelay = 40;

  const headlineIn = spring({
    frame: Math.max(0, frame - headlineDelay),
    fps,
    config: {damping: 180, stiffness: 110, mass: 0.8},
  });
  const lineProgress = clamp((frame - subDelay + 6) / 22);
  const subIn = spring({
    frame: Math.max(0, frame - subDelay),
    fps,
    config: {damping: 190, stiffness: 120, mass: 0.7},
  });
  const chipIn = clamp((frame - chipDelay) / 16);

  const headlineSize = headline.length > 42 ? 78 : headline.length > 28 ? 92 : 110;
  const float = Math.sin(frame / 26) * 8;
  const ringScale = interpolate(
    frame,
    [0, Math.max(1, duration)],
    [0.86, 1.08],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: theme.fontFamily,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          borderRadius: "50%",
          border: `1.5px solid ${withAlpha(colors.accent, 0.16)}`,
          transform: `scale(${ringScale})`,
          boxShadow: `inset 0 0 120px ${withAlpha(colors.accent, 0.06)}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1020,
          height: 1020,
          borderRadius: "50%",
          border: `1px dashed ${withAlpha(colors.accent2, 0.14)}`,
          transform: `scale(${ringScale}) rotate(${frame * 0.12}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 230,
          top: 250,
          fontFamily: theme.headingFamily,
          fontSize: 260,
          fontWeight: 800,
          color: theme.numberWatermark,
          lineHeight: 1,
          letterSpacing: -10,
          transform: `translateY(${float}px)`,
          userSelect: "none",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      <div
        style={{
          zIndex: 1,
          width: 1380,
          padding: "64px 78px",
          textAlign: "center",
          ...cardStyleFor(theme),
          opacity: headlineIn,
          transform: `translateY(${(1 - headlineIn) * 64}px) scale(${0.94 + headlineIn * 0.06})`,
        }}
      >
        <div
          style={{
            fontSize: 23,
            fontWeight: 700,
            letterSpacing: 4.5,
            textTransform: "uppercase",
            color: colors.accentSoft,
            marginBottom: 26,
            opacity: chipIn,
            transform: `translateY(${(1 - chipIn) * 12}px)`,
          }}
        >
          Scene {String(index + 1).padStart(2, "0")} · {scene.heading}
        </div>

        <div
          style={{
            fontFamily: theme.headingFamily,
            fontSize: headlineSize,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: -2.6,
            color: colors.text,
            textShadow: theme.headingTextShadow,
            textWrap: "balance",
          }}
        >
          {headline}
        </div>

        <div
          style={{
            margin: "34px auto 0",
            height: 7,
            width: `${lineProgress * 260}px`,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${colors.accent}, ${colors.accent2}, ${colors.gold})`,
            boxShadow: `0 0 28px ${withAlpha(colors.accent, 0.4)}`,
          }}
        />

        {sub ? (
          <div
            style={{
              marginTop: 34,
              fontSize: sub.length > 72 ? 38 : 44,
              fontWeight: 550,
              lineHeight: 1.32,
              color: theme.softText,
              textWrap: "balance",
              opacity: subIn,
              transform: `translateY(${(1 - subIn) * 26}px)`,
            }}
          >
            {sub}
          </div>
        ) : null}

        {(scene.keywords || []).length > 0 ? (
          <div
            style={{
              marginTop: 40,
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 14,
              opacity: chipIn,
              transform: `translateY(${(1 - chipIn) * 18}px)`,
            }}
          >
            {(scene.keywords || []).map((keyword) => (
              <span
                key={keyword}
                style={{
                  padding: "10px 22px",
                  borderRadius: 999,
                  background: withAlpha(colors.accent, 0.11),
                  border: `1.5px solid ${withAlpha(colors.accentSoft, 0.32)}`,
                  color: colors.accentSoft,
                  fontSize: 24,
                  fontWeight: 600,
                  letterSpacing: 0.3,
                }}
              >
                {keyword}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};
