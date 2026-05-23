import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DashboardScreen, EmployeesScreen, SitesScreen, ReportsScreen, ProfileScreen} from '../screens';

import { colors } from '../styles/colors';

const Tab = createBottomTabNavigator();

export const HRNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 8 },
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Tổng quan' }} />
      <Tab.Screen name="Employees" component={EmployeesScreen} options={{ title: 'Nhân viên' }} />
      <Tab.Screen name="Sites" component={SitesScreen} options={{ title: 'Công trình' }} />
      <Tab.Screen name="Reports" component={ReportsScreen} options={{ title: 'Báo cáo' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Cá nhân' }} />
    </Tab.Navigator>
  );
};