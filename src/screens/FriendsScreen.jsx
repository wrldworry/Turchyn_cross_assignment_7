import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import ErrorState from '../components/ErrorState';
import FriendCard from '../components/FriendCard';
import LoadingState from '../components/LoadingState';
import ScreenContainer from '../components/ScreenContainer';
import { fetchFriends } from '../api/eventsApi';
import { COLORS, SPACING } from '../constants/theme';

export default function FriendsScreen({ navigation }) {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadFriends = useCallback(async ({ refresh = false } = {}) => {
    try {
      refresh ? setRefreshing(true) : setLoading(true);
      setError('');
      const result = await fetchFriends();
      setFriends(result);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadFriends();
  }, [loadFriends]);

  if (loading) {
    return (
      <ScreenContainer>
        <AppHeader title="Friends API" onMenuPress={() => navigation.openDrawer()} />
        <LoadingState text="Loading friends from API..." />
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer>
        <AppHeader title="Friends API" onMenuPress={() => navigation.openDrawer()} />
        <ErrorState message={error} onRetry={() => loadFriends()} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer contentStyle={styles.screenContent}>
      <FlatList
        data={friends}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => loadFriends({ refresh: true })} />}
        ListHeaderComponent={
          <View style={styles.headerContent}>
            <AppHeader title="Friends API" onMenuPress={() => navigation.openDrawer()} />
            <Text style={styles.description}>
              This tab also has working logic: it loads users from JSONPlaceholder, stores them in state and displays them in a FlatList.
            </Text>
          </View>
        }
        renderItem={({ item }) => <FriendCard {...item} />}
        contentContainerStyle={styles.listContent}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  headerContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
    paddingBottom: SPACING.md,
  },
  description: {
    color: COLORS.muted,
    lineHeight: 21,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 96,
  },
});
