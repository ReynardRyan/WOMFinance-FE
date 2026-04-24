export const Colors = {
  light: {
    primary: '#0ABDE9',
    primarySecondary: '#034584',
    secondary: '#6B7280',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#111827',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    error: '#EF4444',
    success: '#10B981',
    warning: '#F59E0B',
    white: '#FFFFFF',
    black: '#000000',
  },
  dark: {
    primary: '#0ABDE9',
    primarySecondary: '#034584',
    secondary: '#9CA3AF',
    background: '#111827',
    surface: '#1F2937',
    text: '#F9FAFB',
    textSecondary: '#9CA3AF',
    border: '#374151',
    error: '#F87171',
    success: '#34D399',
    warning: '#FBBF24',
    white: '#FFFFFF',
    black: '#000000',
  },
};

export type ColorScheme = typeof Colors.light;
