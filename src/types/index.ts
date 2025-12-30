export interface BenchmarkScores {
  cpu: number;
  ram: number;
  storage: number;
  ui: number;
}

export interface BenchmarkResult {
  id: string;
  date: string;
  scores: BenchmarkScores;
  composite: number;
}

export interface DiagnosticIssue {
  id: string;
  type: 'thermal' | 'background' | 'memory' | 'battery';
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  appName?: string;
}

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  actionType: 'settings' | 'clear_cache' | 'restart' | 'disable_feature';
  actionData?: any;
}

export interface TrendData {
  date: string;
  score: number;
}

