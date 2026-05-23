import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/user.types';
import { WorkSite, CheckInRecord, AttendanceSummary } from '../types/attendance.types';
import { mockUser, mockWorkSites, mockCheckIns, mockAttendanceSummary, generateMockHistory } from './mockData';


const STORAGE_KEYS = {
  AUTH_TOKEN: '@fams_auth_token',
  USER_INFO: '@fams_user_info',
  CHECK_INS: '@fams_check_ins',
  ATTENDANCE_SUMMARY: '@fams_attendance_summary',
  PENDING_CHECK_INS: '@fams_pending_check_ins',
  APP_SETTINGS: '@fams_app_settings',
};

// ============ AUTH ============
export async function saveAuthToken(token: string): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  } catch (error) {
    console.error('Failed to save auth token:', error);
  }
}

export async function getAuthToken(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch (error) {
    console.error('Failed to get auth token:', error);
    return null;
  }
}

export async function clearAuthToken(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch (error) {
    console.error('Failed to clear auth token:', error);
  }
}

// ============ USER INFO ============
export async function saveUserInfo(user: User): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(user));
  } catch (error) {
    console.error('Failed to save user info:', error);
  }
}

export async function getUserInfo(): Promise<User | null> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_INFO);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to get user info:', error);
    return null;
  }
}

export async function updateUserProfile(updates: Partial<User>): Promise<void> {
  try {
    const current = await getUserInfo();
    if (current) {
      const updated = { ...current, ...updates };
      await saveUserInfo(updated);
    }
  } catch (error) {
    console.error('Failed to update user profile:', error);
  }
}

// ============ CHECK-IN HISTORY ============
export async function saveCheckIns(checkIns: CheckInRecord[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.CHECK_INS, JSON.stringify(checkIns));
  } catch (error) {
    console.error('Failed to save check-ins:', error);
  }
}

export async function getCheckIns(): Promise<CheckInRecord[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.CHECK_INS);
    if (data) {
      return JSON.parse(data);
    }
    // Initialize with mock data if empty
    const initialData = generateMockHistory(7);
    await saveCheckIns(initialData);
    return initialData;
  } catch (error) {
    console.error('Failed to get check-ins:', error);
    return [];
  }
}

export async function addCheckIn(checkIn: CheckInRecord): Promise<void> {
  try {
    const existing = await getCheckIns();
    const updated = [checkIn, ...existing];
    await saveCheckIns(updated);
  } catch (error) {
    console.error('Failed to add check-in:', error);
  }
}

export async function clearAllCheckIns(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.CHECK_INS);
  } catch (error) {
    console.error('Failed to clear check-ins:', error);
  }
}

// ============ ATTENDANCE SUMMARY ============
export async function saveAttendanceSummary(summary: AttendanceSummary): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.ATTENDANCE_SUMMARY, JSON.stringify(summary));
  } catch (error) {
    console.error('Failed to save attendance summary:', error);
  }
}

export async function getAttendanceSummary(): Promise<AttendanceSummary> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.ATTENDANCE_SUMMARY);
    if (data) {
      return JSON.parse(data);
    }
    return mockAttendanceSummary;
  } catch (error) {
    console.error('Failed to get attendance summary:', error);
    return mockAttendanceSummary;
  }
}

// ============ WORK SITES ============
export async function getWorkSites(): Promise<WorkSite[]> {
  try {
    // In real app, this would be an API call
    return mockWorkSites;
  } catch (error) {
    console.error('Failed to get work sites:', error);
    return [];
  }
}

// ============ APP SETTINGS ============
export async function saveAppSetting(key: string, value: any): Promise<void> {
  try {
    const settings = await getAppSettings();
    settings[key] = value;
    await AsyncStorage.setItem(STORAGE_KEYS.APP_SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save app setting:', error);
  }
}

export async function getAppSettings(): Promise<Record<string, any>> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.APP_SETTINGS);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Failed to get app settings:', error);
    return {};
  }
}

// ============ CLEAR ALL DATA (for testing) ============
export async function clearAllData(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.AUTH_TOKEN,
      STORAGE_KEYS.USER_INFO,
      STORAGE_KEYS.CHECK_INS,
      STORAGE_KEYS.ATTENDANCE_SUMMARY,
      STORAGE_KEYS.APP_SETTINGS,
    ]);
  } catch (error) {
    console.error('Failed to clear all data:', error);
  }
}