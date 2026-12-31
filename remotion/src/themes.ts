import type {Lesson} from "./types";

export type ThemeName =
  | "midnight"
  | "paper"
  | "chalkboard"
  | "blueprint"
  | "sunset";

export const THEME_NAMES: ThemeName[] = [
  "midnight",
  "paper",
  "chalkboard",
  "blueprint",
  "sunset",
];

export type BackgroundKind = "dots" | "paper" | "chalk" | "blueprint" | "sunset";

export type ThemeColors = {
  bg: string;
  bgDeep: string;
  panel: string;
  panelBorder: string;
  text: string;
  muted: string;
  faint: string;
  accent: string;
  accentSoft: string;
  accent2: string;
  gold: string;
  green: string;
  danger: string;
};

export type Theme = {
  id: ThemeName;
  label: string;
  background: BackgroundKind;
  isLight: boolean;
  colors: ThemeColors;
  fontFamily: string;
  headingFamily: string;
  mathFamily: string;
  cardBackground: string;
  cardShadow: string;
  captionBackground: string;
  captionBorder: string;
  captionShadow: string;
  softText: string;
  detailText: string;
  headingTextShadow: string;
  cardTextShadow: string;
  progressTrack: string;
  numberWatermark: string;
};

const modernFont =
  '"Avenir Next", "Inter", "Helvetica Neue", "Segoe UI", system-ui, sans-serif';
const modernHeading =
  '"Avenir Next", "Futura", "Helvetica Neue", "Segoe UI", sans-serif';
const serifFont = '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';
const serifHeading = '"Baskerville", "Iowan Old Style", "Palatino Linotype", Georgia, serif';
const monoFont = '"SF Mono", "JetBrains Mono", Menlo, "Courier New", monospace';
const chalkFont = '"Chalkboard SE", "Marker Felt", "Trebuchet MS", sans-serif';
const displayFont = '"Futura", "Avenir Next Condensed", "Avenir Next", sans-serif';

