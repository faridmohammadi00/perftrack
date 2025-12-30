import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { List, Card, Button, Text, useTheme, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { removeResult } from '../store/slices/benchmarksSlice';
import { storage } from '../utils/storage';
import { formatDate } from '../utils/calculations';
import { useNavigation } from '@react-navigation/native';
import i18n from '../utils/i18n';

const HistoryScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const theme = useTheme();
  const { results } = useAppSelector(state => state.benchmarks);

  const handleDelete = (id: string) => {
    Alert.alert(
      i18n.t('common.error'),
      'Are you sure you want to delete this result?',
      [
        { text: i18n.t('common.cancel'), style: 'cancel' },
        {
          text: i18n.t('history.delete'),
          style: 'destructive',
          onPress: async () => {
            dispatch(removeResult(id));
            const updatedResults = results.filter(r => r.id !== id);
            await storage.saveBenchmarks(updatedResults);
          },
        },
      ]
    );
  };

  const handleItemPress = (result: any) => {
    navigation.navigate('HistoryDetail' as never, { result } as never);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return theme.dark ? '#66bb6a' : '#388e3c';
    if (score >= 60) return theme.dark ? '#ffa726' : '#f57c00';
    return theme.dark ? '#ef5350' : '#d32f2f';
  };

  if (results.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.background }]}>
        <MaterialCommunityIcons 
          name="chart-line-variant" 
          size={80} 
          color={theme.colors.primary} 
          style={styles.emptyIcon}
        />
        <Text 
          variant="headlineSmall" 
          style={[styles.emptyTitle, { color: theme.colors.onSurface }]}
        >
          No History Yet
        </Text>
        <Text 
          variant="bodyMedium" 
          style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}
        >
          {i18n.t('history.noResults')}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const scoreColor = getScoreColor(item.composite);
          return (
            <Card 
              style={[styles.card, { backgroundColor: theme.colors.surface }]} 
              onPress={() => handleItemPress(item)}
              mode="elevated"
            >
              <Card.Content style={styles.cardContent}>
                <View style={styles.row}>
                  <View style={styles.info}>
                    <View style={styles.dateRow}>
                      <MaterialCommunityIcons 
                        name="calendar-clock" 
                        size={16} 
                        color={theme.colors.onSurfaceVariant} 
                      />
                      <Text style={[styles.date, { color: theme.colors.onSurfaceVariant }]}>
                        {formatDate(item.date)}
                      </Text>
                    </View>
                    <View style={styles.scoreRow}>
                      <Text style={[styles.score, { color: scoreColor }]}>
                        {item.composite.toFixed(1)}%
                      </Text>
                      <View style={[styles.scoreBadge, { backgroundColor: scoreColor + '20' }]}>
                        <Text style={[styles.scoreBadgeText, { color: scoreColor }]}>
                          {item.composite >= 80 ? 'Excellent' : item.composite >= 60 ? 'Good' : 'Fair'}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <IconButton
                    icon="delete-outline"
                    iconColor={theme.colors.error}
                    size={24}
                    onPress={() => handleDelete(item.id)}
                    style={styles.deleteButton}
                  />
                </View>
              </Card.Content>
            </Card>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 8,
  },
  card: {
    marginVertical: 6,
    marginHorizontal: 8,
  },
  cardContent: {
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  date: {
    fontSize: 13,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  score: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  scoreBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  scoreBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  deleteButton: {
    margin: 0,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    marginBottom: 24,
    opacity: 0.8,
  },
  emptyTitle: {
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
});

export default HistoryScreen;

