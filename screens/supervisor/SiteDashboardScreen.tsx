import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { Card } from '../../components/common/Card';
import { usePermission } from '../../auth/permissions/permissionGuard';
import { Permission } from '../../auth/permissions/Permission';

export const SiteDashboardScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const canViewDashboard = usePermission(Permission.VIEW_ASSIGNED_SITE_DASHBOARD);

  // Mock site data
  const siteData = {
    name: 'Dự án Empire City - Quận 2',
    address: 'Số 88 Đường Võ Nguyên Giáp, Quận 2, TP.HCM',
    totalEmployees: 25,
    presentToday: 22,
    absentToday: 3,
    lateToday: 2,
    pendingRandomChecks: 1,
    violationsToday: 0,
    todayCheckins: [
      { time: '07:30', name: 'Nguyễn Văn An', status: 'on_time' },
      { time: '07:45', name: 'Trần Thị Bình', status: 'on_time' },
      { time: '08:10', name: 'Lê Văn Cường', status: 'late' },
    ],
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  if (!canViewDashboard) {
    return (
      <View style={styles.deniedContainer}>
        <Text style={styles.deniedText}>Bạn không có quyền xem dashboard công trình</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Site Info */}
      <Card>
        <Text style={styles.siteName}>{siteData.name}</Text>
        <Text style={styles.siteAddress}>{siteData.address}</Text>
      </Card>

      {/* Stats */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{siteData.totalEmployees}</Text>
          <Text style={styles.statLabel}>Tổng nhân sự</Text>
        </Card>
        <Card style={[styles.statCard, { backgroundColor: colors.successLight }]}>
          <Text style={[styles.statValue, { color: colors.success }]}>{siteData.presentToday}</Text>
          <Text style={styles.statLabel}>Có mặt</Text>
        </Card>
        <Card style={[styles.statCard, { backgroundColor: colors.errorLight }]}>
          <Text style={[styles.statValue, { color: colors.error }]}>{siteData.absentToday}</Text>
          <Text style={styles.statLabel}>Vắng mặt</Text>
        </Card>
        <Card style={[styles.statCard, { backgroundColor: colors.warningLight }]}>
          <Text style={[styles.statValue, { color: colors.warning }]}>{siteData.lateToday}</Text>
          <Text style={styles.statLabel}>Đi muộn</Text>
        </Card>
      </View>

      {/* Alerts */}
      {(siteData.pendingRandomChecks > 0 || siteData.violationsToday > 0) && (
        <Card style={styles.alertCard}>
          <Text style={styles.alertTitle}>⚠️ Cảnh báo</Text>
          {siteData.pendingRandomChecks > 0 && (
            <Text style={styles.alertText}>• {siteData.pendingRandomChecks} random check đang chờ phản hồi</Text>
          )}
          {siteData.violationsToday > 0 && (
            <Text style={styles.alertText}>• {siteData.violationsToday} vi phạm hôm nay</Text>
          )}
        </Card>
      )}

      {/* Recent Check-ins */}
      <Card>
        <Text style={styles.sectionTitle}>Check-in hôm nay</Text>
        {siteData.todayCheckins.map((checkin, index) => (
          <View key={index} style={[styles.checkinItem, index === siteData.todayCheckins.length - 1 && styles.lastItem]}>
            <Text style={styles.checkinTime}>{checkin.time}</Text>
            <Text style={styles.checkinName}>{checkin.name}</Text>
            <Text style={[styles.checkinStatus, checkin.status === 'late' && styles.statusLate]}>
              {checkin.status === 'late' ? 'Đi muộn' : 'Đúng giờ'}
            </Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.base, paddingBottom: spacing['2xl'] },
  deniedContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  deniedText: { fontSize: typography.size.base, color: colors.error, textAlign: 'center' },
  siteName: { fontSize: typography.size.lg, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.xs },
  siteAddress: { fontSize: typography.size.sm, color: colors.textSecondary },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginVertical: spacing.base },
  statCard: { flex: 1, alignItems: 'center', padding: spacing.md, marginHorizontal: spacing.xxs },
  statValue: { fontSize: typography.size['2xl'], fontWeight: '700', color: colors.textPrimary },
  statLabel: { fontSize: typography.size.xs, color: colors.textSecondary, marginTop: spacing.xs },
  alertCard: { backgroundColor: colors.warningLight, marginBottom: spacing.base },
  alertTitle: { fontSize: typography.size.md, fontWeight: '600', color: colors.warning, marginBottom: spacing.sm },
  alertText: { fontSize: typography.size.sm, color: colors.textPrimary, marginBottom: spacing.xs },
  sectionTitle: { fontSize: typography.size.md, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.md },
  checkinItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  lastItem: { borderBottomWidth: 0 },
  checkinTime: { fontSize: typography.size.sm, fontWeight: '500', color: colors.textPrimary, width: 60 },
  checkinName: { flex: 1, fontSize: typography.size.sm, color: colors.textPrimary, marginLeft: spacing.md },
  checkinStatus: { fontSize: typography.size.xs, color: colors.success },
  statusLate: { color: colors.warning },
});