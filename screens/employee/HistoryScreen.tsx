import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  SectionList,
} from 'react-native';
import { Card } from '../../components/common/Card';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { getCheckIns } from '../../services/storage';
import { CheckInRecord } from '../../types/attendance.types';

interface SectionData {
  title: string;
  data: CheckInRecord[];
}

export const HistoryScreen = () => {
  const [sections, setSections] = useState<SectionData[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'check_in' | 'check_out'>('all');

  const loadHistory = async () => {
    const checkIns = await getCheckIns();
    
    // Group by date
    const grouped: { [key: string]: CheckInRecord[] } = {};
    checkIns.forEach((item) => {
      const date = new Date(item.timestamp).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(item);
    });

    // Filter by type if needed
    const filteredGrouped: { [key: string]: CheckInRecord[] } = {};
    Object.keys(grouped).forEach((date) => {
      let items = grouped[date];
      if (filterType !== 'all') {
        items = items.filter((item) => item.type === filterType);
      }
      if (items.length > 0) {
        filteredGrouped[date] = items;
      }
    });

    // Convert to sections
    const sectionData: SectionData[] = Object.keys(filteredGrouped)
      .sort((a, b) => {
        const dateA = a.split('/').reverse().join('-');
        const dateB = b.split('/').reverse().join('-');
        return dateB.localeCompare(dateA);
      })
      .map((date) => ({
        title: date,
        data: filteredGrouped[date].sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        ),
      }));

    setSections(sectionData);
  };

  useEffect(() => {
    loadHistory();
  }, [filterType]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHistory();
    setRefreshing(false);
  };

  const getStatusIcon = (type: string, status: string) => {
    if (type === 'check_in') {
      return status === 'valid' ? '✅' : '⚠️';
    }
    return status === 'valid' ? '🏁' : '⚠️';
  };

  const getStatusText = (type: string, status: string) => {
    if (status === 'valid') {
      return type === 'check_in' ? 'Vào ca' : 'Kết thúc';
    }
    return 'Không hợp lệ';
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const renderHistoryItem = ({ item }: { item: CheckInRecord }) => (
    <View style={styles.historyItem}>
      <View style={styles.historyIconContainer}>
        <Text style={styles.historyIcon}>{getStatusIcon(item.type, item.status)}</Text>
      </View>
      <View style={styles.historyContent}>
        <View style={styles.historyHeader}>
          <Text style={styles.historyType}>
            {item.type === 'check_in' ? 'Check-in' : 'Check-out'}
          </Text>
          <Text style={[
            styles.historyStatus,
            item.status === 'valid' ? styles.statusValid : styles.statusInvalid
          ]}>
            {getStatusText(item.type, item.status)}
          </Text>
        </View>
        <Text style={styles.historyTime}>{formatTime(item.timestamp)}</Text>
        <Text style={styles.historyLocation}>{item.locationName || 'Chưa xác định'}</Text>
        {item.isWithinGeofence && (
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>✓ Trong khu vực</Text>
          </View>
        )}
      </View>
    </View>
  );

  const renderSectionHeader = ({ section }: { section: SectionData }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </View>
  );

  const EmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyTitle}>Chưa có dữ liệu</Text>
      <Text style={styles.emptyText}>Hãy check-in để xem lịch sử chấm công</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterTab, filterType === 'all' && styles.filterTabActive]}
          onPress={() => setFilterType('all')}
        >
          <Text style={[styles.filterText, filterType === 'all' && styles.filterTextActive]}>
            Tất cả
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterTab, filterType === 'check_in' && styles.filterTabActive]}
          onPress={() => setFilterType('check_in')}
        >
          <Text style={[styles.filterText, filterType === 'check_in' && styles.filterTextActive]}>
            Check-in
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterTab, filterType === 'check_out' && styles.filterTabActive]}
          onPress={() => setFilterType('check_out')}
        >
          <Text style={[styles.filterText, filterType === 'check_out' && styles.filterTextActive]}>
            Check-out
          </Text>
        </TouchableOpacity>
      </View>

      {/* History List */}
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderHistoryItem}
        renderSectionHeader={renderSectionHeader}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={EmptyList}
        contentContainerStyle={sections.length === 0 ? styles.emptyList : styles.listContent}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterTab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: borderRadius.md,
  },
  filterTabActive: {
    backgroundColor: colors.primaryLight + '20',
  },
  filterText: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  listContent: {
    padding: spacing.base,
  },
  emptyList: {
    flex: 1,
  },
  sectionHeader: {
    backgroundColor: colors.background,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.base,
    marginTop: spacing.sm,
  },
  sectionHeaderText: {
    fontSize: typography.size.sm,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  historyItem: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  historyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  historyIcon: {
    fontSize: 24,
  },
  historyContent: {
    flex: 1,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  historyType: {
    fontSize: typography.size.md,
    fontWeight: '600',
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },
  historyStatus: {
    fontSize: typography.size.xs,
    fontWeight: '500',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  statusValid: {
    backgroundColor: colors.successLight,
    color: colors.success,
  },
  statusInvalid: {
    backgroundColor: colors.errorLight,
    color: colors.error,
  },
  historyTime: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xxs,
  },
  historyLocation: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
  badgeContainer: {
    marginTop: spacing.xs,
  },
  badgeText: {
    fontSize: typography.size.xs,
    color: colors.success,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing['4xl'],
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.base,
  },
  emptyTitle: {
    fontSize: typography.size.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptyText: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
});