import { configureStore } from '@reduxjs/toolkit';
import benchmarksReducer from './slices/benchmarksSlice';
import settingsReducer from './slices/settingsSlice';
import diagnosticsReducer from './slices/diagnosticsSlice';

export const store = configureStore({
  reducer: {
    benchmarks: benchmarksReducer,
    settings: settingsReducer,
    diagnostics: diagnosticsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

