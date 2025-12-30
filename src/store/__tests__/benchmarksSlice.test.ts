import benchmarksReducer, { setBaseline, addResult, removeResult } from '../slices/benchmarksSlice';
import { BenchmarkResult } from '../../types';

describe('benchmarksSlice', () => {
  const mockResult: BenchmarkResult = {
    id: 'test-1',
    date: new Date().toISOString(),
    scores: { cpu: 100, ram: 50, storage: 200, ui: 10 },
    composite: 85,
  };

  it('should set baseline', () => {
    const state = benchmarksReducer(undefined, setBaseline(mockResult));
    expect(state.baseline).toEqual(mockResult);
  });

  it('should add result', () => {
    const state = benchmarksReducer(undefined, addResult(mockResult));
    expect(state.results).toHaveLength(1);
    expect(state.results[0]).toEqual(mockResult);
  });

  it('should remove result', () => {
    const initialState = {
      results: [mockResult],
      baseline: null,
      isLoading: false,
      lastRunDate: null,
    };
    const state = benchmarksReducer(initialState, removeResult('test-1'));
    expect(state.results).toHaveLength(0);
  });
});

