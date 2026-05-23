import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { RoleBased } from '../../components/common/RoleBasedComponent';
import { Permission } from '../../auth/permissions/Permission';
import { colors } from '../../styles/colors';
import { spacing } from '../../styles/spacing';

export const DashboardScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Tổng quan doanh nghiệp</Text>
      
      {/* Chỉ Admin mới thấy cấu hình hệ thống */}
      <RoleBased requiredPermissions={[Permission.CONFIGURE_SYSTEM]}>
        <View style={styles.adminCard}>
          <Text style={styles.cardTitle}>⚙️ Cấu hình hệ thống</Text>
          <Text style={styles.cardDesc}>Quản lý cài đặt, template, notification</Text>
        </View>
      </RoleBased>
      
      {/* Chỉ HR mới thấy quản lý nhân viên */}
      <RoleBased requiredPermissions={[Permission.VIEW_ALL_EMPLOYEES]}>
        <View style={styles.statsCard}>
          <Text style={styles.cardTitle}>📊 Thống kê nhân sự</Text>
          {/* Stats content */}
        </View>
      </RoleBased>
      
      {/* Ai cũng thấy dashboard cơ bản */}
      <View style={styles.statsCard}>
        <Text style={styles.cardTitle}>📈 Hiệu suất công trình</Text>
        {/* Basic stats */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.base,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  adminCard: {
    backgroundColor: colors.warningLight,
    padding: spacing.base,
    borderRadius: 12,
    marginBottom: spacing.base,
  },
  statsCard: {
    backgroundColor: colors.white,
    padding: spacing.base,
    borderRadius: 12,
    marginBottom: spacing.base,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  cardDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});