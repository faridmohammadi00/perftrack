import { BenchmarkScores, BenchmarkResult } from '../types';
import { Platform } from 'react-native';

let FileSystem: any;
if (Platform.OS !== 'web') {
  FileSystem = require('expo-file-system');
}

const fibonacci = (n: number): number => {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
};

export const runCPUBenchmark = async (): Promise<number> => {
  const start = performance.now();
  fibonacci(35);
  const end = performance.now();
  return end - start;
};

export const runRAMBenchmark = async (): Promise<number> => {
  const arraySize = 100000;
  const start = performance.now();
  const array = new Array(arraySize);
  for (let i = 0; i < arraySize; i++) {
    array[i] = Math.random();
  }
  const sum = array.reduce((acc, val) => acc + val, 0);
  const end = performance.now();
  return end - start;
};

export const runStorageBenchmark = async (): Promise<number> => {
  if (Platform.OS === 'web') {
    try {
      const testData = 'x'.repeat(10000);
      const blob = new Blob([testData], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      
      const writeStart = performance.now();
      const response = await fetch(url);
      const text = await response.text();
      const readEnd = performance.now();
      
      URL.revokeObjectURL(url);
      
      return (readEnd - writeStart);
    } catch (error) {
      console.error('Storage benchmark failed:', error);
      return 1000;
    }
  }
  
  try {
    const testData = 'x'.repeat(10000);
    const testFile = `${FileSystem.cacheDirectory}perftrack_test_${Date.now()}.txt`;
    
    const writeStart = performance.now();
    await FileSystem.writeAsStringAsync(testFile, testData);
    const writeEnd = performance.now();
    
    const readStart = performance.now();
    await FileSystem.readAsStringAsync(testFile);
    const readEnd = performance.now();
    
    await FileSystem.deleteAsync(testFile, { idempotent: true });
    
    return (writeEnd - writeStart) + (readEnd - readStart);
  } catch (error) {
    console.error('Storage benchmark failed:', error);
    return 1000;
  }
};

export const runUIBenchmark = async (): Promise<number> => {
  return new Promise((resolve) => {
    const start = performance.now();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const end = performance.now();
        resolve(end - start);
      });
    });
  });
};

export const runFullBenchmark = async (): Promise<BenchmarkScores> => {
  const [cpu, ram, storage, ui] = await Promise.all([
    runCPUBenchmark(),
    runRAMBenchmark(),
    runStorageBenchmark(),
    runUIBenchmark(),
  ]);

  return { cpu, ram, storage, ui };
};

export const calculateCompositeScore = (scores: BenchmarkScores, baseline: BenchmarkScores | null): number => {
  if (!baseline) return 100;

  const cpuRatio = baseline.cpu / scores.cpu;
  const ramRatio = baseline.ram / scores.ram;
  const storageRatio = baseline.storage / scores.storage;
  const uiRatio = baseline.ui / scores.ui;

  const weightedAverage = (cpuRatio * 0.3) + (ramRatio * 0.3) + (storageRatio * 0.2) + (uiRatio * 0.2);
  return Math.max(0, Math.min(100, weightedAverage * 100));
};

export const createBenchmarkResult = (scores: BenchmarkScores, baseline: BenchmarkScores | null): BenchmarkResult => {
  return {
    id: `benchmark_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    date: new Date().toISOString(),
    scores,
    composite: calculateCompositeScore(scores, baseline),
  };
};
