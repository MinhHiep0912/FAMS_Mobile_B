import { useContext, useMemo } from 'react';
import { Permission } from './Permission';
import { ROLE_PERMISSIONS, UserRole, hasHigherOrEqualPriority } from './roles';
import { AuthContext } from '../context/AuthContext';
import { User } from '../../types/user.types';

// Hook kiểm tra permission
export function usePermission(permission: Permission): boolean {
  const { user } = useContext(AuthContext);
  
  return useMemo(() => {
    if (!user) return false;
    const userPermissions = ROLE_PERMISSIONS[user.role] || [];
    return userPermissions.includes(permission);
  }, [user, permission]);
}

// Hook kiểm tra nhiều permissions (AND)
export function usePermissions(permissions: Permission[]): boolean {
  const { user } = useContext(AuthContext);
  
  return useMemo(() => {
    if (!user) return false;
    const userPermissions = ROLE_PERMISSIONS[user.role] || [];
    return permissions.every(p => userPermissions.includes(p));
  }, [user, permissions]);
}

// Hook kiểm tra nhiều permissions (OR)
export function useAnyPermission(permissions: Permission[]): boolean {
  const { user } = useContext(AuthContext);
  
  return useMemo(() => {
    if (!user) return false;
    const userPermissions = ROLE_PERMISSIONS[user.role] || [];
    return permissions.some(p => userPermissions.includes(p));
  }, [user, permissions]);
}

// Hook kiểm tra role
export function useRole(allowedRoles: UserRole[]): boolean {
  const { user } = useContext(AuthContext);
  
  return useMemo(() => {
    if (!user) return false;
    return allowedRoles.includes(user.role);
  }, [user, allowedRoles]);
}

// Hook lấy role hiện tại
export function useCurrentRole(): UserRole | null {
  const { user } = useContext(AuthContext);
  return user?.role || null;
}

// Data-level security: Kiểm tra user có quyền với site không
export function useSiteAccess(siteId: string): { canView: boolean; canEdit: boolean } {
  const { user } = useContext(AuthContext);
  
  return useMemo(() => {
    if (!user) return { canView: false, canEdit: false };
    
    const role = user.role;
    
    // Admin và HR có thể xem mọi site
    if (role === 'company_admin' || role === 'super_admin' || role === 'hr_manager') {
      return { canView: true, canEdit: true };
    }
    
    // Supervisor chỉ xem được site được phân công
    if (role === 'supervisor') {
      const assignedSites = user.assignedSites || [];
      const isAssigned = assignedSites.includes(siteId);
      return { canView: isAssigned, canEdit: false };
    }
    
    // Employee chỉ xem site đang làm việc
    if (role === 'employee') {
      const currentSite = user.currentSiteId;
      return { canView: currentSite === siteId, canEdit: false };
    }
    
    return { canView: false, canEdit: false };
  }, [user, siteId]);
}

// Data-level security: Kiểm tra user có quyền với employee record không
export function useEmployeeAccess(employeeId: string): { canView: boolean; canEdit: boolean } {
  const { user } = useContext(AuthContext);
  
  return useMemo(() => {
    if (!user) return { canView: false, canEdit: false };
    
    const role = user.role;
    
    // Xem chính mình
    if (user.id === employeeId) {
      return { canView: true, canEdit: true };
    }
    
    // Admin và HR có thể xem mọi employee
    if (role === 'company_admin' || role === 'super_admin' || role === 'hr_manager') {
      return { canView: true, canEdit: true };
    }
    
    // Supervisor chỉ xem được member trong team
    if (role === 'supervisor') {
      const teamMembers = user.teamMemberIds || [];
      return { canView: teamMembers.includes(employeeId), canEdit: false };
    }
    
    return { canView: false, canEdit: false };
  }, [user, employeeId]);
}