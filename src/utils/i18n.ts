import I18n from 'i18n-js';
import * as Localization from 'expo-localization';

const translations = {
  en: {
    dashboard: {
      title: 'Dashboard',
      currentScore: 'Current Performance',
      trend: 'Performance Trend',
      healthStats: 'Health Stats',
      runBenchmark: 'Run Benchmark Now',
      cpu: 'CPU',
      ram: 'RAM',
      storage: 'Storage',
      battery: 'Battery Health',
      sinceBaseline: 'since baseline',
    },
    history: {
      title: 'History',
      noResults: 'No benchmark results yet',
      delete: 'Delete',
      details: 'Details',
      date: 'Date',
      score: 'Score',
    },
    diagnostics: {
      title: 'Diagnostics',
      issues: 'Issues Detected',
      suggestions: 'Suggestions',
      noIssues: 'No issues detected',
      apply: 'Apply',
      severity: {
        low: 'Low',
        medium: 'Medium',
        high: 'High',
      },
    },
    settings: {
      title: 'Settings',
      frequency: 'Benchmark Frequency',
      frequencyDays: 'days',
      notificationThreshold: 'Notification Threshold',
      notificationPercent: '% drop',
      anonymousSharing: 'Anonymous Data Sharing',
      theme: 'Theme',
      language: 'Language',
      export: 'Export Data',
      exportCSV: 'Export as CSV',
      exportPDF: 'Export as PDF',
      clearCache: 'Clear Cache',
      premium: 'Premium Features',
      days: {
        weekly: 'Weekly (7 days)',
        biweekly: 'Bi-weekly (14 days)',
        monthly: 'Monthly (30 days)',
      },
    },
    onboarding: {
      welcome: 'Welcome to PerfTrack',
      description: 'Monitor your device performance over time',
      getStarted: 'Get Started',
      establishingBaseline: 'Establishing baseline...',
      complete: 'Baseline established!',
    },
    common: {
      loading: 'Loading...',
      error: 'Error',
      retry: 'Retry',
      cancel: 'Cancel',
      save: 'Save',
      share: 'Share',
    },
  },
};

I18n.translations = translations;
I18n.locale = 'en';
I18n.enableFallback = true;
I18n.defaultLocale = 'en';

export default I18n;

