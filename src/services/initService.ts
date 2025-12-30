import { store } from '../store';
import { loadResults, setBaseline, setLastRunDate } from '../store/slices/benchmarksSlice';
import { setHasCompletedOnboarding, setBenchmarkFrequency, setNotificationThreshold, setAnonymousSharing, setTheme } from '../store/slices/settingsSlice';
import { storage } from '../utils/storage';
import { registerBackgroundFetch } from './backgroundTasks';
import { requestPermissions } from '../utils/notifications';

export const initializeApp = async (): Promise<void> => {
  try {
    const [benchmarks, baseline, lastRunDate, settings, onboardingComplete] = await Promise.all([
      storage.loadBenchmarks(),
      storage.loadBaseline(),
      storage.loadLastRunDate(),
      storage.loadSettings(),
      storage.isOnboardingComplete(),
    ]);

    if (benchmarks.length > 0) {
      store.dispatch(loadResults(benchmarks));
    }

    if (baseline) {
      store.dispatch(setBaseline(baseline));
    }

    if (lastRunDate) {
      store.dispatch(setLastRunDate(lastRunDate));
    }

    if (settings) {
      if (settings.benchmarkFrequency !== undefined) {
        store.dispatch(setBenchmarkFrequency(settings.benchmarkFrequency));
      }
      if (settings.notificationThreshold !== undefined) {
        store.dispatch(setNotificationThreshold(settings.notificationThreshold));
      }
      if (settings.anonymousSharing !== undefined) {
        store.dispatch(setAnonymousSharing(settings.anonymousSharing));
      }
      if (settings.theme !== undefined) {
        store.dispatch(setTheme(settings.theme));
      }
    }

    if (onboardingComplete) {
      store.dispatch(setHasCompletedOnboarding(true));
    }

    await requestPermissions();
    await registerBackgroundFetch();
  } catch (error) {
    console.error('Failed to initialize app:', error);
  }
};

