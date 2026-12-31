import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {clamp, chunk} from "../anim";
import {cardStyleFor, useTheme} from "../ThemeContext";
import {withAlpha} from "../themes";
import type {SceneProps} from "../types";

type Node = {
  title: string;
  detail: string;
};

const getNodes = (scene: SceneProps["scene"]): Node[] => {
  const props = scene.visual.props || {};
  const fromProps = Array.isArray(props.nodes)
    ? props.nodes.filter((item): item is string => typeof item === "string")
    : [];
  const raw = fromProps.length ? fromProps : scene.visual.elements || [];
  return raw
    .map((label) => label.trim())
    .filter(Boolean)
    .map((label) => {
      const separator = label.indexOf(":");
      if (separator > 0 && separator < label.length - 1) {
        return {
          title: label.slice(0, separator).trim(),
          detail: label.slice(separator + 1).trim(),
        };
      }
      return {title: label, detail: ""};
    });
};

const ArrowRight: React.FC<{progress: number; color?: string}> = ({
  progress,
  color,
}) => {
  const theme = useTheme();
  const stroke = color || theme.colors.accent;
  return (
    <svg
      width={74}
      height={44}
      viewBox="0 0 74 44"
      style={{
        flexShrink: 0,
        opacity: progress,
        transform: `translateX(${(1 - progress) * -14}px)`,
      }}
    >
      <line
        x1="6"
        y1="22"
        x2="54"
        y2="22"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="64"
        strokeDashoffset={64 * (1 - progress)}
      />
      <path
        d="M50 11 L66 22 L50 33"
        fill="none"
        stroke={stroke}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={clamp((progress - 0.45) / 0.55)}
      />
    </svg>
  );
};

const ArrowDown: React.FC<{progress: number}> = ({progress}) => {
  const theme = useTheme();
  return (
    <svg
      width={44}
      height={54}
      viewBox="0 0 44 54"
      style={{
        opacity: progress,
        transform: `translateY(${(1 - progress) * -10}px)`,
      }}
    >
      <line
        x1="22"
        y1="4"
        x2="22"
        y2="40"
        stroke={theme.colors.accent2}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="40"
        strokeDashoffset={40 * (1 - progress)}
      />
      <path
        d="M11 36 L22 50 L33 36"
        fill="none"
        stroke={theme.colors.accent2}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={clamp((progress - 0.45) / 0.55)}
      />
    </svg>
  );
};

export const DiagramScene: React.FC<SceneProps> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const {colors} = theme;
  const card = cardStyleFor(theme);
  const nodes = getNodes(scene);

  if (nodes.length === 0) {
    return null;
  }

  const perRow = nodes.length <= 3 ? nodes.length : nodes.length === 4 ? 2 : 3;
  const rows = chunk(nodes, perRow);
  const revealSpan = Math.max(28, duration * 0.56);
  const stagger = nodes.length > 1 ? revealSpan / nodes.length : 0;

  const titleSize = perRow <= 2 ? 38 : 32;
  const detailSize = perRow <= 2 ? 25 : 22;
  const badgeText = theme.isLight ? "#FFFFFF" : colors.bgDeep;

  const nodeDelay = (index: number) => 8 + index * stagger;

  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        right: 110,
        top: 168,
        bottom: 268,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        fontFamily: theme.fontFamily,
      }}
    >
      {rows.map((row, rowIndex) => {
        const globalOffset = rowIndex * perRow;
        return (
          <div
            key={rowIndex}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "stretch",
                justifyContent: "center",
                width: "100%",
                gap: 4,
              }}
            >
              {row.map((node, columnIndex) => {
                const index = globalOffset + columnIndex;
                const delay = nodeDelay(index);
                const progress = spring({
                  frame: Math.max(0, frame - delay),
                  fps,
                  config: {damping: 18, stiffness: 105, mass: 0.85},
                });
                const accent =
                  index % 3 === 0
                    ? colors.accent
                    : index % 3 === 1
                      ? colors.accent2
                      : colors.gold;
                const isCurrent =
                  frame >= delay &&
                  (index === nodes.length - 1 || frame < nodeDelay(index + 1));

                return (
                  <div
                    key={`${index}-${node.title}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    {columnIndex > 0 ? (
                      <ArrowRight
                        progress={clamp(
                          (frame - (delay - stagger * 0.45)) / (stagger * 0.55 || 10),
                        )}
                        color={accent}
                      />
                    ) : null}
                    <div
                      style={{
                        flex: 1,
                        minWidth: 0,
                        minHeight: perRow <= 2 ? 196 : 172,
                        padding: perRow <= 2 ? "30px 32px" : "24px 26px",
                        borderRadius: 28,
                        ...card,
                        border: `1.5px solid ${isCurrent ? withAlpha(accent, 0.66) : colors.panelBorder}`,
                        boxShadow: isCurrent
                          ? `${theme.cardShadow}, 0 0 38px ${withAlpha(accent, 0.22)}`
                          : card.boxShadow,
                        opacity: progress,
                        transform: `translateY(${(1 - progress) * 38}px) scale(${0.95 + progress * 0.05})`,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 14,
                            background: `linear-gradient(135deg, ${accent}, rgba(255,255,255,0.92))`,
                            color: badgeText,
                            fontSize: 21,
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            boxShadow: `0 8px 22px ${withAlpha(accent, 0.27)}`,
                          }}
                        >
                          {index + 1}
                        </div>
                        <div
                          style={{
                            width: 34,
                            height: 3,
                            borderRadius: 999,
                            background: accent,
                            opacity: 0.8,
                          }}
                        />
                      </div>
                      <div
                        style={{
                          fontFamily: theme.headingFamily,
                          fontSize: titleSize,
                          lineHeight: 1.18,
                          fontWeight: 700,
                          color: colors.text,
                          letterSpacing: -0.5,
                          textWrap: "balance",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {node.title}
                      </div>
                      {node.detail ? (
                        <div
                          style={{
                            fontSize: detailSize,
                            lineHeight: 1.32,
                            fontWeight: 500,
                            color: theme.detailText,
                            overflowWrap: "anywhere",
                          }}
                        >
                          {node.detail}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {rowIndex < rows.length - 1 ? (
              <div style={{height: 50, display: "flex", alignItems: "center"}}>
                <ArrowDown
                  progress={clamp(
                    (frame - (nodeDelay((rowIndex + 1) * perRow - 1) + stagger * 0.6)) /
                      14,
                  )}
                />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
