import React, { createContext, useContext, useMemo, useState } from 'react';
import { COLORS } from '../constants/theme';

export const THEME_MODE = {
  LIGHT: 'light',
  DARK: 'dark',
};

const lightPalette = {
  ...COLORS,
  mode: THEME_MODE.LIGHT,
  screen: '#F7F9FC',
  bg: '#FFFFFF',
  card: '#FFFFFF',
  input: '#F8FAFC',
  text: '#111827',
  muted: '#6B7280',
  border: '#E5E7EB',
};

const darkPalette = {
  ...COLORS,
  mode: THEME_MODE.DARK,
  screen: '#0F172A',
  bg: '#111827',
  card: '#1F2937',
  input: '#1F2937',
  text: '#F9FAFB',
  muted: '#CBD5E1',
  border: '#334155',
  primaryLight: '#1D4ED8',
};

// Context keeps the UI theme global, so Settings, navigation and reusable components
// can read the same light/dark state without prop drilling.
const ThemeContext = createContext({
  themeMode: THEME_MODE.LIGHT,
  isDark: false,
  colors: lightPalette,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(THEME_MODE.LIGHT);

  const value = useMemo(() => {
    const isDark = themeMode === THEME_MODE.DARK;
    return {
      themeMode,
      isDark,
      colors: isDark ? darkPalette : lightPalette,
      toggleTheme: () => setThemeMode((current) => (
        current === THEME_MODE.LIGHT ? THEME_MODE.DARK : THEME_MODE.LIGHT
      )),
    };
  }, [themeMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  return useContext(ThemeContext);
}
