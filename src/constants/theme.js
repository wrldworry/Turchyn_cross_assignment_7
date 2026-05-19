import { Platform } from 'react-native';

export const COLORS = {
  primary: '#087BFF',
  primaryLight: '#EAF3FF',
  primaryDark: '#0E63C7',
  bg: '#FFFFFF',
  background: '#F7F9FC',
  screen: '#F7F9FC',
  card: '#FFFFFF',
  text: '#111827',
  muted: '#6B7280',
  border: '#E5E7EB',
  input: '#F8FAFC',
  white: '#FFFFFF',
  black: '#000000',
  danger: '#EF4444',
  success: '#22C55E',
  warning: '#F59E0B',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
};

export const SHADOW = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  android: {
    elevation: 3,
  },
  default: {},
});

const THEME = {
  COLORS,
  SPACING,
  RADIUS,
  SHADOW,
};

export default THEME;
