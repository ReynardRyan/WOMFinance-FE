import { useColorScheme } from 'react-native';
import { Colors, ColorScheme } from '../constants/colors';

interface ThemeResult {
  colors: ColorScheme;
  isDark: boolean;
}

export const useTheme = (): ThemeResult => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return {
    colors: isDark ? Colors.dark : Colors.light,
    isDark,
  };
};
