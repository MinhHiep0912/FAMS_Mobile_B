import { User } from '../types/user.types';
import { CheckInRecord, WorkSite, AttendanceSummary } from '../types/attendance.types';
// Mock current user
export const mockUser: User = {
  id: 'EMP001',
  employeeCode: 'NV001234',
  fullName: 'Nguyễn Văn An',
  email: 'nguyenvanan@fams.com',
  phoneNumber: '0912345678',
  avatar: undefined,
  department: 'Kỹ thuật công trình',
  position: 'Kỹ thuật viên',
  joinDate: '2020-03-15',
  role: 'employee',
};

// Mock work sites
export const mockWorkSites: WorkSite[] = [
  {
    id: 'SITE001',
    name: 'Dự án Empire City - Quận 2',
    address: 'Số 88 Đường Võ Nguyên Giáp, Quận 2, TP.HCM',
    latitude: 10.794,
    longitude: 106.722,
    radius: 100,
    startTime: '07:30',
    endTime: '16:30',
  },
  {
    id: 'SITE002',
    name: 'Trung tâm thương mại VivoCity',
    address: '1058 Nguyễn Văn Linh, Quận 7, TP.HCM',
    latitude: 10.727,
    longitude: 106.71,
    radius: 150,
    startTime: '08:00',
    endTime: '17:00',
  },
];

// Mock check-in history
export const mockCheckIns: CheckInRecord[] = [
  {
    id: 'CI001',
    userId: 'EMP001',
    type: 'check_in',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    latitude: 10.794,
    longitude: 106.722,
    locationName: 'Dự án Empire City - Quận 2',
    isWithinGeofence: true,
    status: 'valid',
  },
  {
    id: 'CI002',
    userId: 'EMP001',
    type: 'check_out',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    latitude: 10.794,
    longitude: 106.722,
    locationName: 'Dự án Empire City - Quận 2',
    isWithinGeofence: true,
    status: 'valid',
  },
  {
    id: 'CI003',
    userId: 'EMP001',
    type: 'check_in',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    latitude: 10.727,
    longitude: 106.71,
    locationName: 'Trung tâm thương mại VivoCity',
    isWithinGeofence: true,
    status: 'valid',
  },
];

// Mock attendance summary
export const mockAttendanceSummary: AttendanceSummary = {
  totalWorkDays: 22,
  totalWorkHours: 176,
  totalLateMinutes: 45,
  totalEarlyMinutes: 10,
  violationCount: 1,
};

// Helper function to generate more mock check-ins
export function generateMockHistory(days: number = 7): CheckInRecord[] {
  const history: CheckInRecord[] = [];
  const now = new Date();

  for (let i = 0; i < days; i++) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    history.push({
      id: `CI_HIST_${i}_IN`,
      userId: 'EMP001',
      type: 'check_in',
      timestamp: `${dateStr}T07:45:00Z`,
      latitude: 10.794,
      longitude: 106.722,
      locationName: 'Dự án Empire City',
      isWithinGeofence: true,
      status: 'valid',
    });

    history.push({
      id: `CI_HIST_${i}_OUT`,
      userId: 'EMP001',
      type: 'check_out',
      timestamp: `${dateStr}T16:30:00Z`,
      latitude: 10.794,
      longitude: 106.722,
      locationName: 'Dự án Empire City',
      isWithinGeofence: true,
      status: 'valid',
    });
  }

  return history;
}
