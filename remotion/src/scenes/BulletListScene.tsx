import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {cardStyleFor, useTheme} from "../ThemeContext";
import {withAlpha} from "../themes";
import type {SceneProps} from "../types";

const getItems = (scene: SceneProps["scene"]): string[] => {
  const props = scene.visual.props || {};
  const fromProps = Array.isArray(props.items)
    ? props.items.filter((item): item is string => typeof item === "string")
    : [];
  const items = fromProps.length
    ? fromProps
    : (scene.visual.bullets || []).filter(Boolean);
  return items.map((item) => item.trim()).filter(Boolean);
};

export const BulletListScene: React.FC<SceneProps> = ({
  scene,
  duration,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const {colors} = theme;
  const card = cardStyleFor(theme);
  const items = getItems(scene);

  if (items.length === 0) {
    return null;
  }

  const columns = items.length <= 3 ? 1 : 2;
  const revealSpan = Math.max(24, duration * 0.58);
  const stagger = items.length > 1 ? revealSpan / items.length : 0;
  const longest = Math.max(...items.map((item) => item.length));
  const fontSize = longest > 72 ? 30 : longest > 52 ? 34 : 38;
  const badgeText = theme.isLight ? "#FFFFFF" : colors.bgDeep;

  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        top: 170,
        bottom: 270,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: theme.fontFamily,
      }}
    >
      <div
        style={{
          width: columns === 1 ? 1320 : 1620,
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap: columns === 1 ? 24 : 28,
        }}
      >
        {items.map((item, index) => {
          const delay = 10 + index * stagger;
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
          const isLatest =
            frame >= delay &&
            (index === items.length - 1 ||
              frame < 10 + (index + 1) * stagger);

          return (
            <div
              key={`${index}-${item}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: columns === 1 ? "28px 38px" : "34px 34px",
                borderRadius: 26,
                ...card,
                border: `1.5px solid ${isLatest ? withAlpha(accent, 0.6) : colors.panelBorder}`,
                boxShadow: isLatest
                  ? `${theme.cardShadow}, 0 0 34px ${withAlpha(accent, 0.2)}`
                  : card.boxShadow,
                opacity: progress,
                transform: `translateY(${(1 - progress) * 42}px) scale(${0.96 + progress * 0.04})`,
                minHeight: columns === 1 ? 126 : 176,
              }}
            >
              <div
                style={{
                  width: 66,
                  height: 66,
                  flexShrink: 0,
                  borderRadius: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  fontWeight: 800,
                  color: badgeText,
                  background: `linear-gradient(135deg, ${accent}, #FFFFFF)`,
                  boxShadow: `0 10px 26px ${withAlpha(accent, 0.27)}`,
                  letterSpacing: -0.5,
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </div>
              <div
                style={{
                  fontFamily: theme.headingFamily,
                  fontSize,
                  lineHeight: 1.3,
                  fontWeight: 600,
                  color: colors.text,
                  letterSpacing: -0.3,
                  textWrap: "balance",
                }}
              >
                {item}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
