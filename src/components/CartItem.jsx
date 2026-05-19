import React, { memo, useCallback, useState } from 'react';
import { Image, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SPACING } from '../constants/theme';
import { PERFORMANCE } from '../constants/performance';
import { useAppTheme } from '../context/ThemeContext';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const { colors } = useAppTheme();
  const [expanded, setExpanded] = useState(false);

  if (__DEV__ && PERFORMANCE.renderLogEnabled) {
    console.count(`CartItem render: ${item.id}`);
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
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}> 
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{item.title}</Text>
        <Text style={[styles.meta, { color: colors.muted }]}>{item.city} • {item.price}</Text>
        {expanded ? (
          <View style={[styles.optimizationBox, { backgroundColor: colors.screen, borderColor: colors.border }]}> 
            <Text style={[styles.optimizationText, { color: colors.muted }]}>LayoutAnimation opens this ticket info without manual height calculations.</Text>
            <Text style={[styles.optimizationText, { color: colors.muted }]}>Quantity updates are managed by Redux Toolkit.</Text>
          </View>
        ) : null}
        <View style={styles.actionsRow}>
          <View style={[styles.quantityBox, { borderColor: colors.border }]}> 
            <TouchableOpacity onPress={onDecrease} style={styles.quantityButton} activeOpacity={0.75}>
              <Ionicons name="remove" size={16} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={[styles.quantity, { color: colors.text }]}>{item.quantity}</Text>
            <TouchableOpacity onPress={onIncrease} style={styles.quantityButton} activeOpacity={0.75}>
              <Ionicons name="add" size={16} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={toggleExpanded} style={[styles.moreButton, { borderColor: colors.border }]} activeOpacity={0.75}>
            <Ionicons name={expanded ? 'chevron-up-outline' : 'chevron-down-outline'} size={16} color={COLORS.primary} />
            <Text style={styles.moreText}>{expanded ? 'Less' : 'Info'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onRemove} style={styles.removeButton} activeOpacity={0.75}>
            <Ionicons name="trash-outline" size={17} color={COLORS.danger} />
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function areEqual(previous, next) {
  return previous.item.id === next.item.id
    && previous.item.quantity === next.item.quantity
    && previous.item.title === next.item.title;
}

export default memo(CartItem, areEqual);

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOW,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryLight,
  },
  content: {
    flex: 1,
    gap: SPACING.sm,
  },
  title: {
    fontSize: 14,
    fontWeight: '900',
    lineHeight: 19,
  },
  meta: {
    fontSize: 12,
    fontWeight: '700',
  },
  optimizationBox: {
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    gap: 3,
  },
  optimizationText: {
    fontSize: 12,
    lineHeight: 17,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
  },
  quantityButton: {
    width: 32,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    minWidth: 28,
    textAlign: 'center',
    fontWeight: '900',
  },
  moreButton: {
    borderWidth: 1,
    borderRadius: RADIUS.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: SPACING.sm,
    height: 30,
  },
  moreText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 12,
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  removeText: {
    color: COLORS.danger,
    fontWeight: '800',
    fontSize: 12,
  },
});
