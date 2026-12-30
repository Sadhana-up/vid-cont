import type {CSSProperties} from "react";

export const colors = {
  bg: "#080D1A",
  bgDeep: "#050812",
  panel: "rgba(17, 27, 48, 0.78)",
  panelSolid: "#101B31",
  panelBorder: "rgba(148, 190, 255, 0.2)",
  text: "#F4F8FF",
  muted: "#9FB2D0",
  faint: "#6E82A3",
  accent: "#38BDF8",
  accentSoft: "#7DD3FC",
  accent2: "#A78BFA",
  gold: "#FBBF24",
  green: "#34D399",
  danger: "#FB7185",
};

export const fontFamily =
  '"Avenir Next", "Inter", "Helvetica Neue", "Segoe UI", system-ui, sans-serif';

export const monoFamily =
  '"SF Mono", "JetBrains Mono", "Roboto Mono", ui-monospace, Menlo, monospace';

export const mathFamily = '"Iowan Old Style", "Palatino Linotype", Georgia, serif';

export const glow = (color: string, size = 48) =>
  `0 0 ${size}px ${color}55, 0 0 ${Math.round(size / 2)}px ${color}33`;

export const cardStyle: CSSProperties = {
  background:
    "linear-gradient(145deg, rgba(28, 45, 78, 0.9), rgba(12, 21, 40, 0.92))",
  border: `1.5px solid ${colors.panelBorder}`,
  borderRadius: 28,
  boxShadow:
    "0 28px 80px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.09)",
  backdropFilter: "blur(18px)",
};
