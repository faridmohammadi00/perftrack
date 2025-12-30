import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6200ee',
    primaryContainer: '#e0d4ff',
    secondary: '#03dac6',
    secondaryContainer: '#a6f2e8',
    tertiary: '#3700b3',
    error: '#b00020',
    errorContainer: '#fcd8df',
    surface: '#ffffff',
    surfaceVariant: '#f5f5f5',
    background: '#f5f5f5',
    onPrimary: '#ffffff',
    onSecondary: '#000000',
    onSurface: '#000000',
    onBackground: '#000000',
    outline: '#79747e',
    shadow: '#000000',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#bb86fc',
    primaryContainer: '#6200ee',
    secondary: '#03dac6',
    secondaryContainer: '#018786',
    tertiary: '#3700b3',
    error: '#cf6679',
    errorContainer: '#b00020',
    surface: '#1e1e1e',
    surfaceVariant: '#2c2c2c',
    background: '#121212',
    onPrimary: '#000000',
    onSecondary: '#000000',
    onSurface: '#ffffff',
    onBackground: '#ffffff',
    outline: '#938f99',
    shadow: '#000000',
  },
};


