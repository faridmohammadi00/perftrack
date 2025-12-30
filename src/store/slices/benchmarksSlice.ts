import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BenchmarkResult } from '../../types';

interface BenchmarksState {
  results: BenchmarkResult[];
  baseline: BenchmarkResult | null;
  isLoading: boolean;
  lastRunDate: string | null;
}

const initialState: BenchmarksState = {
  results: [],
  baseline: null,
  isLoading: false,
  lastRunDate: null,
};

const benchmarksSlice = createSlice({
  name: 'benchmarks',
  initialState,
  reducers: {
    setBaseline: (state, action: PayloadAction<BenchmarkResult>) => {
      state.baseline = action.payload;
    },
    addResult: (state, action: PayloadAction<BenchmarkResult>) => {
      state.results.push(action.payload);
      state.results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },
    removeResult: (state, action: PayloadAction<string>) => {
      state.results = state.results.filter(r => r.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setLastRunDate: (state, action: PayloadAction<string | null>) => {
      state.lastRunDate = action.payload;
    },
    loadResults: (state, action: PayloadAction<BenchmarkResult[]>) => {
      state.results = action.payload;
      state.results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },
  },
});

export const { setBaseline, addResult, removeResult, setLoading, setLastRunDate, loadResults } = benchmarksSlice.actions;
export default benchmarksSlice.reducer;

