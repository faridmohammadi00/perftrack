import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SettingsState {
  benchmarkFrequency: number;
  notificationThreshold: number;
  anonymousSharing: boolean;
  theme: 'light' | 'dark' | 'auto';
  hasCompletedOnboarding: boolean;
}

const initialState: SettingsState = {
  benchmarkFrequency: 7,
  notificationThreshold: 10,
  anonymousSharing: false,
  theme: 'auto',
  hasCompletedOnboarding: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setBenchmarkFrequency: (state, action: PayloadAction<number>) => {
      state.benchmarkFrequency = action.payload;
    },
    setNotificationThreshold: (state, action: PayloadAction<number>) => {
      state.notificationThreshold = action.payload;
    },
    setAnonymousSharing: (state, action: PayloadAction<boolean>) => {
      state.anonymousSharing = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'auto'>) => {
      state.theme = action.payload;
    },
    setHasCompletedOnboarding: (state, action: PayloadAction<boolean>) => {
      state.hasCompletedOnboarding = action.payload;
    },
  },
});

export const { setBenchmarkFrequency, setNotificationThreshold, setAnonymousSharing, setTheme, setHasCompletedOnboarding } = settingsSlice.actions;
export default settingsSlice.reducer;

