import React from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import ScreenContainer from '../components/ScreenContainer';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

function InfoScreen({ title, text, navigation, children }) {
  return (
    <ScreenContainer scroll maxLandscape={560}>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
        {children}
        <CustomButton title="Open drawer menu" icon="menu-outline" fullWidth onPress={() => navigation.openDrawer()} />
      </View>
    </ScreenContainer>
  );
}

export function HelpScreen(props) {
  return (
    <InfoScreen
      {...props}
      title="Help"
      text="This page explains the working navigation and API logic used in the homework project."
    >
      <View style={styles.list}>
        <Text style={styles.item}>• Home loads API events with fetch().</Text>
        <Text style={styles.item}>• Pull to refresh reloads remote data.</Text>
        <Text style={styles.item}>• Event cards open Details with route.params.</Text>
        <Text style={styles.item}>• Friends tab loads API users.</Text>
      </View>
    </InfoScreen>
  );
}

export function ContactsScreen(props) {
  return (
    <InfoScreen
      {...props}
      title="Contacts"
      text="The buttons below are interactive and demonstrate simple working page logic."
    >
      <CustomButton title="Email support" icon="mail-outline" fullWidth onPress={() => Linking.openURL('mailto:support@example.com')} />
      <CustomButton title="Call support" icon="call-outline" variant="secondary" fullWidth onPress={() => Linking.openURL('tel:+380000000000')} />
    </InfoScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  title: {
    textAlign: 'center',
    fontWeight: '900',
    fontSize: 22,
    color: COLORS.text,
  },
  text: {
    color: COLORS.muted,
    lineHeight: 22,
    textAlign: 'center',
  },
  list: {
    backgroundColor: COLORS.input,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  item: {
    color: COLORS.text,
    lineHeight: 20,
  },
});
