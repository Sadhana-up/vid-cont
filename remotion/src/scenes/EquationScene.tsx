import {Fragment} from "react";
import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {clamp} from "../anim";
import {cardStyle, colors, fontFamily, mathFamily} from "../theme";
import type {SceneProps} from "../types";

const normalizeExpression = (value: string): string =>
  value
    .replace(/\*/g, " × ")
    .replace(/->/g, " → ")
    .replace(/\s+/g, " ")
    .trim();

const MathText: React.FC<{text: string}> = ({text}) => {
  const tokens = normalizeExpression(text).split(
    /(\^\{[^}]+\}|\^[A-Za-z0-9+\-]+|_\{[^}]+\}|_[A-Za-z0-9]+)/g,
  );

  return (
    <>
      {tokens.map((token, index) => {
        if (token.startsWith("^{") && token.endsWith("}")) {
          return <sup key={index}>{token.slice(2, -1)}</sup>;
        }
        if (token.startsWith("^") && token.length > 1) {
          return <sup key={index}>{token.slice(1)}</sup>;
        }
        if (token.startsWith("_{") && token.endsWith("}")) {
          return <sub key={index}>{token.slice(2, -1)}</sub>;
        }
        if (token.startsWith("_") && token.length > 1) {
          return <sub key={index}>{token.slice(1)}</sub>;
        }
        return <Fragment key={index}>{token}</Fragment>;
      })}
    </>
  );
};

const getExpressions = (scene: SceneProps["scene"]): string[] => {
  const props = scene.visual.props || {};
  const fromProps = Array.isArray(props.expressions)
    ? props.expressions.filter(
        (item): item is string => typeof item === "string",
      )
    : [];
  const raw = fromProps.length ? fromProps : scene.visual.elements || [];
  return raw.map((item) => item.trim()).filter(Boolean);
};

export const EquationScene: React.FC<SceneProps> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const expressions = getExpressions(scene);

  if (expressions.length === 0) {
    return null;
  }

  const [formula, ...notes] = expressions;
  const formulaIn = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 170, stiffness: 100, mass: 0.85},
  });
  const underline = clamp((frame - 22) / 24);
  const noteStagger = notes.length > 0 ? Math.max(16, duration * 0.3 / notes.length) : 0;
  const formulaSize = formula.length > 46 ? 64 : formula.length > 30 ? 78 : 92;
  const glowShift = Math.sin(frame / 30) * 8;

  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        top: 168,
        bottom: 268,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 38,
        fontFamily,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 1500,
          padding: "58px 72px 50px",
          borderRadius: 34,
          ...cardStyle,
          background:
            "linear-gradient(150deg, rgba(23, 42, 78, 0.86), rgba(9, 17, 34, 0.9))",
          opacity: formulaIn,
          transform: `translateY(${(1 - formulaIn) * 46}px) scale(${0.94 + formulaIn * 0.06})`,
          textAlign: "center",
          boxShadow: `0 30px 90px rgba(0,0,0,0.48), 0 0 70px ${colors.accent}${Math.round(
            0.1 * 255 + glowShift,
          )
            .toString(16)
            .padStart(2, "0")}`,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 4.2,
            textTransform: "uppercase",
            color: colors.accentSoft,
            marginBottom: 28,
          }}
        >
          Key Expression
        </div>
        <div
          style={{
            fontFamily: mathFamily,
            fontSize: formulaSize,
            lineHeight: 1.25,
            color: colors.text,
            letterSpacing: 0.4,
            textShadow: "0 10px 36px rgba(0, 0, 0, 0.5)",
            overflowWrap: "anywhere",
          }}
        >
          <MathText text={formula} />
        </div>
        <div
          style={{
            margin: "34px auto 0",
            height: 6,
            width: `${underline * 72}%`,
            borderRadius: 999,
            background: `linear-gradient(90deg, transparent, ${colors.gold}, ${colors.accent}, ${colors.accent2}, transparent)`,
            boxShadow: `0 0 24px ${colors.gold}55`,
          }}
        />
      </div>

      {notes.length > 0 ? (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 22,
            width: "100%",
            maxWidth: 1500,
          }}
        >
          {notes.map((note, index) => {
            const delay = 34 + index * noteStagger;
            const progress = spring({
              frame: Math.max(0, frame - delay),
              fps,
              config: {damping: 18, stiffness: 110, mass: 0.8},
            });
            const accent = index % 2 === 0 ? colors.accent : colors.accent2;
            return (
              <div
                key={`${index}-${note}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "22px 34px",
                  borderRadius: 22,
                  background: "rgba(13, 24, 45, 0.86)",
                  border: `1.5px solid ${accent}66`,
                  boxShadow: `0 18px 44px rgba(0,0,0,0.36), 0 0 26px ${accent}24`,
                  opacity: progress,
                  transform: `translateY(${(1 - progress) * 30}px) scale(${0.96 + progress * 0.04})`,
                  maxWidth: 1320,
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: accent,
                    boxShadow: `0 0 14px ${accent}`,
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    fontFamily: mathFamily,
                    fontSize: 34,
                    fontWeight: 600,
                    color: "#D9E7FB",
                    lineHeight: 1.28,
                    overflowWrap: "anywhere",
                  }}
                >
                  <MathText text={note} />
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};
