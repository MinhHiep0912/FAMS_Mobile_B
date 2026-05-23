// Atomic permissions - chi tiết đến từng hành động
export enum Permission {
  // ========== EMPLOYEE PERMISSIONS ==========
  // Check-in/out
  CHECK_IN = 'check_in',
  CHECK_OUT = 'check_out',
  VIEW_OWN_CHECKIN_HISTORY = 'view_own_checkin_history',
  VIEW_OWN_ATTENDANCE_SUMMARY = 'view_own_attendance_summary',
  
  // Profile
  VIEW_OWN_PROFILE = 'view_own_profile',
  EDIT_OWN_PROFILE = 'edit_own_profile',
  CHANGE_OWN_PASSWORD = 'change_own_password',
  
  // Random check
  RESPOND_RANDOM_CHECK = 'respond_random_check',
  VIEW_OWN_RANDOM_CHECK_HISTORY = 'view_own_random_check_history',
  
  // Leave request
  CREATE_LEAVE_REQUEST = 'create_leave_request',
  VIEW_OWN_LEAVE_REQUESTS = 'view_own_leave_requests',
  CANCEL_OWN_LEAVE_REQUEST = 'cancel_own_leave_request',
  
  // ========== SUPERVISOR PERMISSIONS ==========
  // Team management
  VIEW_TEAM_MEMBERS = 'view_team_members',
  VIEW_TEAM_ATTENDANCE = 'view_team_attendance',
  VIEW_TEAM_CHECKIN_HISTORY = 'view_team_checkin_history',
  
  // Site management (assigned sites only)
  VIEW_ASSIGNED_SITE_DASHBOARD = 'view_assigned_site_dashboard',
  VIEW_ASSIGNED_SITE_EMPLOYEES = 'view_assigned_site_employees',
  
  // Alerts
  RECEIVE_VIOLATION_ALERTS = 'receive_violation_alerts',
  RECEIVE_PENDING_CHECK_ALERTS = 'receive_pending_check_alerts',
  
  // Manual actions
  TRIGGER_MANUAL_RANDOM_CHECK = 'trigger_manual_random_check',
  
  // ========== HR PERMISSIONS ==========
  // Employee management
  VIEW_ALL_EMPLOYEES = 'view_all_employees',
  CREATE_EMPLOYEE = 'create_employee',
  EDIT_EMPLOYEE = 'edit_employee',
  DEACTIVATE_EMPLOYEE = 'deactivate_employee',
  ACTIVATE_EMPLOYEE = 'activate_employee',
  IMPORT_EMPLOYEES = 'import_employees',
  EXPORT_EMPLOYEES = 'export_employees',
  
  // Face ID management
  VIEW_EMPLOYEE_FACE_STATUS = 'view_employee_face_status',
  REQUEST_FACE_REREGISTRATION = 'request_face_reregistration',
  DELETE_EMPLOYEE_FACE_DATA = 'delete_employee_face_data',
  
  // Site management
  VIEW_ALL_SITES = 'view_all_sites',
  CREATE_SITE = 'create_site',
  EDIT_SITE = 'edit_site',
  DELETE_SITE = 'delete_site',
  MANAGE_GEOFENCE = 'manage_geofence',
  ASSIGN_EMPLOYEE_TO_SITE = 'assign_employee_to_site',
  UNASSIGN_EMPLOYEE_FROM_SITE = 'unassign_employee_from_site',
  BATCH_ASSIGN_EMPLOYEES = 'batch_assign_employees',
  
  // Leave management
  VIEW_ALL_LEAVE_REQUESTS = 'view_all_leave_requests',
  APPROVE_LEAVE_REQUEST = 'approve_leave_request',
  REJECT_LEAVE_REQUEST = 'reject_leave_request',
  CREATE_LEAVE_FOR_EMPLOYEE = 'create_leave_for_employee',
  
  // Check-in management
  VIEW_ALL_CHECKIN_RECORDS = 'view_all_checkin_records',
  OVERRIDE_CHECKIN_STATUS = 'override_checkin_status',
  MANUALLY_ADD_CHECKIN = 'manually_add_checkin',
  
  // Violation management
  VIEW_ALL_VIOLATIONS = 'view_all_violations',
  REVIEW_VIOLATION = 'review_violation',
  DISMISS_VIOLATION = 'dismiss_violation',
  CONFIRM_VIOLATION = 'confirm_violation',
  
  // Random check configuration
  CONFIGURE_RANDOM_CHECK = 'configure_random_check',
  VIEW_RANDOM_CHECK_REPORTS = 'view_random_check_reports',
  
  // Reports
  VIEW_ATTENDANCE_REPORTS = 'view_attendance_reports',
  VIEW_VIOLATION_REPORTS = 'view_violation_reports',
  VIEW_PAYROLL_REPORTS = 'view_payroll_reports',
  EXPORT_REPORTS = 'export_reports',
  SCHEDULE_REPORTS = 'schedule_reports',
  
  // ========== ADMIN PERMISSIONS ==========
  // System configuration
  CONFIGURE_SYSTEM = 'configure_system',
  CONFIGURE_EMAIL_TEMPLATES = 'configure_email_templates',
  CONFIGURE_NOTIFICATION_CHANNELS = 'configure_notification_channels',
  
  // Role management
  MANAGE_ROLES = 'manage_roles',
  ASSIGN_ROLES = 'assign_roles',
  VIEW_AUDIT_LOGS = 'view_audit_logs',
  
  // Tenant management
  MANAGE_TENANT_SETTINGS = 'manage_tenant_settings',
  VIEW_BILLING = 'view_billing',
  
  // ========== SUPER ADMIN PERMISSIONS ==========
  MANAGE_ALL_TENANTS = 'manage_all_tenants',
  SYSTEM_CONFIGURATION = 'system_configuration',
  VIEW_SYSTEM_LOGS = 'view_system_logs',
}