import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Card } from '../../components/common/Card';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { getUserInfo, getAttendanceSummary, getCheckIns, getWorkSites } from '../../services/storage';
import { User } from '../../types/user.types';
import { CheckInRecord, WorkSite, AttendanceSummary } from '../../types/attendance.types';

export const HomeScreen = ({ navigation }: any) => {
  const [user, setUser] = useState<User | null>(null);
  const [summary, setSummary] = useState<AttendanceSummary | null>(null);
  const [recentCheckIns, setRecentCheckIns] = useState<CheckInRecord[]>([]);
  const [currentSite, setCurrentSite] = useState<WorkSite | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [isCurrentlyCheckedIn, setIsCurrentlyCheckedIn] = useState(false);

  const loadData = async () => {
    const userData = await getUserInfo();
    const summaryData = await getAttendanceSummary();
    const checkIns = await getCheckIns();
    const sites = await getWorkSites();
    
    setUser(userData);
    setSummary(summaryData);
    setRecentCheckIns(checkIns.slice(0, 3));
    setCurrentSite(sites[0]);
    
    // Check if user is currently checked in (no check-out today)
    const today = new Date().toISOString().split('T')[0];
    const todaysCheckIns = checkIns.filter(
      ci => ci.timestamp.split('T')[0] === today && ci.type === 'check_in'
    );
    const todaysCheckOuts = checkIns.filter(
      ci => ci.timestamp.split('T')[0] === today && ci.type === 'check_out'
    );
    setIsCurrentlyCheckedIn(todaysCheckIns.length > todaysCheckOuts.length);
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Chào buổi sáng';
    if (hour < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
  };

  const formatWorkHours = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h} giờ ${m} phút`;
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header Greeting */}
      <View style={styles.greetingSection}>
        <View>
          <Text style={styles.greeting}>{getGreeting()},</Text>
          <Text style={styles.userName}>{user?.fullName || 'Nhân viên'}</Text>
          <Text style={styles.userCode}>Mã NV: {user?.employeeCode}</Text>
        </View>
        <TouchableOpacity
          style={styles.avatar}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.avatarText}>
            {user?.fullName?.charAt(0) || 'NV'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Current Work Site Card */}
      {currentSite && (
        <Card style={styles.siteCard}>
          <Text style={styles.siteLabel}>Công trình hôm nay</Text>
          <Text style={styles.siteName}>{currentSite.name}</Text>
          <Text style={styles.siteAddress}>{currentSite.address}</Text>
          <View style={styles.timeRow}>
            <Text style={styles.timeLabel}>Giờ làm: </Text>
            <Text style={styles.timeValue}>
              {currentSite.startTime} - {currentSite.endTime}
            </Text>
          </View>
        </Card>
      )}

      {/* Quick Actions */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={[styles.actionButton, styles.checkInButton]}
          onPress={() => navigation.navigate('CheckIn')}
        >
          <Text style={styles.actionIcon}>📷</Text>
          <Text style={styles.actionText}>
            {isCurrentlyCheckedIn ? 'CHECK-OUT' : 'CHECK-IN'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.historyButton]}
          onPress={() => navigation.navigate('History')}
        >
          <Text style={styles.actionIcon}>📋</Text>
          <Text style={styles.actionText}>LỊCH SỬ</Text>
        </TouchableOpacity>
      </View>

      {/* Statistics Summary */}
      <Card>
        <Text style={styles.sectionTitle}>Tổng hợp tháng này</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{summary?.totalWorkDays || 0}</Text>
            <Text style={styles.statLabel}>Ngày công</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {formatWorkHours(summary?.totalWorkHours || 0)}
            </Text>
            <Text style={styles.statLabel}>Tổng giờ</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, styles.warningValue]}>
              {summary?.totalLateMinutes || 0}
            </Text>
            <Text style={styles.statLabel}>Phút trễ</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, styles.dangerValue]}>
              {summary?.violationCount || 0}
            </Text>
            <Text style={styles.statLabel}>Vi phạm</Text>
          </View>
        </View>
      </Card>

      {/* Recent Check-ins */}
      {recentCheckIns.length > 0 && (
        <Card>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Lần chấm công gần đây</Text>
            <TouchableOpacity onPress={() => navigation.navigate('History')}>
              <Text style={styles.viewAllText}>Xem tất cả</Text>
            </TouchableOpacity>
          </View>
          {recentCheckIns.map((item, index) => (
            <View key={item.id} style={[styles.historyItem, index === recentCheckIns.length - 1 && styles.lastItem]}>
              <View style={styles.historyIcon}>
                <Text style={item.type === 'check_in' ? styles.checkInIcon : styles.checkOutIcon}>
                  {item.type === 'check_in' ? '⬇️' : '⬆️'}
                </Text>
              </View>
              <View style={styles.historyInfo}>
                <Text style={styles.historyType}>
                  {item.type === 'check_in' ? 'Check-in' : 'Check-out'}
                </Text>
                <Text style={styles.historyLocation}>{item.locationName}</Text>
              </View>
              <Text style={styles.historyTime}>
                {new Date(item.timestamp).toLocaleTimeString('vi-VN', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
          ))}
        </Card>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.base,
    paddingBottom: spacing['2xl'],
  },
  greetingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
  },
  userName: {
    fontSize: typography.size.xl,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  userCode: {
    fontSize: typography.size.sm,
    color: colors.textHint,
    marginTop: spacing.xs,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: typography.size.xl,
    fontWeight: '600',
    color: colors.white,
  },
  siteCard: {
    marginBottom: spacing.base,
    backgroundColor: colors.primaryLight + '10',
    borderWidth: 1,
    borderColor: colors.primaryLight + '30',
  },
  siteLabel: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  siteName: {
    fontSize: typography.size.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  siteAddress: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  timeRow: {
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  timeLabel: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
  timeValue: {
    fontSize: typography.size.sm,
    fontWeight: '500',
    color: colors.primary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.base,
    marginBottom: spacing.base,
  },
  actionButton: {
    flex: 1,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.base,
    alignItems: 'center',
  },
  checkInButton: {
    backgroundColor: colors.primary,
  },
  historyButton: {
    backgroundColor: colors.secondary,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: spacing.sm,
  },
  actionText: {
    fontSize: typography.size.sm,
    fontWeight: '600',
    color: colors.white,
  },
  sectionTitle: {
    fontSize: typography.size.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.base,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statItem: {
    width: '25%',
    alignItems: 'center',
  },
  statValue: {
    fontSize: typography.size['2xl'],
    fontWeight: '700',
    color: colors.textPrimary,
  },
  warningValue: {
    color: colors.warning,
  },
  dangerValue: {
    color: colors.error,
  },
  statLabel: {
    fontSize: typography.size.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.base,
  },
  viewAllText: {
    fontSize: typography.size.sm,
    color: colors.primary,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  historyIcon: {
    marginRight: spacing.md,
  },
  checkInIcon: {
    fontSize: 24,
  },
  checkOutIcon: {
    fontSize: 24,
  },
  historyInfo: {
    flex: 1,
  },
  historyType: {
    fontSize: typography.size.sm,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  historyLocation: {
    fontSize: typography.size.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  historyTime: {
    fontSize: typography.size.sm,
    fontWeight: '500',
    color: colors.textSecondary,
  },
});