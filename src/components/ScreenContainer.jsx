import React from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SPACING } from '../constants/theme';
import { useAppTheme } from '../context/ThemeContext';

export default function ScreenContainer({ children, scroll = false, maxLandscape = 760, maxPortrait = 430, style, contentStyle }) {
  const { width, height } = useWindowDimensions();
  const { colors } = useAppTheme();
  const isLandscape = width > height;
  const horizontalPadding = width < 360 ? SPACING.md : SPACING.lg;
  const contentWidth = Math.min(width - horizontalPadding * 2, isLandscape ? maxLandscape : maxPortrait);

  const content = (
    <View style={[styles.content, scroll && styles.scrollInner, { width: contentWidth }, contentStyle]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.screen }, style]} edges={['top', 'left', 'right']}>
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: SPACING.xl,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  scrollInner: {
    flex: 0,
  },
});
