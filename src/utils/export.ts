import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { BenchmarkResult } from '../types';
import { formatDate } from './calculations';

export const exportToCSV = async (results: BenchmarkResult[]): Promise<void> => {
  const headers = 'Date,Composite Score,CPU (ms),RAM (ms),Storage (ms),UI (ms)\n';
  const rows = results.map(r => 
    `${formatDate(r.date)},${r.composite.toFixed(2)},${r.scores.cpu.toFixed(2)},${r.scores.ram.toFixed(2)},${r.scores.storage.toFixed(2)},${r.scores.ui.toFixed(2)}`
  ).join('\n');
  
  const csv = headers + rows;
  const fileUri = `${FileSystem.cacheDirectory}perftrack_export_${Date.now()}.csv`;
  
  await FileSystem.writeAsStringAsync(fileUri, csv);
  
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(fileUri);
  }
};

export const exportToPDF = async (results: BenchmarkResult[]): Promise<void> => {
  const { printToFileAsync } = await import('expo-print');
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>PerfTrack Export</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          h1 { color: #333; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
        </style>
      </head>
      <body>
        <h1>PerfTrack Performance Report</h1>
        <p>Generated: ${new Date().toLocaleString()}</p>
        <table>
          <tr>
            <th>Date</th>
            <th>Composite Score</th>
            <th>CPU (ms)</th>
            <th>RAM (ms)</th>
            <th>Storage (ms)</th>
            <th>UI (ms)</th>
          </tr>
          ${results.map(r => `
            <tr>
              <td>${formatDate(r.date)}</td>
              <td>${r.composite.toFixed(2)}</td>
              <td>${r.scores.cpu.toFixed(2)}</td>
              <td>${r.scores.ram.toFixed(2)}</td>
              <td>${r.scores.storage.toFixed(2)}</td>
              <td>${r.scores.ui.toFixed(2)}</td>
            </tr>
          `).join('')}
        </table>
      </body>
    </html>
  `;
  
  const { uri } = await printToFileAsync({ html });
  
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri);
  }
};

