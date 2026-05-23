import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { Card } from '../../components/common/Card';
import { usePermission } from '../../auth/permissions/permissionGuard';
import { Permission } from '../../auth/permissions/Permission';

type ReportType = 'attendance' | 'violation' | 'payroll' | 'random_check';

export const ReportsScreen = () => {
  const [selectedReport, setSelectedReport] = useState<ReportType>('attendance');
  const canExport = usePermission(Permission.EXPORT_REPORTS);

  const reports: { type: ReportType; title: string; icon: string; description: string }[] = [
    { type: 'attendance', title: 'Báo cáo chấm công', icon: '📊', description: 'Tổng hợp ngày công, giờ làm, đi muộn/về sớm' },
    { type: 'violation', title: 'Báo cáo vi phạm', icon: '⚠️', description: 'Thống kê vi phạm random check, gian lận GPS' },
    { type: 'random_check', title: 'Random Check', icon: '🎲', description: 'Tỉ lệ tuân thủ, thời gian phản hồi' },
    { type: 'payroll', title: 'Tính lương', icon: '💰', description: 'Tổng hợp công, OT, phụ cấp, khấu trừ' },
  ];

  const handleExport = () => {
    if (!canExport) {
      Alert.alert('Thông báo', 'Bạn không có quyền xuất báo cáo');
      return;
    }
    Alert.alert('Đang phát triển', 'Tính năng xuất báo cáo sẽ sớm có');
  };

  const handleGenerate = () => {
    Alert.alert('Đang phát triển', `Tạo báo cáo ${reports.find(r => r.type === selectedReport)?.title}`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Report Type Selection */}
      <Card>
        <Text style={styles.sectionTitle}>Chọn loại báo cáo</Text>
        <View style={styles.reportTypes}>
          {reports.map((report) => (
            <TouchableOpacity
              key={report.type}
              style={[styles.reportType, selectedReport === report.type && styles.reportTypeSelected]}
              onPress={() => setSelectedReport(report.type)}
            >
              <Text style={styles.reportTypeIcon}>{report.icon}</Text>
              <Text style={[styles.reportTypeTitle, selectedReport === report.type && styles.reportTypeTitleSelected]}>
                {report.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      {/* Report Preview */}
      <Card>
        <Text style={styles.sectionTitle}>Xem trước báo cáo</Text>
        <View style={styles.previewContainer}>
          <Text style={styles.previewTitle}>{reports.find(r => r.type === selectedReport)?.title}</Text>
          <Text style={styles.previewDescription}>{reports.find(r => r.type === selectedReport)?.description}</Text>
          <View style={styles.previewPlaceholder}>
            <Text style={styles.previewPlaceholderText}>📈 Dữ liệu báo cáo sẽ hiển thị tại đây</Text>
            <Text style={styles.previewPlaceholderSub}>Chọn khoảng thời gian và nhấn "Tạo báo cáo"</Text>
          </View>
        </View>
      </Card>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.generateButton} onPress={handleGenerate}>
          <Text style={styles.generateButtonText}>Tạo báo cáo</Text>
        </TouchableOpacity>
        {canExport && (
          <TouchableOpacity style={styles.exportButton} onPress={handleExport}>
            <Text style={styles.exportButtonText}>📥 Xuất Excel</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.base, gap: spacing.base, paddingBottom: spacing['2xl'] },
  sectionTitle: { fontSize: typography.size.md, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.md },
  reportTypes: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  reportType: { flex: 1, alignItems: 'center', padding: spacing.sm, backgroundColor: colors.background, borderRadius: borderRadius.md, minWidth: '45%', marginBottom: spacing.sm },
  reportTypeSelected: { backgroundColor: colors.primaryLight + '20', borderWidth: 1, borderColor: colors.primary },
  reportTypeIcon: { fontSize: 24, marginBottom: spacing.xs },
  reportTypeTitle: { fontSize: typography.size.xs, color: colors.textSecondary },
  reportTypeTitleSelected: { color: colors.primary, fontWeight: '600' },
  previewContainer: { backgroundColor: colors.background, borderRadius: borderRadius.md, padding: spacing.base },
  previewTitle: { fontSize: typography.size.base, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.xs },
  previewDescription: { fontSize: typography.size.sm, color: colors.textSecondary, marginBottom: spacing.md },
  previewPlaceholder: { alignItems: 'center', paddingVertical: spacing.xl, backgroundColor: colors.white, borderRadius: borderRadius.md },
  previewPlaceholderText: { fontSize: typography.size.md, color: colors.textSecondary, marginBottom: spacing.sm },
  previewPlaceholderSub: { fontSize: typography.size.xs, color: colors.textHint },
  actions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm },
  generateButton: { flex: 1, backgroundColor: colors.primary, paddingVertical: spacing.md, borderRadius: borderRadius.md, alignItems: 'center' },
  generateButtonText: { color: colors.white, fontWeight: '600' },
  exportButton: { flex: 1, backgroundColor: colors.white, paddingVertical: spacing.md, borderRadius: borderRadius.md, alignItems: 'center', borderWidth: 1, borderColor: colors.primary },
  exportButtonText: { color: colors.primary, fontWeight: '600' },
});