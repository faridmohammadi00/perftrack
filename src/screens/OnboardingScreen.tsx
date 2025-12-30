import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Button, ActivityIndicator, Card, useTheme, ProgressBar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setBaseline, addResult, setLastRunDate } from '../store/slices/benchmarksSlice';
import { setHasCompletedOnboarding } from '../store/slices/settingsSlice';
import { runFullBenchmark, createBenchmarkResult } from '../utils/benchmark';
import { storage } from '../utils/storage';
import i18n from '../utils/i18n';

const OnboardingScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleStart = useCallback(async () => {
    setIsRunning(true);
    setProgress(0);
    
    try {
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 0.1, 0.9));
      }, 200);

      const scores = await runFullBenchmark();
      clearInterval(progressInterval);
      setProgress(1);
      
      const result = createBenchmarkResult(scores, null);
      
      dispatch(setBaseline(result));
      dispatch(addResult(result));
      dispatch(setLastRunDate(new Date().toISOString()));
      dispatch(setHasCompletedOnboarding(true));
      
      await storage.saveBaseline(result);
      await storage.saveBenchmarks([result]);
      await storage.saveLastRunDate(result.date);
      await storage.setOnboardingComplete(true);
    } catch (error) {
      Alert.alert(
        i18n.t('common.error'),
        'Failed to establish baseline. Please try again.',
        [{ text: i18n.t('common.retry'), onPress: handleStart }]
      );
      setIsRunning(false);
      setProgress(0);
    }
  }, [dispatch]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content style={styles.content}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons 
              name="speedometer" 
              size={80} 
              color={theme.colors.primary} 
            />
          </View>
          
          <Text 
            variant="headlineMedium" 
            style={[styles.title, { color: theme.colors.onSurface }]}
          >
            {i18n.t('onboarding.welcome')}
          </Text>
          
          <Text 
            variant="bodyLarge" 
            style={[styles.description, { color: theme.colors.onSurfaceVariant }]}
          >
            {i18n.t('onboarding.description')}
          </Text>
          
          {isRunning ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text 
                variant="bodyMedium" 
                style={[styles.loadingText, { color: theme.colors.onSurfaceVariant }]}
              >
                {i18n.t('onboarding.establishingBaseline')}
              </Text>
              <ProgressBar 
                progress={progress} 
                color={theme.colors.primary} 
                style={styles.progressBar}
              />
            </View>
          ) : (
            <Button
              mode="contained"
              onPress={handleStart}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
              icon="play"
            >
              {i18n.t('onboarding.getStarted')}
            </Button>
          )}
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    elevation: 4,
  },
  content: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: '700',
  },
  description: {
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  button: {
    minWidth: 200,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    alignItems: 'center',
    width: '100%',
    marginTop: 24,
  },
  loadingText: {
    marginTop: 20,
    marginBottom: 16,
  },
  progressBar: {
    width: '100%',
    height: 6,
    borderRadius: 3,
  },
});

export default OnboardingScreen;

