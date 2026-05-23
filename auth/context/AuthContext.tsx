// src/auth/context/AuthContext.tsx
import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { User, UserRole } from '../../types/user.types';
import { getAuthToken, getUserInfo, clearAuthToken, saveAuthToken, saveUserInfo } from '../../services/storage';
import { auditLog } from '../../services/auditLog';
import { Permission } from '../permissions/Permission';
import { ROLE_PERMISSIONS } from '../permissions/roles';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  hasPermission: (permission: Permission) => boolean;
  hasRole: (roles: UserRole[]) => boolean;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  login: async () => ({ success: false }),
  logout: async () => {},
  hasPermission: () => false,
  hasRole: () => false,
});

// Mock users
const MOCK_USERS: Record<string, User> = {
  'nguyenvanan@fams.com': {
    id: 'EMP001',
    employeeCode: 'NV001234',
    fullName: 'Nguyễn Văn An',
    email: 'nguyenvanan@fams.com',
    phoneNumber: '0912345678',
    department: 'Kỹ thuật công trình',
    position: 'Kỹ thuật viên',
    joinDate: '2020-03-15',
    role: 'employee',
    currentSiteId: 'SITE001',
    avatar: undefined,
  },
  'truongphong@fams.com': {
    id: 'SUP001',
    employeeCode: 'NV001235',
    fullName: 'Trương Minh Hoàng',
    email: 'truongphong@fams.com',
    phoneNumber: '0912345679',
    department: 'Quản lý dự án',
    position: 'Giám sát công trình',
    joinDate: '2018-06-20',
    role: 'supervisor',
    assignedSites: ['SITE001', 'SITE002'],
    teamMemberIds: ['EMP001', 'EMP002', 'EMP003'],
    avatar: undefined,
  },
  'hr@fams.com': {
    id: 'HR001',
    employeeCode: 'HR001234',
    fullName: 'Phạm Thị Hồng',
    email: 'hr@fams.com',
    phoneNumber: '0912345680',
    department: 'Nhân sự',
    position: 'Trưởng phòng Nhân sự',
    joinDate: '2015-01-10',
    role: 'hr_manager',
    avatar: undefined,
  },
  'admin@fams.com': {
    id: 'ADMIN001',
    employeeCode: 'ADMIN001',
    fullName: 'Quản trị viên',
    email: 'admin@fams.com',
    phoneNumber: '0912345681',
    department: 'Quản trị',
    position: 'Quản trị viên hệ thống',
    joinDate: '2010-01-01',
    role: 'company_admin',
    avatar: undefined,
  },
};

const MOCK_PASSWORDS: Record<string, string> = {
  'nguyenvanan@fams.com': '123456',
  'truongphong@fams.com': '123456',
  'hr@fams.com': '123456',
  'admin@fams.com': '123456',
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    loadStoredUser();
  }, []);

  const loadStoredUser = async () => {
    try {
      console.log('[Auth] Loading stored user...');
      const token = await getAuthToken();
      const storedUser = await getUserInfo();
      
      if (token && storedUser) {
        console.log('[Auth] Found stored user:', storedUser.email);
        setUser(storedUser);
        setIsAuthenticated(true);
        await auditLog.info('USER_AUTO_LOGIN', { userId: storedUser.id, email: storedUser.email });
      } else {
        console.log('[Auth] No stored user found');
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error('[Auth] Failed to load stored user:', error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
      console.log('[Auth] Loading complete, isAuthenticated:', !!user);
    }
  };

  const login = async (email: string, password: string) => {
    console.log('[Auth] Login attempt:', email);
    
    try {
      // Validate input
      if (!email || !password) {
        console.log('[Auth] Missing email or password');
        return { success: false, message: 'Vui lòng nhập đầy đủ email và mật khẩu' };
      }
      
      // Check mock user
      const mockUser = MOCK_USERS[email];
      const mockPassword = MOCK_PASSWORDS[email];
      
      if (!mockUser || mockPassword !== password) {
        console.log('[Auth] Invalid credentials for:', email);
        await auditLog.warn('LOGIN_FAILED', { email, reason: 'Invalid credentials' });
        return { success: false, message: 'Email hoặc mật khẩu không đúng' };
      }
      
      // Generate mock token
      const token = `mock_jwt_${Date.now()}_${Math.random().toString(36)}`;
      
      console.log('[Auth] Login successful, saving data...');
      await saveAuthToken(token);
      await saveUserInfo(mockUser);
      
      // IMPORTANT: Set state in the correct order
      setUser(mockUser);
      setIsAuthenticated(true);
      
      console.log('[Auth] State updated, user:', mockUser.email, 'isAuthenticated:', true);
      
      await auditLog.info('LOGIN_SUCCESS', { userId: mockUser.id, email: mockUser.email, role: mockUser.role });
      
      return { success: true };
    } catch (error) {
      console.error('[Auth] Login error:', error);
      return { success: false, message: 'Đã xảy ra lỗi, vui lòng thử lại sau' };
    }
  };

  const logout = async () => {
    console.log('[Auth] Logging out...');
    if (user) {
      await auditLog.info('LOGOUT', { userId: user.id, email: user.email });
    }
    
    await clearAuthToken();
    setUser(null);
    setIsAuthenticated(false);
    console.log('[Auth] Logout complete');
  };

  const hasPermission = useCallback((permission: Permission) => {
    if (!user) return false;
    const userPermissions = ROLE_PERMISSIONS[user.role] || [];
    return userPermissions.includes(permission);
  }, [user]);

  const hasRole = useCallback((roles: UserRole[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  }, [user]);

  const value = useMemo(() => ({
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    hasPermission,
    hasRole,
  }), [user, isLoading, isAuthenticated, hasPermission, hasRole]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};