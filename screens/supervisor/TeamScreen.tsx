import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { getCheckIns, getUserInfo } from '../../services/storage';
import { usePermission } from '../../auth/permissions/permissionGuard';
import { Permission } from '../../auth/permissions/Permission';
import { Card } from '../../components/common/Card';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: 'present' | 'absent' | 'late' | 'checked_out';
  checkInTime?: string;
}

export const TeamScreen = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const canViewTeam = usePermission(Permission.VIEW_TEAM_MEMBERS);

  useEffect(() => {
    if (canViewTeam) {
      loadTeamData();
    }
  }, [canViewTeam]);

  const loadTeamData = async () => {
    // Mock team data - in real app, fetch from API
    const mockTeam: TeamMember[] = [
      { id: 'EMP001', name: 'Nguyễn Văn An', role: 'Kỹ thuật viên', status: 'present', checkInTime: '07:45' },
      { id: 'EMP002', name: 'Trần Thị Bình', role: 'Công nhân', status: 'present', checkInTime: '07:50' },
      { id: 'EMP003', name: 'Lê Văn Cường', role: 'Công nhân', status: 'late', checkInTime: '08:15' },
      { id: 'EMP004', name: 'Phạm Thị Dung', role: 'Kỹ thuật viên', status: 'absent' },
      { id: 'EMP005', name: 'Hoàng Văn Em', role: 'Công nhân', status: 'checked_out', checkInTime: '07:30' },
    ];
    setTeamMembers(mockTeam);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTeamData();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return colors.success;
      case 'absent': return colors.error;
      case 'late': return colors.warning;
      case 'checked_out': return colors.textSecondary;
      default: return colors.textSecondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'present': return 'Đang làm việc';
      case 'absent': return 'Vắng mặt';
      case 'late': return 'Đi muộn';
      case 'checked_out': return 'Đã ra về';
      default: return 'Không xác định';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present': return '🟢';
      case 'absent': return '🔴';
      case 'late': return '🟡';
      case 'checked_out': return '⚫';
      default: return '⚪';
    }
  };

  if (!canViewTeam) {
    return (
      <View style={styles.deniedContainer}>
        <Text style={styles.deniedText}>Bạn không có quyền xem thông tin đội nhóm</Text>
      </View>
    );
  }

  const summary = {
    total: teamMembers.length,
    present: teamMembers.filter(m => m.status === 'present').length,
    absent: teamMembers.filter(m => m.status === 'absent').length,
    late: teamMembers.filter(m => m.status === 'late').length,
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Summary Cards */}
      <View style={styles.summaryGrid}>
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{summary.total}</Text>
          <Text style={styles.summaryLabel}>Tổng số</Text>
        </Card>
        <Card style={[styles.summaryCard, { backgroundColor: colors.successLight }]}>
          <Text style={[styles.summaryValue, { color: colors.success }]}>{summary.present}</Text>
          <Text style={styles.summaryLabel}>Đang làm</Text>
        </Card>
        <Card style={[styles.summaryCard, { backgroundColor: colors.errorLight }]}>
          <Text style={[styles.summaryValue, { color: colors.error }]}>{summary.absent}</Text>
          <Text style={styles.summaryLabel}>Vắng mặt</Text>
        </Card>
        <Card style={[styles.summaryCard, { backgroundColor: colors.warningLight }]}>
          <Text style={[styles.summaryValue, { color: colors.warning }]}>{summary.late}</Text>
          <Text style={styles.summaryLabel}>Đi muộn</Text>
        </Card>
      </View>

      {/* Team List */}
      <Card>
        <Text style={styles.sectionTitle}>Danh sách đội nhóm</Text>
        {teamMembers.map((member, index) => (
          <TouchableOpacity
            key={member.id}
            style={[styles.memberItem, index === teamMembers.length - 1 && styles.lastItem]}
            onPress={() => {/* Navigate to member detail */}}
          >
            <View style={styles.memberAvatar}>
              <Text style={styles.memberAvatarText}>{member.name.charAt(0)}</Text>
            </View>
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberRole}>{member.role}</Text>
            </View>
            <View style={styles.memberStatus}>
              <Text style={styles.statusIcon}>{getStatusIcon(member.status)}</Text>
              <Text style={[styles.statusText, { color: getStatusColor(member.status) }]}>
                {getStatusText(member.status)}
              </Text>
              {member.checkInTime && (
                <Text style={styles.checkInTime}>Check-in: {member.checkInTime}</Text>
              )}
            </View>
          </TouchableOpacity>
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
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.base },
  summaryCard: { flex: 1, alignItems: 'center', padding: spacing.md, marginHorizontal: spacing.xxs },
  summaryValue: { fontSize: typography.size['2xl'], fontWeight: '700', color: colors.textPrimary },
  summaryLabel: { fontSize: typography.size.xs, color: colors.textSecondary, marginTop: spacing.xs },
  sectionTitle: { fontSize: typography.size.md, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.md },
  memberItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  lastItem: { borderBottomWidth: 0 },
  memberAvatar: { width: 48, height: 48, borderRadius: borderRadius.full, backgroundColor: colors.primaryLight + '30', alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  memberAvatarText: { fontSize: typography.size.lg, fontWeight: '600', color: colors.primary },
  memberInfo: { flex: 2 },
  memberName: { fontSize: typography.size.md, fontWeight: '500', color: colors.textPrimary },
  memberRole: { fontSize: typography.size.xs, color: colors.textSecondary, marginTop: 2 },
  memberStatus: { flex: 2, alignItems: 'flex-end' },
  statusIcon: { fontSize: 12, marginBottom: 2 },
  statusText: { fontSize: typography.size.xs, fontWeight: '500' },
  checkInTime: { fontSize: typography.size.xs, color: colors.textHint, marginTop: 2 },
});