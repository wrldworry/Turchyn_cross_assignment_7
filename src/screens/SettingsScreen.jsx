import React, { useState } from 'react';
import { Modal, StyleSheet, Switch, Text, View } from 'react-native';
import Avatar from '../components/Avatar';
import SettingsRow from '../components/SettingsRow';
import CustomButton from '../components/CustomButton';
import ScreenContainer from '../components/ScreenContainer';
import { settings } from '../data/mockData';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { SCREENS } from '../constants/screens';
import { useAppTheme } from '../context/ThemeContext';

const settingDescriptions = {
  'Saved API Events': '3 remote events are saved locally for demo purposes.',
  'Payment Methods': 'Payment screen placeholder: Visa •••• 4242 is selected.',
  'Connected Devices': 'Current device: Expo Go. iOS and Android safe-area support is enabled.',
  Notifications: 'Toggle event notifications for API-loaded events.',
  Appearance: 'Toggle compact mode. The app keeps using the same adaptive layout.',
  Language: 'Current language: English. Interface text can be changed later.',
  'Privacy & Security': 'Demo privacy page: no personal data is sent to the API.',
  Storage: 'Storage actions are available here. Log out is shown as an interactive modal.',
};

export default function SettingsScreen({ navigation }) {
  const [activeSetting, setActiveSetting] = useState(null);
  const [logoutVisible, setLogoutVisible] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const { themeMode, isDark, colors, toggleTheme } = useAppTheme();

  const openSetting = (item) => {
    if (item === 'Storage') {
      setLogoutVisible(true);
      return;
    }
    setActiveSetting(item);
  };

  return (
    <ScreenContainer scroll maxLandscape={600}>
      <View style={[styles.card, { backgroundColor: colors.card }]}> 
        <Text style={[styles.centerTitle, { color: colors.text }]}>Settings</Text>
        <View style={styles.profileBox}>
          <Avatar size={72} />
          <Text style={[styles.profileName, { color: colors.text }]}>Turchyn Student</Text>
          <Text style={[styles.profileNick, { color: colors.muted }]}>@turchyn</Text>
        </View>


        <View style={[styles.toggleRow, { borderColor: colors.border, backgroundColor: colors.input }]}> 
          <View style={styles.toggleTextBox}>
            <Text style={[styles.toggleTitle, { color: colors.text }]}>Dark theme via Context API</Text>
            <Text style={[styles.toggleText, { color: colors.muted }]}>Current global theme: {themeMode}</Text>
          </View>
          <Switch value={isDark} onValueChange={toggleTheme} />
        </View>

        <View style={[styles.toggleRow, { borderColor: colors.border, backgroundColor: colors.input }]}>
          <View style={styles.toggleTextBox}>
            <Text style={[styles.toggleTitle, { color: colors.text }]}>API notifications</Text>
            <Text style={[styles.toggleText, { color: colors.muted }]}>Working setting with local state.</Text>
          </View>
          <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
        </View>

        <View style={[styles.toggleRow, { borderColor: colors.border, backgroundColor: colors.input }]}>
          <View style={styles.toggleTextBox}>
            <Text style={[styles.toggleTitle, { color: colors.text }]}>Compact cards</Text>
            <Text style={[styles.toggleText, { color: colors.muted }]}>{compactMode ? 'Compact mode enabled.' : 'Standard mode enabled.'}</Text>
          </View>
          <Switch value={compactMode} onValueChange={setCompactMode} />
        </View>

        {settings.map((item) => (
          <SettingsRow key={item} label={item} onPress={() => openSetting(item)} />
        ))}
      </View>

      <Modal visible={Boolean(activeSetting)} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card }]}> 
            <Text style={[styles.modalTitle, { color: colors.text }]}>{activeSetting}</Text>
            <Text style={[styles.modalText, { color: colors.muted }]}>{settingDescriptions[activeSetting]}</Text>
            <CustomButton title="Close" icon="checkmark-outline" fullWidth onPress={() => setActiveSetting(null)} />
          </View>
        </View>
      </Modal>

      <Modal visible={logoutVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card }]}> 
            <Text style={[styles.modalTitle, { color: colors.text }]}>Log out</Text>
            <Text style={[styles.modalText, { color: colors.muted }]}>Are you sure you want to log out?</Text>
            <View style={styles.modalButtons}>
              <CustomButton title="Cancel" icon={null} variant="secondary" onPress={() => setLogoutVisible(false)} />
              <CustomButton
                title="Log out"
                icon={null}
                onPress={() => {
                  setLogoutVisible(false);
                  navigation.navigate(SCREENS.LOGIN);
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  centerTitle: {
    textAlign: 'center',
    fontWeight: '900',
    color: COLORS.text,
    fontSize: 22,
  },
  profileBox: {
    alignItems: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.md,
  },
  profileName: {
    fontWeight: '900',
    color: COLORS.text,
    fontSize: 18,
  },
  profileNick: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'center',
  },
  toggleRow: {
    minHeight: 56,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  toggleTextBox: {
    flex: 1,
  },
  toggleTitle: {
    color: COLORS.text,
    fontWeight: '900',
  },
  toggleText: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  modalTitle: {
    textAlign: 'center',
    fontWeight: '900',
    fontSize: 18,
    color: COLORS.text,
  },
  modalText: {
    textAlign: 'center',
    color: COLORS.muted,
    lineHeight: 21,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
});
