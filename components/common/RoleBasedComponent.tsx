// src/components/common/RoleBasedComponent.tsx
import React from 'react';
import { View, ViewProps } from 'react-native';
import { usePermission, useRole } from '../../auth/permissions/permissionGuard';
import { Permission } from '../../auth/permissions/Permission';
import { UserRole } from '../../auth/permissions/roles';

interface RoleBasedProps extends ViewProps {
  children: React.ReactNode;
  // Role-based conditions
  allowedRoles?: UserRole[];
  // Permission-based conditions
  requiredPermissions?: Permission[];
  // OR condition (any of the above)
  requireAny?: boolean;
  // Fallback component when not allowed
  fallback?: React.ReactNode;
}

/**
 * Component chỉ hiển thị nếu user có role hoặc permission phù hợp
 */
export const RoleBased: React.FC<RoleBasedProps> = ({
  children,
  allowedRoles = [],
  requiredPermissions = [],
  requireAny = false,
  fallback = null,
  ...viewProps
}) => {
  const hasRequiredRole = useRole(allowedRoles);
  
  // ✅ Sửa: Kiểm tra từng permission riêng lẻ
  const hasRequiredPermissions = requiredPermissions.length > 0 
    ? requiredPermissions.every(permission => usePermission(permission))
    : true;

  let isAllowed = false;

  if (requireAny) {
    isAllowed = (allowedRoles.length > 0 && hasRequiredRole) ||
                (requiredPermissions.length > 0 && hasRequiredPermissions);
  } else {
    isAllowed = (allowedRoles.length === 0 || hasRequiredRole) &&
                (requiredPermissions.length === 0 || hasRequiredPermissions);
  }

  if (!isAllowed) {
    return fallback as React.ReactElement;
  }

  return <View {...viewProps}>{children}</View>;
};

// Helper hooks for conditional rendering
export function useRoleBasedAccess(
  allowedRoles?: UserRole[],
  requiredPermissions?: Permission[],
  requireAny: boolean = false
): boolean {
  const hasRequiredRole = useRole(allowedRoles || []);
  
  // ✅ Sửa: Kiểm tra từng permission
  const hasRequiredPermissions = requiredPermissions && requiredPermissions.length > 0
    ? requiredPermissions.every(permission => usePermission(permission))
    : true;

  if (requireAny) {
    return (allowedRoles?.length ? hasRequiredRole : false) ||
           (requiredPermissions?.length ? hasRequiredPermissions : false);
  }

  return (allowedRoles?.length ? hasRequiredRole : true) &&
         (requiredPermissions?.length ? hasRequiredPermissions : true);
}