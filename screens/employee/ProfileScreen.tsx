import React, { useState, useEffect, useContext} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { Card } from '../../components/common/Card';
import { Button } from "../../components/common/Button"
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { getUserInfo, updateUserProfile, clearAuthToken } from '../../services/storage';
import { User } from '../../types/user.types';
import { AuthContext } from '../../auth/context/AuthContext';

export const ProfileScreen = ({ navigation }: any) => {
  const [user, setUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: '',
    phoneNumber: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const userData = await getUserInfo();
    setUser(userData);
    setEditForm({
      fullName: userData?.fullName || '',
      phoneNumber: userData?.phoneNumber || '',
    });
  };

  const { logout } = useContext(AuthContext);

  const handleSave = async () => {
    setLoading(true);
    await updateUserProfile({
      fullName: editForm.fullName,
      phoneNumber: editForm.phoneNumber,
    });
    await loadUser();
    setIsEditing(false);
    setLoading(false);
    Alert.alert('Thành công', 'Thông tin đã được cập nhật');
  };

  const handleLogout = async () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Đăng xuất',
          style: 'destructive',
          onPress: async () => {
            await clearAuthToken();
            await logout();
          },
        },
      ],
    );
  };

  const InfoRow = ({ label, value }: { label: string; value?: string }) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || 'Chưa cập nhật'}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Avatar Section */}
      <View style={styles.avatarSection}>
        <View style={styles.avatarLarge}>
          <Text style={styles.avatarLargeText}>
            {user?.fullName?.charAt(0) || 'NV'}
          </Text>
        </View>
        <Text style={styles.employeeCode}>Mã NV: {user?.employeeCode}</Text>
      </View>

      {/* Personal Info Card */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Thông tin cá nhân</Text>
          {!isEditing && (
            <TouchableOpacity onPress={() => setIsEditing(true)}>
              <Text style={styles.editText}>Sửa</Text>
            </TouchableOpacity>
          )}
        </View>

        {isEditing ? (
          <View>
            <View style={styles.editField}>
              <Text style={styles.editLabel}>Họ và tên</Text>
              <TextInput
                style={styles.editInput}
                value={editForm.fullName}
                onChangeText={(text) => setEditForm({ ...editForm, fullName: text })}
                placeholder="Nhập họ tên"
              />
            </View>
            <View style={styles.editField}>
              <Text style={styles.editLabel}>Số điện thoại</Text>
              <TextInput
                style={styles.editInput}
                value={editForm.phoneNumber}
                onChangeText={(text) => setEditForm({ ...editForm, phoneNumber: text })}
                placeholder="Nhập số điện thoại"
                keyboardType="phone-pad"
              />
            </View>
            <View style={styles.editButtons}>
              <Button
                title="Hủy"
                variant="outline"
                onPress={() => {
                  setIsEditing(false);
                  loadUser();
                }}
                style={styles.editButton}
              />
              <Button
                title="Lưu"
                variant="primary"
                onPress={handleSave}
                loading={loading}
                style={styles.editButton}
              />
            </View>
          </View>
        ) : (
          <View>
            <InfoRow label="Họ và tên" value={user?.fullName} />
            <InfoRow label="Email" value={user?.email} />
            <InfoRow label="Số điện thoại" value={user?.phoneNumber} />
            <InfoRow label="Phòng ban" value={user?.department} />
            <InfoRow label="Chức vụ" value={user?.position} />
            <InfoRow label="Ngày vào làm" value={user?.joinDate} />
          </View>
        )}
      </Card>

      {/* Version & Logout */}
      <Card>
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>Phiên bản: 1.0.0 (MVP)</Text>
        </View>
        <Button
          title="Đăng xuất"
          variant="danger"
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </Card>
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
  avatarSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarLargeText: {
    fontSize: typography.size['3xl'],
    fontWeight: '600',
    color: colors.white,
  },
  employeeCode: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.base,
  },
  cardTitle: {
    fontSize: typography.size.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  editText: {
    fontSize: typography.size.sm,
    color: colors.primary,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: typography.size.sm,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  editField: {
    marginBottom: spacing.base,
  },
  editLabel: {
    fontSize: typography.size.sm,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  editInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    fontSize: typography.size.md,
    backgroundColor: colors.white,
  },
  editButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  editButton: {
    flex: 1,
  },
  versionInfo: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  versionText: {
    fontSize: typography.size.sm,
    color: colors.textHint,
  },
  logoutButton: {
    marginTop: spacing.sm,
  },
});