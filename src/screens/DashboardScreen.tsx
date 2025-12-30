import React, { useEffect, useCallback } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Button, ActivityIndicator, useTheme, Text, FAB } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setLoading, addResult, setLastRunDate, setBaseline } from '../store/slices/benchmarksSlice';
import { runFullBenchmark, createBenchmarkResult } from '../utils/benchmark';
import { storage } from '../utils/storage';
import ScoreCard from '../components/ScoreCard';
import PerformanceChart from '../components/PerformanceChart';
import HealthStatCard from '../components/HealthStatCard';
import { calculatePercentageChange } from '../utils/calculations';
import { getBatteryHealth } from '../utils/diagnostics';
import { setBatteryHealth } from '../store/slices/diagnosticsSlice';
import i18n from '../utils/i18n';

const DashboardScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const { results, baseline, isLoading } = useAppSelector(state => state.benchmarks);
  const batteryHealth = useAppSelector(state => state.diagnostics.batteryHealth);

  useEffect(() => {
    const loadBatteryHealth = async () => {
      const health = await getBatteryHealth();
      dispatch(setBatteryHealth(health));
    };
    loadBatteryHealth();
  }, [dispatch]);

  const handleRunBenchmark = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      const scores = await runFullBenchmark();
      const result = createBenchmarkResult(scores, baseline?.scores || null);
      
      dispatch(addResult(result));
      dispatch(setLastRunDate(new Date().toISOString()));
      
      if (!baseline) {
        dispatch(setBaseline(result));
        await storage.saveBaseline(result);
      }
      
      await storage.saveBenchmarks([...results, result]);
      await storage.saveLastRunDate(result.date);
    } catch (error) {
      Alert.alert(
        i18n.t('common.error'),
        'Benchmark failed. Please try again.',
        [{ text: i18n.t('common.retry'), onPress: handleRunBenchmark }]
      );
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, baseline, results]);

  const currentScore = results[0]?.composite || 100;
  const baselineScore = baseline?.composite || currentScore;
  const scoreChange = baseline ? calculatePercentageChange(currentScore, baselineScore) : 0;
  const cpuChange = baseline ? calculatePercentageChange(results[0]?.scores.cpu || baseline.scores.cpu, baseline.scores.cpu) : 0;
  const ramChange = baseline ? calculatePercentageChange(results[0]?.scores.ram || baseline.scores.ram, baseline.scores.ram) : 0;
  const storageChange = baseline ? calculatePercentageChange(results[0]?.scores.storage || baseline.scores.storage, baseline.scores.storage) : 0;

  const hasNoResults = results.length === 0;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {hasNoResults ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons 
              name="speedometer" 
              size={80} 
              color={theme.colors.primary} 
              style={styles.emptyIcon}
            />
            <Text 
              variant="headlineSmall" 
              style={[styles.emptyTitle, { color: theme.colors.onSurface }]}
            >
              No Benchmarks Yet
            </Text>
            <Text 
              variant="bodyMedium" 
              style={[styles.emptyDescription, { color: theme.colors.onSurfaceVariant }]}
            >
              Run your first benchmark to establish a baseline and start tracking your device performance.
            </Text>
          </View>
        ) : (
          <>
            <ScoreCard score={currentScore} title={i18n.t('dashboard.currentScore')} />
            
            {baseline && scoreChange !== 0 && (
              <View style={[styles.trendIndicator, { backgroundColor: theme.colors.surfaceVariant }]}>
                <MaterialCommunityIcons 
                  name={scoreChange > 0 ? "trending-up" : "trending-down"} 
                  size={20} 
                  color={scoreChange > 0 ? (theme.dark ? '#66bb6a' : '#388e3c') : (theme.dark ? '#ef5350' : '#d32f2f')} 
                />
                <Text style={[styles.trendText, { 
                  color: scoreChange > 0 
                    ? (theme.dark ? '#66bb6a' : '#388e3c') 
                    : (theme.dark ? '#ef5350' : '#d32f2f')
                }]}>
                  {scoreChange > 0 ? '+' : ''}{scoreChange.toFixed(1)}% {scoreChange > 0 ? 'improvement' : 'degradation'} since baseline
                </Text>
              </View>
            )}
            
            <View style={styles.section}>
              <Text variant="titleMedium" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
                {i18n.t('dashboard.healthStats')}
              </Text>
              <HealthStatCard
                label={i18n.t('dashboard.cpu')}
                value={`${results[0]?.scores.cpu.toFixed(0) || 'N/A'}ms`}
                change={-cpuChange}
                icon="cpu-64-bit"
                color={theme.colors.primary}
              />
              <HealthStatCard
                label={i18n.t('dashboard.ram')}
                value={`${results[0]?.scores.ram.toFixed(0) || 'N/A'}ms`}
                change={-ramChange}
                icon="memory"
                color="#1976d2"
              />
              <HealthStatCard
                label={i18n.t('dashboard.storage')}
                value={`${results[0]?.scores.storage.toFixed(0) || 'N/A'}ms`}
                change={-storageChange}
                icon="harddisk"
                color="#388e3c"
              />
              {batteryHealth !== null && (
                <HealthStatCard
                  label={i18n.t('dashboard.battery')}
                  value={`${batteryHealth}%`}
                  icon="battery"
                  color="#f57c00"
                />
              )}
            </View>

            {results.length > 0 && (
              <View style={[styles.chartSection, { backgroundColor: theme.colors.surface }]}>
                <Text variant="titleMedium" style={[styles.chartTitle, { color: theme.colors.onSurface }]}>
                  {i18n.t('dashboard.trend')}
                </Text>
                <PerformanceChart results={results.slice(0, 20)} height={250} />
              </View>
            )}
          </>
        )}
        
        <View style={styles.bottomSpacer} />
      </ScrollView>

      <FAB
        icon={isLoading ? () => <ActivityIndicator color={theme.colors.onPrimary} /> : "play"}
        label={isLoading ? "Running..." : i18n.t('dashboard.runBenchmark')}
        onPress={handleRunBenchmark}
        disabled={isLoading}
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        color={theme.colors.onPrimary}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    minHeight: 400,
  },
  emptyIcon: {
    marginBottom: 24,
    opacity: 0.8,
  },
  emptyTitle: {
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyDescription: {
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  section: {
    marginTop: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    marginHorizontal: 16,
    marginBottom: 12,
    fontWeight: '600',
  },
  trendIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  trendText: {
    fontSize: 14,
    fontWeight: '600',
  },
  chartSection: {
    marginVertical: 16,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  chartTitle: {
    marginBottom: 16,
    fontWeight: '600',
  },
  bottomSpacer: {
    height: 20,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default DashboardScreen;

