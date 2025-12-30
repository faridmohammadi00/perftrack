import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Text, useTheme, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RouteProp } from '@react-navigation/native';
import { formatDate } from '../utils/calculations';
import i18n from '../utils/i18n';

type HistoryDetailRouteProp = RouteProp<{ params: { result: any } }, 'params'>;

interface HistoryDetailScreenProps {
  route: HistoryDetailRouteProp;
}

const HistoryDetailScreen: React.FC<HistoryDetailScreenProps> = ({ route }) => {
  const { result } = route.params;
  const theme = useTheme();

  const getScoreColor = (score: number) => {
    if (score >= 80) return theme.dark ? '#66bb6a' : '#388e3c';
    if (score >= 60) return theme.dark ? '#ffa726' : '#f57c00';
    return theme.dark ? '#ef5350' : '#d32f2f';
  };

  const scoreColor = getScoreColor(result.composite);

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.scrollContent}
    >
      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.headerRow}>
            <MaterialCommunityIcons 
              name="calendar-clock" 
              size={24} 
              color={theme.colors.primary} 
            />
            <View style={styles.headerInfo}>
              <Text style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
                {i18n.t('history.date')}
              </Text>
              <Text style={[styles.value, { color: theme.colors.onSurface }]}>
                {formatDate(result.date)}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content style={styles.scoreCardContent}>
          <Text style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
            {i18n.t('history.score')}
          </Text>
          <View style={styles.scoreContainer}>
            <Text style={[styles.score, { color: scoreColor }]}>
              {result.composite.toFixed(1)}%
            </Text>
            <View style={[styles.scoreBadge, { backgroundColor: scoreColor + '20' }]}>
              <Text style={[styles.scoreBadgeText, { color: scoreColor }]}>
                {result.composite >= 80 ? 'Excellent' : result.composite >= 60 ? 'Good' : 'Fair'}
              </Text>
            </View>
          </View>
          <View style={[styles.scoreBar, { backgroundColor: theme.colors.surfaceVariant }]}>
            <View style={[styles.scoreBarFill, { width: `${result.composite}%`, backgroundColor: scoreColor }]} />
          </View>
        </Card.Content>
      </Card>

      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="chart-box" size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Detailed Scores
            </Text>
          </View>
          <View style={styles.scoresContainer}>
            <View style={[styles.scoreRow, { borderBottomColor: theme.colors.outline }]}>
              <View style={styles.scoreRowLeft}>
                <MaterialCommunityIcons name="cpu-64-bit" size={20} color={theme.colors.primary} />
                <Text style={[styles.scoreLabel, { color: theme.colors.onSurfaceVariant }]}>
                  {i18n.t('dashboard.cpu')}
                </Text>
              </View>
              <Text style={[styles.scoreValue, { color: theme.colors.onSurface }]}>
                {result.scores.cpu.toFixed(2)} ms
              </Text>
            </View>
            <View style={[styles.scoreRow, { borderBottomColor: theme.colors.outline }]}>
              <View style={styles.scoreRowLeft}>
                <MaterialCommunityIcons name="memory" size={20} color="#1976d2" />
                <Text style={[styles.scoreLabel, { color: theme.colors.onSurfaceVariant }]}>
                  {i18n.t('dashboard.ram')}
                </Text>
              </View>
              <Text style={[styles.scoreValue, { color: theme.colors.onSurface }]}>
                {result.scores.ram.toFixed(2)} ms
              </Text>
            </View>
            <View style={[styles.scoreRow, { borderBottomColor: theme.colors.outline }]}>
              <View style={styles.scoreRowLeft}>
                <MaterialCommunityIcons name="harddisk" size={20} color="#388e3c" />
                <Text style={[styles.scoreLabel, { color: theme.colors.onSurfaceVariant }]}>
                  {i18n.t('dashboard.storage')}
                </Text>
              </View>
              <Text style={[styles.scoreValue, { color: theme.colors.onSurface }]}>
                {result.scores.storage.toFixed(2)} ms
              </Text>
            </View>
            <View style={styles.scoreRow}>
              <View style={styles.scoreRowLeft}>
                <MaterialCommunityIcons name="monitor" size={20} color={theme.colors.primary} />
                <Text style={[styles.scoreLabel, { color: theme.colors.onSurfaceVariant }]}>
                  UI
                </Text>
              </View>
              <Text style={[styles.scoreValue, { color: theme.colors.onSurface }]}>
                {result.scores.ui.toFixed(2)} ms
              </Text>
            </View>
          </View>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerInfo: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '500',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
  scoreCardContent: {
    alignItems: 'center',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 16,
  },
  score: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  scoreBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  scoreBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  scoreBar: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 8,
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 4,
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
  scoresContainer: {
    marginTop: 8,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  scoreRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  scoreLabel: {
    fontSize: 15,
  },
  scoreValue: {
    fontSize: 15,
    fontWeight: '600',
  },
});

export default HistoryDetailScreen;

