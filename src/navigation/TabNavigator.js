import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSelector } from 'react-redux';
import HomeScreen from '../screens/HomeScreen';
import FriendsScreen from '../screens/FriendsScreen';
import CartScreen from '../screens/CartScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { SCREENS } from '../constants/screens';
import { COLORS } from '../constants/theme';
import { selectCartCount } from '../store/cartSlice';
import { useAppTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const cartCount = useSelector(selectCartCount);
  const { colors } = useAppTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          minHeight: 74,
          paddingBottom: 12,
          paddingTop: 8,
          borderTopColor: colors.border,
          backgroundColor: colors.bg,
        },
        tabBarLabelStyle: {
          fontWeight: '800',
          fontSize: 11,
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            [SCREENS.HOME]: 'home-outline',
            [SCREENS.FRIENDS]: 'people-outline',
            [SCREENS.CART]: 'cart-outline',
            [SCREENS.SETTINGS]: 'settings-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name={SCREENS.HOME} component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name={SCREENS.FRIENDS} component={FriendsScreen} options={{ title: 'Friends' }} />
      <Tab.Screen
        name={SCREENS.CART}
        component={CartScreen}
        options={{
          title: 'Cart',
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: { backgroundColor: COLORS.primary, color: COLORS.white },
        }}
      />
      <Tab.Screen name={SCREENS.SETTINGS} component={SettingsScreen} options={{ title: 'Settings' }} />
    </Tab.Navigator>
  );
}
