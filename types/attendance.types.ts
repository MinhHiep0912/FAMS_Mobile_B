export interface CheckInRecord {
  id: string;
  userId: string;
  type: 'check_in' | 'check_out';
  timestamp: string;
  latitude: number;
  longitude: number;
  locationName?: string;
  isWithinGeofence: boolean;
  faceImageUrl?: string;
  status: 'valid' | 'invalid' | 'pending';
  notes?: string;
}

export interface AttendanceSummary {
  totalWorkDays: number;
  totalWorkHours: number;
  totalLateMinutes: number;
  totalEarlyMinutes: number;
  violationCount: number;
}

export interface WorkSite {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  radius: number;
  startTime: string;
  endTime: string;
}