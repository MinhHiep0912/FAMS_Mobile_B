import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen, CheckInScreen, HistoryScreen, ProfileScreen } from '../screens';
import { TeamScreen } from '../screens/supervisor/TeamScreen';
import { SiteDashboardScreen } from '../screens/supervisor/SiteDashboardScreen';
import { colors } from '../styles/colors';

const Tab = createBottomTabNavigator();

export const SupervisorNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 8 },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Trang chủ' }} />
      <Tab.Screen name="SiteDashboard" component={SiteDashboardScreen} options={{ title: 'Công trình' }} />
      <Tab.Screen name="Team" component={TeamScreen} options={{ title: 'Đội nhóm' }} />
      <Tab.Screen name="CheckIn" component={CheckInScreen} options={{ title: 'Chấm công' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Cá nhân' }} />
    </Tab.Navigator>
  );
};