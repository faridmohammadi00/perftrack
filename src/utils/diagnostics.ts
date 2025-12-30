import { DiagnosticIssue, Suggestion } from '../types';
import { Platform } from 'react-native';

let Battery: any;
let DeviceInfo: any;

if (Platform.OS !== 'web') {
  Battery = require('expo-battery');
  DeviceInfo = require('react-native-device-info');
}

export const runDiagnostics = async (): Promise<{ issues: DiagnosticIssue[]; suggestions: Suggestion[] }> => {
  const issues: DiagnosticIssue[] = [];
  const suggestions: Suggestion[] = [];

  if (Platform.OS === 'web') {
    suggestions.push({
      id: 'web_platform',
      title: 'Web Platform',
      description: 'Some diagnostics are not available on web platform.',
      actionType: 'settings',
    });
    return { issues, suggestions };
  }

  try {
    const batteryLevel = await Battery.getBatteryLevelAsync();
    const batteryState = await Battery.getBatteryStateAsync();

    if (batteryLevel < 0.2 && batteryState === Battery.BatteryState.UNPLUGGED) {
      issues.push({
        id: 'low_battery',
        type: 'battery',
        severity: 'medium',
        title: 'Low Battery',
        description: 'Battery level is below 20%. Performance may be throttled.',
      });
    }

    const isLowPowerMode = await Battery.isLowPowerModeEnabledAsync();
    if (isLowPowerMode) {
      issues.push({
        id: 'low_power_mode',
        type: 'battery',
        severity: 'high',
        title: 'Low Power Mode Active',
        description: 'Low power mode is enabled, which reduces performance.',
      });
      suggestions.push({
        id: 'disable_low_power',
        title: 'Disable Low Power Mode',
        description: 'Disable low power mode for better performance.',
        actionType: 'settings',
        actionData: { screen: 'Battery' },
      });
    }

    const totalMemory = await DeviceInfo.getTotalMemory();
    const usedMemory = await DeviceInfo.getUsedMemory();
    const memoryUsagePercent = (usedMemory / totalMemory) * 100;

    if (memoryUsagePercent > 85) {
      issues.push({
        id: 'high_memory',
        type: 'memory',
        severity: 'high',
        title: 'High Memory Usage',
        description: `Memory usage is at ${memoryUsagePercent.toFixed(0)}%. Close background apps.`,
      });
      suggestions.push({
        id: 'clear_memory',
        title: 'Clear Background Apps',
        description: 'Close unused apps to free up memory.',
        actionType: 'settings',
        actionData: { screen: 'Apps' },
      });
    }

    if (issues.length === 0) {
      suggestions.push({
        id: 'maintain_performance',
        title: 'Maintain Performance',
        description: 'Keep your device updated and restart periodically.',
        actionType: 'restart',
      });
    }
  } catch (error) {
    console.error('Diagnostics failed:', error);
  }

  return { issues, suggestions };
};

export const getBatteryHealth = async (): Promise<number | null> => {
  if (Platform.OS === 'web') {
    return null;
  }
  try {
    const batteryLevel = await Battery.getBatteryLevelAsync();
    return Math.round(batteryLevel * 100);
  } catch (error) {
    console.error('Failed to get battery health:', error);
    return null;
  }
};

