import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../ThemeContext";
import {withAlpha, type Theme} from "../themes";

const DotsBackground: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 110) * 90;
  const driftY = Math.cos(frame / 140) * 60;
  const pulse = interpolate(Math.sin(frame / 45), [-1, 1], [0.75, 1]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 18% 12%, ${withAlpha(theme.colors.accent, 0.16)} 0%, ${theme.colors.bg} 46%, ${theme.colors.bgDeep} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${withAlpha(theme.colors.accentSoft, 0.16)} 1.5px, transparent 1.5px)`,
          backgroundSize: "46px 46px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 42%, black 30%, transparent 100%)",
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          left: -280 + driftX,
          top: -360 + driftY,
          background: `radial-gradient(circle, ${withAlpha(theme.colors.accent, 0.24)} 0%, transparent 68%)`,
          filter: "blur(20px)",
          opacity: pulse,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 860,
          height: 860,
          borderRadius: "50%",
          right: -300 - driftX * 0.6,
          bottom: -420 - driftY * 0.7,
          background: `radial-gradient(circle, ${withAlpha(theme.colors.accent2, 0.22)} 0%, transparent 68%)`,
          filter: "blur(22px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(4, 8, 18, 0.28) 0%, rgba(4, 8, 18, 0) 24%, rgba(4, 8, 18, 0.5) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const PaperBackground: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 130) * 36;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 20% 12%, #FFFBF0 0%, ${theme.colors.bg} 46%, ${theme.colors.bgDeep} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `repeating-linear-gradient(to bottom, ${withAlpha(theme.colors.text, 0.065)} 0px, ${withAlpha(theme.colors.text, 0.065)} 1px, transparent 1px, transparent 48px)`,
          backgroundPosition: "0 118px",
          opacity: 0.8,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 124,
          top: 0,
          bottom: 0,
          width: 2,
          background: withAlpha(theme.colors.danger, 0.16),
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 920,
          height: 920,
          borderRadius: "50%",
          right: -360 - drift,
          top: -360,
          background: `radial-gradient(circle, ${withAlpha(theme.colors.gold, 0.22)} 0%, transparent 68%)`,
          filter: "blur(18px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 760,
          height: 760,
          borderRadius: "50%",
          left: -300 + drift,
          bottom: -380,
          background: `radial-gradient(circle, ${withAlpha(theme.colors.accent, 0.12)} 0%, transparent 68%)`,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${withAlpha(theme.colors.text, 0.035)} 1px, transparent 1px)`,
          backgroundSize: "13px 13px",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 0 160px rgba(122, 92, 45, 0.14)",
        }}
      />
    </AbsoluteFill>
  );
};

const ChalkBackground: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 100) * 30;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 38%, #1C4C3E 0%, ${theme.colors.bg} 52%, ${theme.colors.bgDeep} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${withAlpha(theme.colors.text, 0.05)} 1px, transparent 1.5px), radial-gradient(${withAlpha(theme.colors.text, 0.035)} 1px, transparent 1.5px)`,
          backgroundSize: "37px 41px, 61px 67px",
          backgroundPosition: "0 0, 19px 23px",
          opacity: 0.8,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1000,
          height: 560,
          left: 260 + sway,
          top: 230,
          background: `radial-gradient(ellipse, ${withAlpha(theme.colors.text, 0.07)} 0%, transparent 68%)`,
          filter: "blur(34px)",
        }}
      />
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{position: "absolute", inset: 0, opacity: 0.4}}
      >
        <path
          d="M40 900 C 260 850, 420 950, 640 890"
          fill="none"
          stroke={withAlpha(theme.colors.accentSoft, 0.12)}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="18 16"
        />
        <path
          d="M1320 160 C 1500 130, 1720 190, 1900 140"
          fill="none"
          stroke={withAlpha(theme.colors.accent2, 0.12)}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="22 18"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow:
            "inset 0 0 0 14px #6B4423, inset 0 0 0 18px rgba(0, 0, 0, 0.35), inset 0 0 140px rgba(0, 0, 0, 0.32)",
        }}
      />
    </AbsoluteFill>
  );
};

