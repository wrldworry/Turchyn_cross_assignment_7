import React, { memo, useCallback, useState } from 'react';
import { Image, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SPACING } from '../constants/theme';
import { PERFORMANCE } from '../constants/performance';
import { useAppTheme } from '../context/ThemeContext';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

function ApiEventCard({ title, city, price, rating, imageUrl, dateLabel, category, description, cardWidth, onPress, onAddToCart }) {
  const { colors } = useAppTheme();
  const [expanded, setExpanded] = useState(false);

  if (__DEV__ && PERFORMANCE.renderLogEnabled) {
    console.count(`ApiEventCard render: ${title}`);
  }

  const toggleExpanded = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.create(
      PERFORMANCE.animationDuration,
      LayoutAnimation.Types.easeInEaseOut,
      LayoutAnimation.Properties.opacity
    ));
    setExpanded((current) => !current);
  }, []);

  return (
    <TouchableOpacity activeOpacity={0.84} onPress={onPress} style={[styles.card, { width: cardWidth, backgroundColor: colors.card }]}> 
      <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{title}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={14} color={colors.muted} />
            <Text style={[styles.metaText, { color: colors.muted }]}>{city}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="star" size={14} color={COLORS.primary} />
            <Text style={[styles.metaText, { color: colors.muted }]}>{rating}</Text>
          </View>
        </View>
        <View style={styles.metaRow}>
          <Text style={[styles.date, { color: colors.muted }]}>{dateLabel}</Text>
          <Text style={styles.category}>{category}</Text>
        </View>
        {expanded ? (
          <Text style={[styles.preview, { color: colors.muted }]} numberOfLines={3}>{description}</Text>
        ) : null}
        <View style={styles.footer}>
          <Text style={styles.price}>{price}</Text>
          <TouchableOpacity
            activeOpacity={0.75}
            style={[styles.expandButton, { borderColor: colors.border }]}
            onPress={(event) => {
              event.stopPropagation();
              toggleExpanded();
            }}
          >
            <Ionicons name={expanded ? 'chevron-up-outline' : 'chevron-down-outline'} size={14} color={COLORS.primary} />
            <Text style={styles.details}>{expanded ? 'Less' : 'More'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.75}
            style={styles.addButton}
            onPress={(event) => {
              event.stopPropagation();
              onAddToCart?.();
            }}
          >
            <Ionicons name="cart-outline" size={14} color={COLORS.primary} />
            <Text style={styles.details}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function areEqual(previous, next) {
  return previous.id === next.id
    && previous.cardWidth === next.cardWidth
    && previous.title === next.title
    && previous.rating === next.rating
    && previous.price === next.price; // callback behavior is stable through useCallback in HomeScreen
}

export default memo(ApiEventCard, areEqual);

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    ...SHADOW,
  },
  image: {
    width: '100%',
    aspectRatio: 1.45,
    backgroundColor: COLORS.primaryLight,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  title: {
    fontSize: 15,
    fontWeight: '900',
    minHeight: 38,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '700',
  },
  date: {
    fontSize: 12,
    fontWeight: '800',
  },
  category: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '900',
  },
  preview: {
    fontSize: 12,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  price: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '900',
    marginRight: 'auto',
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primaryLight,
  },
  details: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '800',
  },
});
