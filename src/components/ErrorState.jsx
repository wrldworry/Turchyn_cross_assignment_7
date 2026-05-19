import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from './CustomButton';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function ErrorState({ message, onRetry }) {
  return (
    <View style={styles.card}>
      <Ionicons name="cloud-offline-outline" size={42} color={COLORS.danger} />
      <Text style={styles.title}>Could not load API data</Text>
      <Text style={styles.message}>{message || 'Check your internet connection and try again.'}</Text>
      {onRetry ? <CustomButton title="Try again" icon="refresh-outline" onPress={onRetry} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  message: {
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 21,
  },
});
