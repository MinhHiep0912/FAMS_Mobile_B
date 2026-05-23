export interface User {
  id: string;
  employeeCode: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  department: string;
  position: string;
  joinDate: string;
  role: UserRole;
  avatar?: string;
  
  // 👇 Thêm các property đang thiếu
  currentSiteId?: string;        // Site hiện tại của employee
  assignedSites?: string[];      // Các site được phân công (cho supervisor)
  teamMemberIds?: string[];      // Danh sách ID nhân viên trong team (cho supervisor)
}

export type UserRole =
  | 'super_admin'
  | 'company_admin'
  | 'hr_manager'
  | 'supervisor'
  | 'employee';

export interface UserProfileUpdate {
  fullName?: string;
  phoneNumber?: string;
  avatar?: string;
}