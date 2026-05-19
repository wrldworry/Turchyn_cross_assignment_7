import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useDispatch } from 'react-redux';
import AppHeader from '../components/AppHeader';
import SearchBar from '../components/SearchBar';
import CategoryPills from '../components/CategoryPills';
import ApiEventCard from '../components/ApiEventCard';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import ScreenContainer from '../components/ScreenContainer';
import { fetchEvents } from '../api/eventsApi';
import { categories } from '../data/mockData';
import { COLORS, SPACING } from '../constants/theme';
import { SCREENS } from '../constants/screens';
import { addItem } from '../store/cartSlice';
import { useAppTheme } from '../context/ThemeContext';

const ALL_CATEGORY = 'All';
const apiCategories = categories;

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);
  const [query, setQuery] = useState('');
  const [apiEvents, setApiEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const { colors } = useAppTheme();
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;
  const contentWidth = Math.min(width - SPACING.lg * 2, isLandscape ? 760 : 430);
  const columns = contentWidth > 620 ? 2 : 1;
  const cardGap = SPACING.md;
  const cardWidth = columns === 2 ? (contentWidth - SPACING.lg * 2 - cardGap) / 2 : contentWidth - SPACING.lg * 2;

  const loadEvents = useCallback(async ({ refresh = false } = {}) => {
    try {
      if (refresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError('');
      const result = await fetchEvents();
      setApiEvents(result);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const filteredEvents = useMemo(() => {
    return apiEvents.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = activeCategory === ALL_CATEGORY || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [activeCategory, apiEvents, query]);

  const openDetails = useCallback((event) => {
    navigation.navigate(SCREENS.EVENT_DETAILS, {
      eventId: event.apiId,
      eventPreview: event,
    });
  }, [navigation]);

  const addEventToCart = useCallback((event) => {
    dispatch(addItem(event));
  }, [dispatch]);

  const renderApiEvent = useCallback(({ item }) => (
    <ApiEventCard
      {...item}
      cardWidth={cardWidth}
      onPress={() => openDetails(item)}
      onAddToCart={() => addEventToCart(item)}
    />
  ), [addEventToCart, cardWidth, openDetails]);

  const keyExtractor = useCallback((item) => item.id, []);

  const refreshEvents = useCallback(() => loadEvents({ refresh: true }), [loadEvents]);

  if (loading) {
    return (
      <ScreenContainer>
        <AppHeader title="API Events" onMenuPress={() => navigation.openDrawer()} />
        <LoadingState />
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer>
        <AppHeader title="API Events" onMenuPress={() => navigation.openDrawer()} />
        <ErrorState message={error} onRetry={() => loadEvents()} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer contentStyle={styles.screenContent}>
      <FlatList
        key={`api-events-${columns}`}
        data={filteredEvents}
        numColumns={columns}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={columns > 1 ? styles.columnWrapper : undefined}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refreshEvents} />}
        ListHeaderComponent={
          <View style={styles.headerContent}>
            <AppHeader title="API Events" onMenuPress={() => navigation.openDrawer()} />
            <Text style={[styles.description, { color: colors.muted }]}> 
              Events are loaded from a public REST API with fetch(), stored in state and opened through Stack Navigation.
            </Text>
            <SearchBar value={query} onChangeText={setQuery} placeholder="Search API events" />
            <CategoryPills items={apiCategories} active={activeCategory} onSelect={setActiveCategory} />
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Remote events</Text>
              <Text style={styles.counter}>{filteredEvents.length} items</Text>
            </View>
          </View>
        }
        renderItem={renderApiEvent}
        keyExtractor={keyExtractor}
        ListEmptyComponent={<Text style={[styles.emptyText, { color: colors.muted }]}>No events match your search.</Text>}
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.text,
  },
  counter: {
    color: COLORS.primary,
    fontWeight: '800',
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 96,
  },
  columnWrapper: {
    gap: SPACING.md,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.muted,
    padding: SPACING.xl,
  },
});
