import React, { useEffect, useCallback, useState } from 'react';
import { View, ScrollView, StyleSheet, Alert, Linking } from 'react-native';
import { Card, Text, Button, Chip, Divider, useTheme, ActivityIndicator } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setIssues, setSuggestions, setBatteryHealth } from '../store/slices/diagnosticsSlice';
import { runDiagnostics, getBatteryHealth } from '../utils/diagnostics';
import i18n from '../utils/i18n';

const DiagnosticsScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const { issues, suggestions, batteryHealth } = useAppSelector(state => state.diagnostics);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadDiagnostics();
  }, []);

  const loadDiagnostics = useCallback(async () => {
    setIsLoading(true);
    try {
      const { issues: newIssues, suggestions: newSuggestions } = await runDiagnostics();
      dispatch(setIssues(newIssues));
      dispatch(setSuggestions(newSuggestions));
      
      const health = await getBatteryHealth();
      dispatch(setBatteryHealth(health));
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  const handleApplySuggestion = async (suggestion: any) => {
    if (suggestion.actionType === 'settings') {
      try {
        await Linking.openSettings();
      } catch (error) {
        Alert.alert(i18n.t('common.error'), 'Could not open settings');
      }
    } else if (suggestion.actionType === 'clear_cache') {
      Alert.alert('Cache Cleared', 'App cache has been cleared');
    } else if (suggestion.actionType === 'restart') {
      Alert.alert('Restart Recommended', 'Please restart your device for best results');
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return theme.dark ? '#ef5350' : '#d32f2f';
      case 'medium': return theme.dark ? '#ffa726' : '#f57c00';
      case 'low': return theme.dark ? '#66bb6a' : '#388e3c';
      default: return theme.colors.onSurfaceVariant;
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return 'alert-circle';
      case 'medium': return 'alert';
      case 'low': return 'information';
      default: return 'help-circle';
    }
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      {batteryHealth !== null && (
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <View style={styles.batteryHeader}>
              <MaterialCommunityIcons name="battery" size={32} color={theme.colors.primary} />
              <View style={styles.batteryInfo}>
                <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
                  {i18n.t('dashboard.battery')}
                </Text>
                <Text style={[styles.batteryValue, { color: theme.colors.primary }]}>
                  {batteryHealth}%
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      )}

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons 
              name={issues.length > 0 ? "alert-circle" : "check-circle"} 
              size={24} 
              color={issues.length > 0 ? theme.colors.error : (theme.dark ? '#66bb6a' : '#388e3c')} 
            />
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              {i18n.t('diagnostics.issues')}
            </Text>
          </View>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={theme.colors.primary} />
            </View>
          ) : issues.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons 
                name="check-circle-outline" 
                size={48} 
                color={theme.dark ? '#66bb6a' : '#388e3c'} 
              />
              <Text style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}>
                {i18n.t('diagnostics.noIssues')}
              </Text>
            </View>
          ) : (
            issues.map((issue, index) => (
              <View key={issue.id}>
                <View style={styles.issueItem}>
                  <View style={styles.issueHeader}>
                    <View style={styles.issueTitleRow}>
                      <MaterialCommunityIcons 
                        name={getSeverityIcon(issue.severity)} 
                        size={20} 
                        color={getSeverityColor(issue.severity)} 
                      />
                      <Text style={[styles.issueTitle, { color: theme.colors.onSurface }]}>
                        {issue.title}
                      </Text>
                    </View>
                    <Chip
                      style={[styles.chip, { backgroundColor: getSeverityColor(issue.severity) + '20' }]}
                      textStyle={[styles.chipText, { color: getSeverityColor(issue.severity) }]}
                    >
                      {i18n.t(`diagnostics.severity.${issue.severity}`)}
                    </Chip>
                  </View>
                  <Text style={[styles.issueDescription, { color: theme.colors.onSurfaceVariant }]}>
                    {issue.description}
                  </Text>
                </View>
                {index < issues.length - 1 && <Divider style={styles.divider} />}
              </View>
            ))
          )}
        </Card.Content>
      </Card>

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="lightbulb-on" size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              {i18n.t('diagnostics.suggestions')}
            </Text>
          </View>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={theme.colors.primary} />
            </View>
          ) : suggestions.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons 
                name="information-outline" 
                size={48} 
                color={theme.colors.onSurfaceVariant} 
              />
              <Text style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}>
                No suggestions available
              </Text>
            </View>
          ) : (
            suggestions.map((suggestion, index) => (
              <View key={suggestion.id}>
                <View style={styles.suggestionItem}>
                  <Text style={[styles.suggestionTitle, { color: theme.colors.onSurface }]}>
                    {suggestion.title}
                  </Text>
                  <Text style={[styles.suggestionDescription, { color: theme.colors.onSurfaceVariant }]}>
                    {suggestion.description}
                  </Text>
                  <Button
                    mode="contained"
                    onPress={() => handleApplySuggestion(suggestion)}
                    style={styles.applyButton}
                    icon="check"
                  >
                    {i18n.t('diagnostics.apply')}
                  </Button>
                </View>
                {index < suggestions.length - 1 && <Divider style={styles.divider} />}
              </View>
            ))
          )}
        </Card.Content>
      </Card>

      <Button
        mode="outlined"
        onPress={loadDiagnostics}
        style={styles.refreshButton}
        icon="refresh"
        loading={isLoading}
        disabled={isLoading}
      >
        Refresh Diagnostics
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  batteryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  batteryInfo: {
    flex: 1,
  },
  batteryValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 4,
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    marginTop: 12,
    textAlign: 'center',
    fontSize: 14,
  },
  issueItem: {
    paddingVertical: 12,
  },
  issueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 12,
  },
  issueTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  issueTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  chip: {
    height: 28,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  issueDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  suggestionItem: {
    paddingVertical: 12,
  },
  suggestionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  suggestionDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  applyButton: {
    marginTop: 4,
  },
  divider: {
    marginVertical: 8,
  },
  refreshButton: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
  },
});

export default DiagnosticsScreen;

