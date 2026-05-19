import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import { HelpScreen, ContactsScreen } from '../screens/DrawerInfoScreens';
import { SCREENS } from '../constants/screens';
import { COLORS } from '../constants/theme';
import { useAppTheme } from '../context/ThemeContext';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  const { colors } = useAppTheme();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: COLORS.primary,
        drawerInactiveTintColor: colors.text,
        drawerStyle: { backgroundColor: colors.bg },
        drawerLabelStyle: { fontWeight: '800' },
      }}
    >
      <Drawer.Screen name={SCREENS.MAIN_TABS} component={TabNavigator} options={{ title: 'Home' }} />
      <Drawer.Screen name={SCREENS.HELP} component={HelpScreen} options={{ title: 'Help' }} />
      <Drawer.Screen name={SCREENS.CONTACTS} component={ContactsScreen} options={{ title: 'Contacts' }} />
    </Drawer.Navigator>
  );
}
