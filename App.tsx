import React, { useEffect, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { Provider as ReduxProvider } from 'react-redux';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { initializeApp } from './src/services/initService';
import { useAppSelector } from './src/store/hooks';
import { lightTheme, darkTheme } from './src/theme';

const AppContent: React.FC = () => {
  const themePreference = useAppSelector(state => state.settings.theme);
  const systemColorScheme = useColorScheme();

  const paperTheme = useMemo(() => {
    if (themePreference === 'auto') {
      return systemColorScheme === 'dark' ? darkTheme : lightTheme;
    }
    return themePreference === 'dark' ? darkTheme : lightTheme;
  }, [themePreference, systemColorScheme]);

  const isDark = paperTheme.dark;

  useEffect(() => {
    initializeApp();
  }, []);

  return (
    <PaperProvider theme={paperTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AppNavigator />
    </PaperProvider>
  );
};

const App: React.FC = () => {
  return (
    <ReduxProvider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </ReduxProvider>
  );
};

export default App;

