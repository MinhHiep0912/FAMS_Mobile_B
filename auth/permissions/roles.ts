// src/auth/permissions/roles.ts
import { Permission } from './Permission';

export type UserRole = 'employee' | 'supervisor' | 'hr_manager' | 'company_admin' | 'super_admin';

// Định nghĩa permissions riêng cho từng role (KHÔNG spread ROLE_PERMISSIONS)
const EMPLOYEE_PERMISSIONS: Permission[] = [
  Permission.CHECK_IN,
  Permission.CHECK_OUT,
  Permission.VIEW_OWN_CHECKIN_HISTORY,
  Permission.VIEW_OWN_ATTENDANCE_SUMMARY,
  Permission.VIEW_OWN_PROFILE,
  Permission.EDIT_OWN_PROFILE,
  Permission.CHANGE_OWN_PASSWORD,
  Permission.RESPOND_RANDOM_CHECK,
  Permission.VIEW_OWN_RANDOM_CHECK_HISTORY,
  Permission.CREATE_LEAVE_REQUEST,
  Permission.VIEW_OWN_LEAVE_REQUESTS,
  Permission.CANCEL_OWN_LEAVE_REQUEST,
];

const SUPERVISOR_PERMISSIONS: Permission[] = [
  ...EMPLOYEE_PERMISSIONS,  // ✅ Spread EMPLOYEE_PERMISSIONS, không phải ROLE_PERMISSIONS
  Permission.VIEW_TEAM_MEMBERS,
  Permission.VIEW_TEAM_ATTENDANCE,
  Permission.VIEW_TEAM_CHECKIN_HISTORY,
  Permission.VIEW_ASSIGNED_SITE_DASHBOARD,
  Permission.VIEW_ASSIGNED_SITE_EMPLOYEES,
  Permission.RECEIVE_VIOLATION_ALERTS,
  Permission.RECEIVE_PENDING_CHECK_ALERTS,
  Permission.TRIGGER_MANUAL_RANDOM_CHECK,
];

const HR_MANAGER_PERMISSIONS: Permission[] = [
  ...SUPERVISOR_PERMISSIONS,  // ✅ Spread SUPERVISOR_PERMISSIONS
  Permission.VIEW_ALL_EMPLOYEES,
  Permission.CREATE_EMPLOYEE,
  Permission.EDIT_EMPLOYEE,
  Permission.DEACTIVATE_EMPLOYEE,
  Permission.ACTIVATE_EMPLOYEE,
  Permission.IMPORT_EMPLOYEES,
  Permission.EXPORT_EMPLOYEES,
  Permission.VIEW_EMPLOYEE_FACE_STATUS,
  Permission.REQUEST_FACE_REREGISTRATION,
  Permission.DELETE_EMPLOYEE_FACE_DATA,
  Permission.VIEW_ALL_SITES,
  Permission.CREATE_SITE,
  Permission.EDIT_SITE,
  Permission.MANAGE_GEOFENCE,
  Permission.ASSIGN_EMPLOYEE_TO_SITE,
  Permission.UNASSIGN_EMPLOYEE_FROM_SITE,
  Permission.BATCH_ASSIGN_EMPLOYEES,
  Permission.VIEW_ALL_LEAVE_REQUESTS,
  Permission.APPROVE_LEAVE_REQUEST,
  Permission.REJECT_LEAVE_REQUEST,
  Permission.CREATE_LEAVE_FOR_EMPLOYEE,
  Permission.VIEW_ALL_CHECKIN_RECORDS,
  Permission.OVERRIDE_CHECKIN_STATUS,
  Permission.MANUALLY_ADD_CHECKIN,
  Permission.VIEW_ALL_VIOLATIONS,
  Permission.REVIEW_VIOLATION,
  Permission.DISMISS_VIOLATION,
  Permission.CONFIRM_VIOLATION,
  Permission.CONFIGURE_RANDOM_CHECK,
  Permission.VIEW_RANDOM_CHECK_REPORTS,
  Permission.VIEW_ATTENDANCE_REPORTS,
  Permission.VIEW_VIOLATION_REPORTS,
  Permission.EXPORT_REPORTS,
];

// ✅ Export ROLE_PERMISSIONS sau khi đã định nghĩa xong
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  employee: EMPLOYEE_PERMISSIONS,
  supervisor: SUPERVISOR_PERMISSIONS,
  hr_manager: HR_MANAGER_PERMISSIONS,
  company_admin: [
    ...HR_MANAGER_PERMISSIONS,
    Permission.CONFIGURE_SYSTEM,
    Permission.CONFIGURE_EMAIL_TEMPLATES,
    Permission.CONFIGURE_NOTIFICATION_CHANNELS,
    Permission.MANAGE_ROLES,
    Permission.ASSIGN_ROLES,
    Permission.VIEW_AUDIT_LOGS,
    Permission.MANAGE_TENANT_SETTINGS,
    Permission.VIEW_BILLING,
  ],
  super_admin: [
    ...HR_MANAGER_PERMISSIONS,
    Permission.MANAGE_ALL_TENANTS,
    Permission.SYSTEM_CONFIGURATION,
    Permission.VIEW_SYSTEM_LOGS,
    Permission.VIEW_AUDIT_LOGS,
    Permission.MANAGE_ROLES,
  ],
};

// Helper functions
export const ROLE_HIERARCHY: Record<UserRole, number> = {
  employee: 1,
  supervisor: 2,
  hr_manager: 3,
  company_admin: 4,
  super_admin: 5,
};

export function getRolePriority(role: UserRole): number {
  return ROLE_HIERARCHY[role];
}

export function hasHigherOrEqualPriority(roleA: UserRole, roleB: UserRole): boolean {
  return getRolePriority(roleA) >= getRolePriority(roleB);
}