import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AuditLogEntry {
  id: string;
  action: string;
  userId?: string;
  userEmail?: string;
  userRole?: string;
  details: Record<string, any>;
  ipAddress?: string;
  deviceInfo?: string;
  timestamp: string;
}

const AUDIT_LOG_KEY = '@fams_audit_log';

class AuditLogService {
  private async getLogs(): Promise<AuditLogEntry[]> {
    try {
      const data = await AsyncStorage.getItem(AUDIT_LOG_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private async saveLogs(logs: AuditLogEntry[]): Promise<void> {
    try {
      // Keep only last 30 days of logs
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const filteredLogs = logs.filter(log => new Date(log.timestamp) > thirtyDaysAgo);
      await AsyncStorage.setItem(AUDIT_LOG_KEY, JSON.stringify(filteredLogs.slice(0, 10000)));
    } catch (error) {
      console.error('Failed to save audit log:', error);
    }
  }

  async log(entry: Omit<AuditLogEntry, 'id' | 'timestamp'>): Promise<void> {
    const newEntry: AuditLogEntry = {
      ...entry,
      id: `${Date.now()}_${Math.random().toString(36)}`,
      timestamp: new Date().toISOString(),
    };
    
    const logs = await this.getLogs();
    logs.unshift(newEntry);
    await this.saveLogs(logs);
    
    // Also log to console in development
    if (__DEV__) {
      console.log(`[AUDIT] ${entry.action}:`, entry.details);
    }
  }

  async info(action: string, details: Record<string, any>): Promise<void> {
    await this.log({ action, details, severity: 'info' } as any);
  }

  async warn(action: string, details: Record<string, any>): Promise<void> {
    await this.log({ action, details, severity: 'warn' } as any);
  }

  async error(action: string, details: Record<string, any>): Promise<void> {
    await this.log({ action, details, severity: 'error' } as any);
  }

  async getLogsForUser(userId: string): Promise<AuditLogEntry[]> {
    const logs = await this.getLogs();
    return logs.filter(log => log.userId === userId);
  }

  async getLogsByAction(action: string): Promise<AuditLogEntry[]> {
    const logs = await this.getLogs();
    return logs.filter(log => log.action === action);
  }

  async clearLogs(): Promise<void> {
    await AsyncStorage.removeItem(AUDIT_LOG_KEY);
  }
}

export const auditLog = new AuditLogService();