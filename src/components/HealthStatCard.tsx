import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import i18n from '../utils/i18n';

interface HealthStatCardProps {
  label: string;
  value: string;
  change?: number;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color?: string;
}

const HealthStatCard: React.FC<HealthStatCardProps> = ({ label, value, change, icon, color }) => {
  const theme = useTheme();
  const iconColor = color || theme.colors.primary;
  const changeColor = change && change < 0 
    ? (theme.dark ? '#ef5350' : '#d32f2f')
    : (theme.dark ? '#66bb6a' : '#388e3c');
  const changeText = change ? `${change > 0 ? '+' : ''}${change.toFixed(1)}%` : '';

  return (
    <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated" elevation={1}>
      <Card.Content style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: iconColor + '15' }]}>
          <MaterialCommunityIcons name={icon} size={28} color={iconColor} />
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>{label}</Text>
          <Text style={[styles.value, { color: theme.colors.onSurface }]}>{value}</Text>
          {change !== undefined && (
            <View style={styles.changeRow}>
              <MaterialCommunityIcons 
                name={change > 0 ? "trending-up" : "trending-down"} 
                size={14} 
                color={changeColor} 
              />
              <Text style={[styles.change, { color: changeColor }]}>
                {changeText} {i18n.t('dashboard.sinceBaseline')}
              </Text>
            </View>
          )}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 16,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    marginBottom: 6,
    fontWeight: '500',
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  change: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default HealthStatCard;

