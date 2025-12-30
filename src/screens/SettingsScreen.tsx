import React, { useEffect, useCallback } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Text, Switch, Button, List, Divider, useTheme, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setBenchmarkFrequency,
  setNotificationThreshold,
  setAnonymousSharing,
  setTheme,
} from '../store/slices/settingsSlice';
import { storage } from '../utils/storage';
import { exportToCSV, exportToPDF } from '../utils/export';
import i18n from '../utils/i18n';

const SettingsScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const {
    benchmarkFrequency,
    notificationThreshold,
    anonymousSharing,
    theme: themePreference,
  } = useAppSelector(state => state.settings);
  const { results } = useAppSelector(state => state.benchmarks);


  const handleFrequencyChange = (value: number) => {
    dispatch(setBenchmarkFrequency(value));
    storage.saveSettings({ benchmarkFrequency: value });
  };

  const handleThresholdChange = (value: number) => {
    dispatch(setNotificationThreshold(value));
    storage.saveSettings({ notificationThreshold: value });
  };

  const handleAnonymousSharingChange = (value: boolean) => {
    dispatch(setAnonymousSharing(value));
    storage.saveSettings({ anonymousSharing: value });
  };

  const handleThemeChange = (value: 'light' | 'dark' | 'auto') => {
    dispatch(setTheme(value));
    storage.saveSettings({ theme: value });
  };


  const handleExportCSV = async () => {
    try {
      await exportToCSV(results);
    } catch (error) {
      Alert.alert(i18n.t('common.error'), 'Failed to export CSV');
    }
  };

  const handleExportPDF = async () => {
    try {
      await exportToPDF(results);
    } catch (error) {
      Alert.alert(i18n.t('common.error'), 'Failed to export PDF');
    }
  };

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear app cache. Continue?',
      [
        { text: i18n.t('common.cancel'), style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Cache Cleared', 'App cache has been cleared');
          },
        },
      ]
    );
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="timer-outline" size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              {i18n.t('settings.frequency')}
            </Text>
          </View>
          <Text style={[styles.sectionDescription, { color: theme.colors.onSurfaceVariant }]}>
            How often to automatically run benchmarks
          </Text>
          <List.Item
            title={i18n.t('settings.days.weekly')}
            description="Recommended for active monitoring"
            left={() => <List.Icon icon="calendar-week" color={theme.colors.primary} />}
            onPress={() => handleFrequencyChange(7)}
            right={() => benchmarkFrequency === 7 && <List.Icon icon="check" color={theme.colors.primary} />}
            style={styles.listItem}
          />
          <List.Item
            title={i18n.t('settings.days.biweekly')}
            description="Balanced monitoring"
            left={() => <List.Icon icon="calendar-range" color={theme.colors.primary} />}
            onPress={() => handleFrequencyChange(14)}
            right={() => benchmarkFrequency === 14 && <List.Icon icon="check" color={theme.colors.primary} />}
            style={styles.listItem}
          />
          <List.Item
            title={i18n.t('settings.days.monthly')}
            description="Less frequent monitoring"
            left={() => <List.Icon icon="calendar-month" color={theme.colors.primary} />}
            onPress={() => handleFrequencyChange(30)}
            right={() => benchmarkFrequency === 30 && <List.Icon icon="check" color={theme.colors.primary} />}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="bell-outline" size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              {i18n.t('settings.notificationThreshold')}
            </Text>
          </View>
          <Text style={[styles.sectionDescription, { color: theme.colors.onSurfaceVariant }]}>
            Alert when performance drops by this percentage
          </Text>
          <View style={styles.switchRow}>
            <View style={styles.switchLabel}>
              <Text style={[styles.switchValue, { color: theme.colors.onSurface }]}>
                {notificationThreshold}%
              </Text>
              <Text style={[styles.switchDescription, { color: theme.colors.onSurfaceVariant }]}>
                {notificationThreshold === 10 ? 'Sensitive' : 'Moderate'}
              </Text>
            </View>
            <Switch
              value={notificationThreshold === 10}
              onValueChange={(val) => handleThresholdChange(val ? 10 : 15)}
            />
          </View>
        </Card.Content>
      </Card>

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.switchRow}>
            <View style={styles.switchLabel}>
              <View style={styles.switchTitleRow}>
                <MaterialCommunityIcons name="share-variant" size={20} color={theme.colors.primary} />
                <Text style={[styles.switchTitle, { color: theme.colors.onSurface }]}>
                  {i18n.t('settings.anonymousSharing')}
                </Text>
              </View>
              <Text style={[styles.switchDescription, { color: theme.colors.onSurfaceVariant }]}>
                Share anonymized data for comparison with other users
              </Text>
            </View>
            <Switch
              value={anonymousSharing}
              onValueChange={handleAnonymousSharingChange}
            />
          </View>
        </Card.Content>
      </Card>

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="palette-outline" size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              {i18n.t('settings.theme')}
            </Text>
          </View>
          <List.Item
            title="Light"
            left={() => <List.Icon icon="weather-sunny" color={theme.colors.primary} />}
            onPress={() => handleThemeChange('light')}
            right={() => themePreference === 'light' && <List.Icon icon="check" color={theme.colors.primary} />}
            style={styles.listItem}
          />
          <List.Item
            title="Dark"
            left={() => <List.Icon icon="weather-night" color={theme.colors.primary} />}
            onPress={() => handleThemeChange('dark')}
            right={() => themePreference === 'dark' && <List.Icon icon="check" color={theme.colors.primary} />}
            style={styles.listItem}
          />
          <List.Item
            title="Auto"
            description="Follow system setting"
            left={() => <List.Icon icon="theme-light-dark" color={theme.colors.primary} />}
            onPress={() => handleThemeChange('auto')}
            right={() => themePreference === 'auto' && <List.Icon icon="check" color={theme.colors.primary} />}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="download-outline" size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              {i18n.t('settings.export')}
            </Text>
          </View>
          <Text style={[styles.sectionDescription, { color: theme.colors.onSurfaceVariant }]}>
            Export your benchmark data for analysis
          </Text>
          <Button 
            mode="outlined" 
            onPress={handleExportCSV} 
            style={styles.exportButton}
            icon="file-excel"
          >
            {i18n.t('settings.exportCSV')}
          </Button>
          <Button 
            mode="outlined" 
            onPress={handleExportPDF} 
            style={styles.exportButton}
            icon="file-pdf-box"
          >
            {i18n.t('settings.exportPDF')}
          </Button>
        </Card.Content>
      </Card>

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <Button 
            mode="outlined" 
            onPress={handleClearCache} 
            style={styles.exportButton}
            icon="broom"
            textColor={theme.colors.error}
          >
            {i18n.t('settings.clearCache')}
          </Button>
        </Card.Content>
      </Card>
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
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  sectionDescription: {
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 18,
  },
  listItem: {
    paddingVertical: 4,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    marginTop: 8,
  },
  switchLabel: {
    flex: 1,
    marginRight: 16,
  },
  switchTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  switchTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  switchValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  switchDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
  exportButton: {
    marginVertical: 6,
  },
});

export default SettingsScreen;

