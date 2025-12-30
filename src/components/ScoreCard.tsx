import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, useTheme } from 'react-native-paper';

interface ScoreCardProps {
  score: number;
  title?: string;
}

const ScoreCard: React.FC<ScoreCardProps> = ({ score, title = 'Performance Score' }) => {
  const theme = useTheme();
  
  const getScoreColor = (s: number) => {
    if (s >= 80) return theme.dark ? '#66bb6a' : '#388e3c';
    if (s >= 60) return theme.dark ? '#ffa726' : '#f57c00';
    return theme.dark ? '#ef5350' : '#d32f2f';
  };

  const scoreColor = getScoreColor(score);

  return (
    <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated" elevation={3}>
      <Card.Content style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.onSurfaceVariant }]}>{title}</Text>
        <View style={styles.scoreContainer}>
          <Text style={[styles.score, { color: scoreColor }]}>
            {score.toFixed(1)}%
          </Text>
          <View style={[styles.scoreBadge, { backgroundColor: scoreColor + '20' }]}>
            <Text style={[styles.scoreBadgeText, { color: scoreColor }]}>
              {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Fair'}
            </Text>
          </View>
        </View>
        <View style={[styles.barContainer, { backgroundColor: theme.colors.surfaceVariant }]}>
          <View style={[styles.bar, { width: `${score}%`, backgroundColor: scoreColor }]} />
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  content: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 14,
    marginBottom: 12,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 16,
  },
  score: {
    fontSize: 56,
    fontWeight: 'bold',
    letterSpacing: -1,
  },
  scoreBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  scoreBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  barContainer: {
    width: '100%',
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 8,
  },
  bar: {
    height: '100%',
    borderRadius: 5,
  },
});

export default ScoreCard;

