import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { useAppTheme } from '../context/ThemeContext';

export default function CategoryPills({ items, active, onSelect }) {
  const { colors } = useAppTheme();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
      {items.map((item) => {
        const selected = item === active;
        return (
          <TouchableOpacity
            key={item}
            onPress={() => onSelect(item)}
            style={[styles.pill, { backgroundColor: colors.card, borderColor: colors.border }, selected && styles.activePill]}
          >
            <Text style={[styles.text, selected ? styles.activeText : { color: COLORS.primary }]}>{item}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { gap: SPACING.sm, paddingVertical: SPACING.sm },
  pill: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: RADIUS.lg, borderWidth: 1 },
  activePill: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  text: { fontSize: 11, fontWeight: '700' },
  activeText: { color: COLORS.bg },
});
