import AsyncStorage from '@react-native-async-storage/async-storage';
import { BenchmarkResult } from '../types';

const STORAGE_KEYS = {
  BENCHMARKS: 'perftrack_benchmarks',
  BASELINE: 'perftrack_baseline',
  SETTINGS: 'perftrack_settings',
  LAST_RUN: 'perftrack_last_run',
  ONBOARDING: 'perftrack_onboarding',
};

export const storage = {
  async saveBenchmarks(results: BenchmarkResult[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.BENCHMARKS, JSON.stringify(results));
    } catch (error) {
      console.error('Failed to save benchmarks:', error);
    }
  },

  async loadBenchmarks(): Promise<BenchmarkResult[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.BENCHMARKS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load benchmarks:', error);
      return [];
    }
  },

  async saveBaseline(baseline: BenchmarkResult): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.BASELINE, JSON.stringify(baseline));
    } catch (error) {
      console.error('Failed to save baseline:', error);
    }
  },

  async loadBaseline(): Promise<BenchmarkResult | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.BASELINE);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load baseline:', error);
      return null;
    }
  },

  async saveLastRunDate(date: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_RUN, date);
    } catch (error) {
      console.error('Failed to save last run date:', error);
    }
  },

  async loadLastRunDate(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.LAST_RUN);
    } catch (error) {
      console.error('Failed to load last run date:', error);
      return null;
    }
  },

  async saveSettings(settings: any): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  },

  async loadSettings(): Promise<any> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return null;
    }
  },

  async setOnboardingComplete(completed: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING, JSON.stringify(completed));
    } catch (error) {
      console.error('Failed to save onboarding status:', error);
    }
  },

  async isOnboardingComplete(): Promise<boolean> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING);
      return data ? JSON.parse(data) : false;
    } catch (error) {
      console.error('Failed to load onboarding status:', error);
      return false;
    }
  },
};

