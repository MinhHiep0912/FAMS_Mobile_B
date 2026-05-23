import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Button} from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';
import { getWorkSites, getCheckIns, addCheckIn } from '../../services/storage';
import { WorkSite, CheckInRecord } from '../../types/attendance.types';

// Mock GPS location - in real app, use react-native-geolocation
const mockCurrentLocation = {
  latitude: 10.794,
  longitude: 106.722,
};

export const CheckInScreen = ({ navigation }: any) => {
  const [sites, setSites] = useState<WorkSite[]>([]);
  const [selectedSite, setSelectedSite] = useState<WorkSite | null>(null);
  const [loading, setLoading] = useState(false);
  const [showFaceModal, setShowFaceModal] = useState(false);
  const [currentType, setCurrentType] = useState<'check_in' | 'check_out'>('check_in');
  const [isCurrentlyCheckedIn, setIsCurrentlyCheckedIn] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const workSites = await getWorkSites();
    setSites(workSites);
    setSelectedSite(workSites[0]);

    // Check current status
    const checkIns = await getCheckIns();
    const today = new Date().toISOString().split('T')[0];
    const todaysCheckIns = checkIns.filter(
      ci => ci.timestamp.split('T')[0] === today && ci.type === 'check_in'
    );
    const todaysCheckOuts = checkIns.filter(
      ci => ci.timestamp.split('T')[0] === today && ci.type === 'check_out'
    );
    setIsCurrentlyCheckedIn(todaysCheckIns.length > todaysCheckOuts.length);
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const checkLocation = () => {
    if (!selectedSite) return false;
    const distance = calculateDistance(
      mockCurrentLocation.latitude,
      mockCurrentLocation.longitude,
      selectedSite.latitude,
      selectedSite.longitude
    );
    return distance <= selectedSite.radius;
  };

  const handleCheckInCheckOut = (type: 'check_in' | 'check_out') => {
    if ((type === 'check_in' && isCurrentlyCheckedIn) ||
        (type === 'check_out' && !isCurrentlyCheckedIn)) {
      Alert.alert(
        'Thông báo',
        type === 'check_in' ? 'Bạn đã check-in hôm nay rồi' : 'Bạn chưa check-in hôm nay',
      );
      return;
    }

    setCurrentType(type);
    setShowFaceModal(true);
  };

  const handleConfirm = async () => {
    setShowFaceModal(false);
    setLoading(true);

    // Simulate processing
    setTimeout(async () => {
      const isLocationValid = checkLocation();

      if (!isLocationValid) {
        Alert.alert(
          'Không hợp lệ',
          `Bạn đang ở ngoài khu vực ${selectedSite?.name}. Vui lòng di chuyển vào đúng công trình để check-in.`,
        );
        setLoading(false);
        return;
      }

      // Create check-in record
      const newRecord: CheckInRecord = {
        id: `${currentType}_${Date.now()}`,
        userId: 'EMP001',
        type: currentType,
        timestamp: new Date().toISOString(),
        latitude: mockCurrentLocation.latitude,
        longitude: mockCurrentLocation.longitude,
        locationName: selectedSite?.name,
        isWithinGeofence: true,
        status: 'valid',
      };

      await addCheckIn(newRecord);
      Alert.alert('Thành công', `${currentType === 'check_in' ? 'Check-in' : 'Check-out'} thành công!`);
      
      if (currentType === 'check_in') {
        setIsCurrentlyCheckedIn(true);
      } else {
        setIsCurrentlyCheckedIn(false);
      }
      
      setLoading(false);
      navigation.goBack();
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Status Card */}
        <Card style={styles.statusCard}>
          <Text style={styles.statusLabel}>Trạng thái hôm nay</Text>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, isCurrentlyCheckedIn && styles.statusDotActive]} />
            <Text style={styles.statusText}>
              {isCurrentlyCheckedIn ? 'Đã check-in' : 'Chưa check-in'}
            </Text>
          </View>
        </Card>

        {/* Site Selection */}
        <Card>
          <Text style={styles.sectionTitle}>Chọn công trình</Text>
          {sites.map((site) => (
            <TouchableOpacity
              key={site.id}
              style={[
                styles.siteOption,
                selectedSite?.id === site.id && styles.siteOptionSelected,
              ]}
              onPress={() => setSelectedSite(site)}
            >
              <Text
                style={[
                  styles.siteOptionName,
                  selectedSite?.id === site.id && styles.siteOptionNameSelected,
                ]}
              >
                {site.name}
              </Text>
              <Text style={styles.siteOptionAddress}>{site.address}</Text>
            </TouchableOpacity>
          ))}
        </Card>

        {/* Location Info */}
        <Card>
          <Text style={styles.sectionTitle}>Vị trí hiện tại</Text>
          <View style={styles.locationInfo}>
            <Text style={styles.locationCoords}>
              {mockCurrentLocation.latitude}, {mockCurrentLocation.longitude}
            </Text>
            {selectedSite && (
              <View style={styles.distanceContainer}>
                <Text style={styles.distanceLabel}>Khoảng cách đến công trình:</Text>
                <Text
                  style={[
                    styles.distanceValue,
                    checkLocation() ? styles.distanceValid : styles.distanceInvalid,
                  ]}
                >
                  {Math.round(calculateDistance(
                    mockCurrentLocation.latitude,
                    mockCurrentLocation.longitude,
                    selectedSite.latitude,
                    selectedSite.longitude
                  ))} mét
                </Text>
              </View>
            )}
          </View>
        </Card>

        {/* Action Buttons */}
        <View style={styles.buttonsRow}>
          <Button
            title="CHECK-IN"
            variant="primary"
            onPress={() => handleCheckInCheckOut('check_in')}
            disabled={loading || isCurrentlyCheckedIn}
            style={styles.actionButton}
          />
          <Button
            title="CHECK-OUT"
            variant="secondary"
            onPress={() => handleCheckInCheckOut('check_out')}
            disabled={loading || !isCurrentlyCheckedIn}
            style={styles.actionButton}
          />
        </View>
      </View>

      {/* Face Recognition Modal (Mock) */}
      <Modal
        visible={showFaceModal}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Xác thực khuôn mặt</Text>
            <View style={styles.facePlaceholder}>
              <Text style={styles.faceEmoji}>😀</Text>
              <Text style={styles.faceText}>Hướng camera về phía mặt</Text>
            </View>
            <View style={styles.modalButtons}>
              <Button
                title="Hủy"
                variant="outline"
                onPress={() => setShowFaceModal(false)}
                style={styles.modalButton}
              />
              <Button
                title="Xác nhận"
                variant="primary"
                onPress={handleConfirm}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Đang xử lý...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.base,
  },
  statusCard: {
    marginBottom: spacing.base,
    backgroundColor: colors.infoLight,
  },
  statusLabel: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.error,
    marginRight: spacing.sm,
  },
  statusDotActive: {
    backgroundColor: colors.success,
  },
  statusText: {
    fontSize: typography.size.base,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: typography.size.md,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  siteOption: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    backgroundColor: colors.background,
  },
  siteOptionSelected: {
    backgroundColor: colors.primaryLight + '15',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  siteOptionName: {
    fontSize: typography.size.md,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  siteOptionNameSelected: {
    color: colors.primary,
  },
  siteOptionAddress: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  locationInfo: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  locationCoords: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  distanceContainer: {
    marginTop: spacing.md,
  },
  distanceLabel: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
  distanceValue: {
    fontSize: typography.size.lg,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  distanceValid: {
    color: colors.success,
  },
  distanceInvalid: {
    color: colors.error,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: spacing.base,
    marginTop: spacing.lg,
  },
  actionButton: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: typography.size.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  facePlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: colors.background,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  faceEmoji: {
    fontSize: 64,
  },
  faceText: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  modalButton: {
    flex: 1,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: typography.size.md,
    color: colors.textSecondary,
  },
});