export const THEMES: Record<ThemeName, Theme> = {
  midnight: {
    id: "midnight",
    label: "Midnight",
    background: "dots",
    isLight: false,
    colors: {
      bg: "#080D1A",
      bgDeep: "#050812",
      panel: "rgba(17, 27, 48, 0.78)",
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
    },
    fontFamily: modernFont,
    headingFamily: modernHeading,
    mathFamily: serifFont,
    cardBackground:
      "linear-gradient(145deg, rgba(28, 45, 78, 0.9), rgba(12, 21, 40, 0.92))",
    cardShadow:
      "0 28px 80px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.09)",
    captionBackground: "rgba(8, 14, 28, 0.82)",
    captionBorder: "rgba(148, 190, 255, 0.22)",
    captionShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
    softText: "#C6D7F2",
    detailText: "#B4C8E8",
    headingTextShadow: "0 6px 26px rgba(0, 0, 0, 0.4)",
    cardTextShadow: "0 10px 36px rgba(0, 0, 0, 0.5)",
    progressTrack: "rgba(148, 190, 255, 0.16)",
    numberWatermark: "rgba(148, 190, 255, 0.055)",
  },
  paper: {
    id: "paper",
    label: "Paper",
    background: "paper",
    isLight: true,
    colors: {
      bg: "#F7F1E2",
      bgDeep: "#EFE3C9",
      panel: "rgba(255, 252, 244, 0.85)",
      panelBorder: "rgba(75, 62, 42, 0.24)",
      text: "#1F2933",
      muted: "#5B665E",
      faint: "#7C877D",
      accent: "#B45309",
      accentSoft: "#92400E",
      accent2: "#1D4ED8",
      gold: "#A16207",
      green: "#15803D",
      danger: "#B91C1C",
    },
    fontFamily: serifFont,
    headingFamily: serifHeading,
    mathFamily: serifFont,
    cardBackground:
      "linear-gradient(145deg, rgba(255, 253, 247, 0.95), rgba(247, 240, 226, 0.93))",
    cardShadow:
      "0 24px 60px rgba(73, 55, 25, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
    captionBackground: "rgba(255, 251, 241, 0.92)",
    captionBorder: "rgba(90, 70, 45, 0.24)",
    captionShadow: "0 18px 44px rgba(73, 55, 25, 0.18)",
    softText: "#3F4A43",
    detailText: "#4A554E",
    headingTextShadow: "0 1px 0 rgba(255, 255, 255, 0.6)",
    cardTextShadow: "0 2px 10px rgba(255, 255, 255, 0.35)",
    progressTrack: "rgba(75, 62, 42, 0.15)",
    numberWatermark: "rgba(180, 83, 9, 0.07)",
  },
  chalkboard: {
    id: "chalkboard",
    label: "Chalkboard",
    background: "chalk",
    isLight: false,
    colors: {
      bg: "#143A30",
      bgDeep: "#0A241E",
      panel: "rgba(15, 48, 40, 0.78)",
      panelBorder: "rgba(245, 240, 223, 0.22)",
      text: "#F7F2E2",
      muted: "#C4D2C6",
      faint: "#8FA79A",
      accent: "#FDE68A",
      accentSoft: "#FEF3C7",
      accent2: "#A7F3D0",
      gold: "#FCD34D",
      green: "#86EFAC",
      danger: "#FDA4AF",
    },
    fontFamily: chalkFont,
    headingFamily: chalkFont,
    mathFamily: serifFont,
    cardBackground:
      "linear-gradient(145deg, rgba(20, 58, 48, 0.86), rgba(8, 31, 25, 0.9))",
    cardShadow:
      "0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
    captionBackground: "rgba(8, 30, 24, 0.84)",
    captionBorder: "rgba(245, 240, 223, 0.22)",
    captionShadow: "0 22px 54px rgba(0, 0, 0, 0.45)",
    softText: "#E3E9DC",
    detailText: "#CFE0D2",
    headingTextShadow: "0 4px 18px rgba(0, 0, 0, 0.45)",
    cardTextShadow: "0 8px 28px rgba(0, 0, 0, 0.45)",
    progressTrack: "rgba(245, 240, 223, 0.16)",
    numberWatermark: "rgba(253, 230, 138, 0.06)",
  },
  blueprint: {
    id: "blueprint",
    label: "Blueprint",
    background: "blueprint",
    isLight: false,
    colors: {
      bg: "#0A2748",
      bgDeep: "#041426",
      panel: "rgba(14, 47, 81, 0.78)",
      panelBorder: "rgba(154, 216, 255, 0.28)",
      text: "#EAF6FF",
      muted: "#A6C7E4",
      faint: "#6F93B5",
      accent: "#7DD3FC",
      accentSoft: "#BAE6FD",
      accent2: "#93C5FD",
      gold: "#FDE68A",
      green: "#86EFAC",
      danger: "#FDA4AF",
    },
    fontFamily: monoFont,
    headingFamily: monoFont,
    mathFamily: monoFont,
    cardBackground:
      "linear-gradient(145deg, rgba(16, 54, 92, 0.88), rgba(6, 26, 48, 0.92))",
    cardShadow:
      "0 26px 70px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(186, 230, 253, 0.12)",
    captionBackground: "rgba(5, 22, 42, 0.86)",
    captionBorder: "rgba(154, 216, 255, 0.26)",
    captionShadow: "0 22px 54px rgba(0, 0, 0, 0.42)",
    softText: "#C9E3F7",
    detailText: "#B3D2EA",
    headingTextShadow: "0 4px 18px rgba(0, 0, 0, 0.42)",
    cardTextShadow: "0 8px 28px rgba(0, 0, 0, 0.42)",
    progressTrack: "rgba(154, 216, 255, 0.16)",
    numberWatermark: "rgba(154, 216, 255, 0.06)",
  },
  sunset: {
    id: "sunset",
    label: "Sunset",
    background: "sunset",
    isLight: false,
    colors: {
      bg: "#1B0B24",
      bgDeep: "#110612",
      panel: "rgba(54, 21, 62, 0.72)",
      panelBorder: "rgba(255, 214, 186, 0.24)",
      text: "#FFF7ED",
      muted: "#E8C8BE",
      faint: "#B58E96",
      accent: "#FB923C",
      accentSoft: "#FDBA74",
      accent2: "#F472B6",
      gold: "#FDE68A",
      green: "#86EFAC",
      danger: "#FB7185",
    },
    fontFamily: modernFont,
    headingFamily: displayFont,
    mathFamily: serifFont,
    cardBackground:
      "linear-gradient(145deg, rgba(72, 28, 74, 0.82), rgba(24, 9, 28, 0.88))",
    cardShadow:
      "0 28px 76px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 240, 230, 0.1)",
    captionBackground: "rgba(20, 8, 24, 0.84)",
    captionBorder: "rgba(255, 214, 186, 0.24)",
    captionShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
    softText: "#F5D8C8",
    detailText: "#EBC7B8",
    headingTextShadow: "0 6px 26px rgba(0, 0, 0, 0.42)",
    cardTextShadow: "0 10px 36px rgba(0, 0, 0, 0.45)",
    progressTrack: "rgba(255, 214, 186, 0.16)",
    numberWatermark: "rgba(255, 214, 186, 0.06)",
  },
};

export const withAlpha = (color: string, alpha: number): string => {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (!match) {
    return color;
  }
  let value = match[1];
  if (value.length === 3) {
    value = value
      .split("")
      .map((char) => char + char)
      .join("");
  }
  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};

const hashString = (value: string): number => {
  let hash = 0;
  for (let index = 0; index < value.length; index++) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
};

export const resolveTheme = (lesson: Lesson): Theme => {
  const requested = (lesson.theme || "").trim().toLowerCase() as ThemeName;
  if (requested in THEMES) {
    return THEMES[requested];
  }
  const source = `${lesson.subject || ""}|${lesson.title || ""}`;
  const index = hashString(source) % THEME_NAMES.length;
  return THEMES[THEME_NAMES[index]];
};
