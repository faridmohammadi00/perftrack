import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { VictoryLine, VictoryChart, VictoryAxis, VictoryTheme } from 'victory-native';
import { useTheme } from 'react-native-paper';
import { BenchmarkResult } from '../types';
import { calculateTrend } from '../utils/calculations';

interface PerformanceChartProps {
  results: BenchmarkResult[];
  height?: number;
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ results, height = 200 }) => {
  const theme = useTheme();
  
  const chartData = useMemo(() => {
    const trendData = calculateTrend(results);
    if (trendData.length === 0) return [];

    return trendData.map((point, index) => ({
      x: index,
      y: point.score,
    }));
  }, [results]);

  if (chartData.length === 0) {
    return <View style={[styles.container, { height }]} />;
  }

  return (
    <View style={[styles.container, { height }]}>
      <VictoryChart
        theme={VictoryTheme.material}
        height={height}
        padding={{ left: 50, right: 20, top: 20, bottom: 40 }}
        style={{
          background: { fill: theme.colors.surface },
        }}
      >
        <VictoryAxis
          dependentAxis
          domain={[0, 100]}
          tickFormat={(t) => `${t}%`}
          style={{
            axis: { stroke: theme.colors.outline },
            tickLabels: { fill: theme.colors.onSurfaceVariant },
            grid: { stroke: theme.colors.outline, strokeOpacity: 0.2 },
          }}
        />
        <VictoryAxis
          tickFormat={(t) => {
            const index = Math.floor(t);
            if (index >= 0 && index < results.length) {
              const date = new Date(results[index].date);
              return `${date.getMonth() + 1}/${date.getDate()}`;
            }
            return '';
          }}
          style={{
            axis: { stroke: theme.colors.outline },
            tickLabels: { fill: theme.colors.onSurfaceVariant },
            grid: { stroke: theme.colors.outline, strokeOpacity: 0.2 },
          }}
        />
        <VictoryLine
          data={chartData}
          style={{
            data: { stroke: theme.colors.primary, strokeWidth: 2 },
          }}
          interpolation="natural"
        />
      </VictoryChart>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
  },
});

export default PerformanceChart;

