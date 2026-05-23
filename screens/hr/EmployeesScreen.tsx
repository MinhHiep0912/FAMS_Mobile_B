import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { RoleBased } from '../../components/common/RoleBasedComponent';
import { usePermission } from '../../auth/permissions/permissionGuard';
import { Permission } from '../../auth/permissions/Permission';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';

export const EmployeesScreen = () => {
  const canCreateEmployee = usePermission(Permission.CREATE_EMPLOYEE);
  const canImportEmployees = usePermission(Permission.IMPORT_EMPLOYEES);
  const canExportEmployees = usePermission(Permission.EXPORT_EMPLOYEES);
  
  const handleCreateEmployee = () => {
    Alert.alert('Thông báo', 'Tính năng đang phát triển');
  };
  
  const handleImport = () => {
    Alert.alert('Thông báo', 'Import Excel - đang phát triển');
  };
  
  const handleExport = () => {
    Alert.alert('Thông báo', 'Export Excel - đang phát triển');
  };
  
  return (
    <View style={styles.container}>
      {/* Header with actions */}
      <View style={styles.header}>
        <Text style={styles.title}>Quản lý nhân viên</Text>
        <View style={styles.actions}>
          {canCreateEmployee && (
            <TouchableOpacity style={styles.actionButton} onPress={handleCreateEmployee}>
              <Text style={styles.actionText}>+ Thêm</Text>
            </TouchableOpacity>
          )}
          {canImportEmployees && (
            <TouchableOpacity style={styles.actionButton} onPress={handleImport}>
              <Text style={styles.actionText}>📥 Import</Text>
            </TouchableOpacity>
          )}
          {canExportEmployees && (
            <TouchableOpacity style={styles.actionButton} onPress={handleExport}>
              <Text style={styles.actionText}>📤 Export</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      {/* Employee list - sẽ implement sau */}
      <ScrollView>
        <Text style={styles.placeholder}>Danh sách nhân viên sẽ hiển thị tại đây</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.base,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.primaryLight + '20',
    borderRadius: borderRadius.sm,
  },
  actionText: {
    fontSize: 12,
    color: colors.primary,
  },
  placeholder: {
    textAlign: 'center',
    padding: spacing.xl,
    color: colors.textSecondary,
  },
});