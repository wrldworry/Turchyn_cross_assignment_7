import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { SPACING } from '../constants/theme';
import { useAppTheme } from '../context/ThemeContext';

export default function AppHeader({ title = 'Events', showAvatar = true, onMenuPress }) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onMenuPress} style={styles.iconButton}>
        <Ionicons name="menu-outline" size={24} color={colors.text} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      {showAvatar ? <Avatar size={34} /> : <View style={styles.iconButton} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: SPACING.md },
  title: { fontSize: 18, fontWeight: '800' },
  iconButton: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center' },
});
