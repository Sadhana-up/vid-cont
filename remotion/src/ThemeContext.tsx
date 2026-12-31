import {createContext, useContext} from "react";
import type {CSSProperties, ReactNode} from "react";
import {THEMES, type Theme} from "./themes";

const ThemeContext = createContext<Theme>(THEMES.midnight);

export const ThemeProvider: React.FC<{
  theme: Theme;
  children: ReactNode;
}> = ({theme, children}) => (
  <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
);

export const useTheme = (): Theme => useContext(ThemeContext);

export const cardStyleFor = (theme: Theme): CSSProperties => ({
  background: theme.cardBackground,
  border: `1.5px solid ${theme.colors.panelBorder}`,
  borderRadius: 28,
  boxShadow: theme.cardShadow,
  backdropFilter: "blur(18px)",
});
