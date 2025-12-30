import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DiagnosticIssue, Suggestion } from '../../types';

interface DiagnosticsState {
  issues: DiagnosticIssue[];
  suggestions: Suggestion[];
  batteryHealth: number | null;
  lastDiagnosticDate: string | null;
}

const initialState: DiagnosticsState = {
  issues: [],
  suggestions: [],
  batteryHealth: null,
  lastDiagnosticDate: null,
};

const diagnosticsSlice = createSlice({
  name: 'diagnostics',
  initialState,
  reducers: {
    setIssues: (state, action: PayloadAction<DiagnosticIssue[]>) => {
      state.issues = action.payload;
    },
    setSuggestions: (state, action: PayloadAction<Suggestion[]>) => {
      state.suggestions = action.payload;
    },
    setBatteryHealth: (state, action: PayloadAction<number | null>) => {
      state.batteryHealth = action.payload;
    },
    setLastDiagnosticDate: (state, action: PayloadAction<string | null>) => {
      state.lastDiagnosticDate = action.payload;
    },
  },
});

export const { setIssues, setSuggestions, setBatteryHealth, setLastDiagnosticDate } = diagnosticsSlice.actions;
export default diagnosticsSlice.reducer;

