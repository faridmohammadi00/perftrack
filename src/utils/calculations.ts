import { BenchmarkResult, TrendData } from '../types';

export const calculateTrend = (results: BenchmarkResult[]): TrendData[] => {
  return results.map(result => ({
    date: result.date,
    score: result.composite,
  }));
};

export const calculateLinearRegression = (data: TrendData[]): { slope: number; intercept: number } => {
  if (data.length < 2) {
    return { slope: 0, intercept: data[0]?.score || 100 };
  }

  const n = data.length;
  const dates = data.map((d, i) => i);
  const scores = data.map(d => d.score);

  const sumX = dates.reduce((a, b) => a + b, 0);
  const sumY = scores.reduce((a, b) => a + b, 0);
  const sumXY = dates.reduce((sum, x, i) => sum + x * scores[i], 0);
  const sumXX = dates.reduce((sum, x) => sum + x * x, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return { slope, intercept };
};

export const predictFutureScore = (results: BenchmarkResult[], daysAhead: number): number => {
  const trendData = calculateTrend(results);
  if (trendData.length < 2) return results[0]?.composite || 100;

  const { slope, intercept } = calculateLinearRegression(trendData);
  const futureIndex = trendData.length + daysAhead;
  const predicted = slope * futureIndex + intercept;

  return Math.max(0, Math.min(100, predicted));
};

export const calculatePercentageChange = (current: number, baseline: number): number => {
  if (baseline === 0) return 0;
  return ((current - baseline) / baseline) * 100;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const getLastMonths = (months: number = 6): Date[] => {
  const dates: Date[] = [];
  const now = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setMonth(date.getMonth() - i);
    dates.push(date);
  }
  return dates;
};

