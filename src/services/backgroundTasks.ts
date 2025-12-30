import { Platform } from 'react-native';
import { store } from '../store';
import { addResult, setLastRunDate, setBaseline } from '../store/slices/benchmarksSlice';
import { runFullBenchmark, createBenchmarkResult } from '../utils/benchmark';
import { storage } from '../utils/storage';
import { schedulePerformanceAlert } from '../utils/notifications';
import { calculatePercentageChange } from '../utils/calculations';

let BackgroundFetch: any;
let TaskManager: any;

if (Platform.OS !== 'web') {
  BackgroundFetch = require('expo-background-fetch');
  TaskManager = require('expo-task-manager');
}

const BACKGROUND_FETCH_TASK = 'background-benchmark';

if (Platform.OS !== 'web' && TaskManager) {
  TaskManager.defineTask(BACKGROUND_FETCH_TASK, async () => {
  try {
    const state = store.getState();
    const { results, baseline } = state.benchmarks;
    const { benchmarkFrequency, notificationThreshold } = state.settings;
    const lastRunDate = state.benchmarks.lastRunDate;

    if (lastRunDate) {
      const daysSinceLastRun = Math.floor(
        (Date.now() - new Date(lastRunDate).getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysSinceLastRun < benchmarkFrequency) {
        return BackgroundFetch.BackgroundFetchResult.NoData;
      }
    }

    const scores = await runFullBenchmark();
    const result = createBenchmarkResult(scores, baseline?.scores || null);

    store.dispatch(addResult(result));
    store.dispatch(setLastRunDate(new Date().toISOString()));

    if (!baseline) {
      store.dispatch(setBaseline(result));
      await storage.saveBaseline(result);
    }

    const updatedResults = [...results, result];
    await storage.saveBenchmarks(updatedResults);
    await storage.saveLastRunDate(result.date);

    if (baseline) {
      const dropPercent = Math.abs(calculatePercentageChange(result.composite, baseline.composite));
      if (dropPercent >= notificationThreshold) {
        await schedulePerformanceAlert(dropPercent);
      }
    }

    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch (error) {
    console.error('Background benchmark failed:', error);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
  });
}

export const registerBackgroundFetch = async (): Promise<void> => {
  if (Platform.OS === 'web' || !BackgroundFetch) {
    return;
  }
  try {
    await BackgroundFetch.registerTaskAsync(BACKGROUND_FETCH_TASK, {
      minimumInterval: 604800,
      stopOnTerminate: false,
      startOnBoot: true,
    });
  } catch (error) {
    console.error('Failed to register background fetch:', error);
  }
};

export const unregisterBackgroundFetch = async (): Promise<void> => {
  if (Platform.OS === 'web' || !BackgroundFetch) {
    return;
  }
  try {
    await BackgroundFetch.unregisterTaskAsync(BACKGROUND_FETCH_TASK);
  } catch (error) {
    console.error('Failed to unregister background fetch:', error);
  }
};