const BlueprintBackground: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const glowX = Math.sin(frame / 120) * 120;
  const scan = (frame * 1.4) % 1080;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 0%, #164A7C 0%, ${theme.colors.bg} 50%, ${theme.colors.bgDeep} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${withAlpha(theme.colors.accentSoft, 0.1)} 1px, transparent 1px), linear-gradient(90deg, ${withAlpha(theme.colors.accentSoft, 0.1)} 1px, transparent 1px)`,
          backgroundSize: "96px 96px",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${withAlpha(theme.colors.accentSoft, 0.04)} 1px, transparent 1px), linear-gradient(90deg, ${withAlpha(theme.colors.accentSoft, 0.04)} 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 740,
          left: 430 + glowX,
          top: 160,
          background: `radial-gradient(ellipse, ${withAlpha(theme.colors.accent, 0.16)} 0%, transparent 68%)`,
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: scan,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${withAlpha(theme.colors.accentSoft, 0.32)}, transparent)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 0,
          bottom: 0,
          width: 14,
          backgroundImage: `repeating-linear-gradient(to bottom, ${withAlpha(theme.colors.accentSoft, 0.25)} 0px, ${withAlpha(theme.colors.accentSoft, 0.25)} 2px, transparent 2px, transparent 24px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 28,
          top: 0,
          bottom: 0,
          width: 14,
          backgroundImage: `repeating-linear-gradient(to bottom, ${withAlpha(theme.colors.accentSoft, 0.18)} 0px, ${withAlpha(theme.colors.accentSoft, 0.18)} 2px, transparent 2px, transparent 24px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 0 160px rgba(2, 10, 22, 0.55)",
        }}
      />
    </AbsoluteFill>
  );
};

const SunsetBackground: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame / 80) * 24;
  const glow = interpolate(Math.sin(frame / 50), [-1, 1], [0.8, 1]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(140deg, ${theme.colors.bgDeep} 0%, ${theme.colors.bg} 34%, #5B1E4B 68%, #B84A3A 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 760,
          height: 760,
          borderRadius: "50%",
          right: -120,
          top: -180,
          background: `radial-gradient(circle, ${withAlpha(theme.colors.gold, 0.5)} 0%, ${withAlpha(theme.colors.accent, 0.28)} 34%, transparent 68%)`,
          filter: "blur(8px)",
          opacity: glow,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          left: -320,
          bottom: -380,
          background: `radial-gradient(circle, ${withAlpha(theme.colors.accent2, 0.3)} 0%, transparent 66%)`,
          filter: "blur(24px)",
        }}
      />
      <svg
        width="2100"
        height="520"
        viewBox="0 0 2100 520"
        style={{position: "absolute", left: -90, bottom: 0}}
      >
        <path
          d={`M0 230 C 260 ${150 + wave}, 480 ${310 - wave}, 760 220 S 1250 ${120 + wave}, 1520 230 S 1880 ${310 - wave}, 2100 200 L 2100 520 L 0 520 Z`}
          fill={withAlpha(theme.colors.accent2, 0.16)}
        />
        <path
          d={`M0 320 C 300 ${260 - wave}, 560 ${390 + wave}, 860 300 S 1380 ${220 - wave}, 1660 330 S 1940 ${380 + wave}, 2100 300 L 2100 520 L 0 520 Z`}
          fill={withAlpha(theme.colors.accent, 0.18)}
        />
        <path
          d={`M0 420 C 320 ${360 + wave}, 620 ${470 - wave}, 960 400 S 1520 ${340 + wave}, 1800 430 S 2020 ${470 - wave}, 2100 410 L 2100 520 L 0 520 Z`}
          fill={withAlpha(theme.colors.bgDeep, 0.42)}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(10, 4, 12, 0.28) 0%, rgba(10, 4, 12, 0) 28%, rgba(10, 4, 12, 0.34) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const Background: React.FC = () => {
  const theme = useTheme();

  switch (theme.background) {
    case "paper":
      return <PaperBackground theme={theme} />;
    case "chalk":
      return <ChalkBackground theme={theme} />;
    case "blueprint":
      return <BlueprintBackground theme={theme} />;
    case "sunset":
      return <SunsetBackground theme={theme} />;
    default:
      return <DotsBackground theme={theme} />;
  }
};
