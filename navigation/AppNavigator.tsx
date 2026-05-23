// src/navigation/AppNavigator.tsx
import React, { useContext, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View, Text } from 'react-native';
import { AuthContext, AuthProvider } from '../auth/context/AuthContext';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { EmployeeNavigator } from './EmployeeNavigator';
import { SupervisorNavigator } from './SupervisorNavigator';
import { HRNavigator } from './HRNavigator';
import { colors } from '../styles/colors';
import { MainTabNavigator } from './MainTabNavigator';

const Stack = createNativeStackNavigator();

// Component riêng để sử dụng AuthContext
const MainNavigator = () => {
  const { user, isLoading, isAuthenticated } = useContext(AuthContext);
  

  console.log('[MainNavigator] Rendering - isLoading:', isLoading, 'isAuthenticated:', isAuthenticated, 'user:', user?.email);
  
  if (isLoading) {
    console.log('[MainNavigator] Showing splash screen');
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ marginTop: 16, color: colors.textSecondary }}>Đang tải...</Text>
      </View>
    );
  }
  
  // Role-based navigation
  const getNavigator = () => {
    console.log('[MainNavigator] Getting navigator for role:', user?.role);
    switch (user?.role) {
      case 'super_admin':
      case 'company_admin':
      case 'hr_manager':
        console.log('[MainNavigator] Using HR Navigator');
        return HRNavigator;
      case 'supervisor':
        console.log('[MainNavigator] Using Supervisor Navigator');
        return SupervisorNavigator;
      case 'employee':
      default:
        console.log('[MainNavigator] Using Employee Navigator');
        return EmployeeNavigator;
    }
  };
  
  // Nếu chưa authenticated, return null để Stack xử lý
  if (!isAuthenticated || !user) {
    console.log('[MainNavigator] Not authenticated, returning null for login screen');
    return null;
  }
  
  const NavigatorComponent = getNavigator();
  console.log('[MainNavigator] Rendering navigator');
  return <NavigatorComponent />;
};

// Root navigator
const RootStack = () => {
  const { isAuthenticated, isLoading } = useContext(AuthContext);
  
  console.log('[RootStack] isAuthenticated:', isAuthenticated, 'isLoading:', isLoading);
  
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <Stack.Screen name="Main" component={MainNavigator} />
      )}
    </Stack.Navigator>
  );
};

export const AppNavigator = () => {
  console.log('[AppNavigator] Rendering AppNavigator');
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </AuthProvider>
  );
};