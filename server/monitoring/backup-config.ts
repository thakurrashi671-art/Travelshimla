/**
 * Database Backup Configuration
 * Manages automated backup schedules and backup verification
 */

interface BackupSchedule {
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  time: string; // HH:MM format
  retention: number; // days
  enabled: boolean;
}

interface BackupStatus {
  lastBackupTime: number;
  nextBackupTime: number;
  backupCount: number;
  totalBackupSize: number; // bytes
  lastBackupSuccess: boolean;
  lastBackupError?: string;
}

/**
 * Backup Configuration Manager
 */
export class BackupConfigManager {
  private schedules: Map<string, BackupSchedule> = new Map();
  private backupStatuses: Map<string, BackupStatus> = new Map();

  constructor() {
    this.initializeDefaultSchedules();
  }

  /**
   * Initialize default backup schedules
   */
  private initializeDefaultSchedules(): void {
    // Daily backup at 2 AM
    this.schedules.set('daily', {
      name: 'Daily Backup',
      frequency: 'daily',
      time: '02:00',
      retention: 7, // 7 days
      enabled: true,
    });

    // Weekly backup on Sunday at 3 AM
    this.schedules.set('weekly', {
      name: 'Weekly Backup',
      frequency: 'weekly',
      time: '03:00',
      retention: 30, // 30 days
      enabled: true,
    });

    // Monthly backup on 1st of month at 4 AM
    this.schedules.set('monthly', {
      name: 'Monthly Backup',
      frequency: 'monthly',
      time: '04:00',
      retention: 365, // 1 year
      enabled: true,
    });

    // Initialize backup statuses
    this.schedules.forEach((schedule, key) => {
      this.backupStatuses.set(key, {
        lastBackupTime: 0,
        nextBackupTime: this.calculateNextBackupTime(schedule),
        backupCount: 0,
        totalBackupSize: 0,
        lastBackupSuccess: false,
      });
    });
  }

  /**
   * Calculate next backup time based on schedule
   */
  private calculateNextBackupTime(schedule: BackupSchedule): number {
    const now = new Date();
    const [hours, minutes] = schedule.time.split(':').map(Number);

    let nextBackup = new Date(now);
    nextBackup.setHours(hours, minutes, 0, 0);

    // If the time has already passed today, schedule for tomorrow
    if (nextBackup <= now) {
      nextBackup.setDate(nextBackup.getDate() + 1);
    }

    // Adjust for weekly/monthly schedules
    if (schedule.frequency === 'weekly') {
      // Schedule for next Sunday
      const daysUntilSunday = (7 - nextBackup.getDay()) % 7 || 7;
      nextBackup.setDate(nextBackup.getDate() + daysUntilSunday);
    } else if (schedule.frequency === 'monthly') {
      // Schedule for 1st of next month
      nextBackup.setMonth(nextBackup.getMonth() + 1);
      nextBackup.setDate(1);
    }

    return nextBackup.getTime();
  }

  /**
   * Get all backup schedules
   */
  getSchedules(): BackupSchedule[] {
    return Array.from(this.schedules.values());
  }

  /**
   * Get specific backup schedule
   */
  getSchedule(name: string): BackupSchedule | undefined {
    return this.schedules.get(name);
  }

  /**
   * Update backup schedule
   */
  updateSchedule(name: string, schedule: Partial<BackupSchedule>): void {
    const existing = this.schedules.get(name);
    if (existing) {
      const updated = { ...existing, ...schedule };
      this.schedules.set(name, updated);

      // Recalculate next backup time
      const status = this.backupStatuses.get(name);
      if (status) {
        status.nextBackupTime = this.calculateNextBackupTime(updated);
      }

      console.log(`[Backup] Schedule updated: ${name}`);
    }
  }

  /**
   * Record backup completion
   */
  recordBackupCompletion(
    scheduleName: string,
    success: boolean,
    backupSize: number,
    error?: string
  ): void {
    const status = this.backupStatuses.get(scheduleName);
    const schedule = this.schedules.get(scheduleName);

    if (status && schedule) {
      status.lastBackupTime = Date.now();
      status.lastBackupSuccess = success;
      status.lastBackupError = error;
      status.backupCount += success ? 1 : 0;
      status.totalBackupSize += backupSize;
      status.nextBackupTime = this.calculateNextBackupTime(schedule);

      console.log(
        `[Backup] Backup completed for ${scheduleName}: ${success ? 'SUCCESS' : 'FAILED'}`
      );
    }
  }

  /**
   * Get backup status
   */
  getBackupStatus(scheduleName: string): BackupStatus | undefined {
    return this.backupStatuses.get(scheduleName);
  }

  /**
   * Get all backup statuses
   */
  getAllBackupStatuses(): { [key: string]: BackupStatus } {
    const statuses: { [key: string]: BackupStatus } = {};
    this.backupStatuses.forEach((status, key) => {
      statuses[key] = status;
    });
    return statuses;
  }

  /**
   * Check if backup is overdue
   */
  isBackupOverdue(scheduleName: string): boolean {
    const status = this.backupStatuses.get(scheduleName);
    const schedule = this.schedules.get(scheduleName);

    if (!status || !schedule || !schedule.enabled) {
      return false;
    }

    // Consider backup overdue if last backup was more than 2x the scheduled frequency
    const now = Date.now();
    const frequencyMs =
      schedule.frequency === 'daily'
        ? 24 * 60 * 60 * 1000
        : schedule.frequency === 'weekly'
          ? 7 * 24 * 60 * 60 * 1000
          : 30 * 24 * 60 * 60 * 1000;

    return now - status.lastBackupTime > frequencyMs * 2;
  }

  /**
   * Get backup summary
   */
  getBackupSummary(): {
    totalBackups: number;
    successfulBackups: number;
    failedBackups: number;
    totalBackupSize: number;
    overdueBackups: number;
  } {
    let totalBackups = 0;
    let successfulBackups = 0;
    let failedBackups = 0;
    let totalBackupSize = 0;
    let overdueBackups = 0;

    this.backupStatuses.forEach((status, key) => {
      totalBackups += status.backupCount;
      successfulBackups += status.lastBackupSuccess ? 1 : 0;
      failedBackups += !status.lastBackupSuccess && status.backupCount > 0 ? 1 : 0;
      totalBackupSize += status.totalBackupSize;

      if (this.isBackupOverdue(key)) {
        overdueBackups += 1;
      }
    });

    return {
      totalBackups,
      successfulBackups,
      failedBackups,
      totalBackupSize,
      overdueBackups,
    };
  }
}

// Export singleton instance
export const backupConfigManager = new BackupConfigManager();
