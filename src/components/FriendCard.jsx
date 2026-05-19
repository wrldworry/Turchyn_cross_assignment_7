import React from 'react';
import { Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SPACING } from '../constants/theme';

export default function FriendCard({ name, username, city, company, email, avatarUrl }) {
  const openEmail = () => Linking.openURL(`mailto:${email}`);

  return (
    <View style={styles.card}>
      <Image source={{ uri: avatarUrl }} style={styles.avatar} />
      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.username}>{username}</Text>
        <View style={styles.row}>
          <Ionicons name="location-outline" size={14} color={COLORS.muted} />
          <Text style={styles.meta}>{city}</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="business-outline" size={14} color={COLORS.muted} />
          <Text style={styles.meta} numberOfLines={1}>{company}</Text>
        </View>
      </View>
      <TouchableOpacity onPress={openEmail} style={styles.mailButton} activeOpacity={0.8}>
        <Ionicons name="mail-outline" size={18} color={COLORS.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOW,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primaryLight,
  },
  content: {
    flex: 1,
    gap: 3,
  },
  name: {
    color: COLORS.text,
    fontWeight: '900',
    fontSize: 15,
  },
  username: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  meta: {
    color: COLORS.muted,
    fontSize: 12,
    flex: 1,
  },
  mailButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
