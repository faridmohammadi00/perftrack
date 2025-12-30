import { Platform } from 'react-native';

let Notifications: any;
if (Platform.OS !== 'web') {
  Notifications = require('expo-notifications');
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });
}

export const requestPermissions = async (): Promise<boolean> => {
  if (Platform.OS === 'web' || !Notifications) {
    return false;
  }
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

export const schedulePerformanceAlert = async (dropPercent: number): Promise<void> => {
  if (Platform.OS === 'web' || !Notifications) {
    console.log(`Performance drop detected: ${dropPercent.toFixed(0)}%`);
    return;
  }
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Performance Drop Detected',
      body: `Your device performance has dropped ${dropPercent.toFixed(0)}%. Check suggestions for improvements.`,
      data: { type: 'performance_drop' },
    },
    trigger: null,
  });
};

export const cancelAllNotifications = async (): Promise<void> => {
  if (Platform.OS === 'web' || !Notifications) {
    return;
  }
  await Notifications.cancelAllScheduledNotificationsAsync();
};

