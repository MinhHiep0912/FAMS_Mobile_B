import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { Card } from '../../components/common/Card';
import { usePermission } from '../../auth/permissions/permissionGuard';
import { Permission } from '../../auth/permissions/Permission';
import { getWorkSites } from '../../services/storage';
import { WorkSite } from '../../types/attendance.types';

export const SitesScreen = () => {
  const [sites, setSites] = useState<WorkSite[]>([]);
  const canCreateSite = usePermission(Permission.CREATE_SITE);
  const canManageGeofence = usePermission(Permission.MANAGE_GEOFENCE);

  React.useEffect(() => {
    loadSites();
  }, []);

  const loadSites = async () => {
    const workSites = await getWorkSites();
    setSites(workSites);
  };

  const handleCreateSite = () => {
    Alert.alert('Thông báo', 'Tính năng tạo công trình đang phát triển');
  };

  const handleEditSite = (site: WorkSite) => {
    Alert.alert('Thông báo', `Chỉnh sửa công trình: ${site.name}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Quản lý công trình</Text>
        {canCreateSite && (
          <TouchableOpacity style={styles.createButton} onPress={handleCreateSite}>
            <Text style={styles.createButtonText}>+ Tạo mới</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {sites.map((site) => (
          <Card key={site.id} style={styles.siteCard}>
            <View style={styles.siteHeader}>
              <Text style={styles.siteName}>{site.name}</Text>
              <TouchableOpacity onPress={() => handleEditSite(site)}>
                <Text style={styles.editIcon}>✏️</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.siteAddress}>{site.address}</Text>
            <View style={styles.siteDetails}>
              <Text style={styles.siteDetail}>📍 {site.latitude}, {site.longitude}</Text>
              <Text style={styles.siteDetail}>📏 Bán kính: {site.radius}m</Text>
              <Text style={styles.siteDetail}>⏰ {site.startTime} - {site.endTime}</Text>
            </View>
            {canManageGeofence && (
              <TouchableOpacity style={styles.geofenceButton}>
                <Text style={styles.geofenceButtonText}>🗺️ Vẽ Geofence</Text>
              </TouchableOpacity>
            )}
          </Card>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.base, backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontSize: typography.size.lg, fontWeight: '600', color: colors.textPrimary },
  createButton: { backgroundColor: colors.primary, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: borderRadius.md },
  createButtonText: { color: colors.white, fontWeight: '500' },
  content: { padding: spacing.base, gap: spacing.base },
  siteCard: { marginBottom: spacing.base },
  siteHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  siteName: { fontSize: typography.size.md, fontWeight: '600', color: colors.textPrimary, flex: 1 },
  editIcon: { fontSize: typography.size.lg, padding: spacing.xs },
  siteAddress: { fontSize: typography.size.sm, color: colors.textSecondary, marginBottom: spacing.sm },
  siteDetails: { marginTop: spacing.sm, gap: spacing.xs },
  siteDetail: { fontSize: typography.size.xs, color: colors.textSecondary },
  geofenceButton: { marginTop: spacing.md, paddingVertical: spacing.sm, alignItems: 'center', borderWidth: 1, borderColor: colors.primary, borderRadius: borderRadius.md },
  geofenceButtonText: { color: colors.primary, fontWeight: '500' },
});