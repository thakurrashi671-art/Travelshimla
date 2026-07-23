import { Request, Response } from "express";
import { getDb, getNotifications } from "./db";
import { sql } from "drizzle-orm";
import { users, notifications } from "../drizzle/schema";

export interface HealthCheckReport {
  timestamp: string;
  status: "healthy" | "warning" | "critical";
  checks: {
    database: { status: string; responseTime: number };
    users: { count: number; activeToday: number };
    attractions: { count: number };
    notifications: { pending: number; unread: number };
    uptime: string;
  };
  summary: string;
}

export async function performHealthCheck(): Promise<HealthCheckReport> {
  const startTime = Date.now();
  const report: HealthCheckReport = {
    timestamp: new Date().toISOString(),
    status: "healthy",
    checks: {
      database: { status: "ok", responseTime: 0 },
      users: { count: 0, activeToday: 0 },
      attractions: { count: 5 },
      notifications: { pending: 0, unread: 0 },
      uptime: "online",
    },
    summary: "",
  };

  try {
    // Database connectivity check
    const dbStart = Date.now();
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    const userCount = await db.select({ count: sql`COUNT(*)` }).from(users);
    report.checks.database.responseTime = Date.now() - dbStart;
    report.checks.database.status = "ok";

    // User statistics
    report.checks.users.count = Number(userCount[0]?.count || 0);

    // Active users today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const activeUsers = await db.select({ count: sql`COUNT(*)` }).from(users).where(sql`DATE(lastSignedIn) >= ${today}`);
    report.checks.users.activeToday = Number(activeUsers[0]?.count || 0);

    // Notifications statistics
    const notifStats = await db.select({
      pending: sql`SUM(CASE WHEN read = false THEN 1 ELSE 0 END)`,
      total: sql`COUNT(*)`,
    }).from(notifications);
    report.checks.notifications.unread = Number(notifStats[0]?.pending || 0);
    report.checks.notifications.pending = Number(notifStats[0]?.total || 0);

    // Generate summary
    const issues: string[] = [];
    if (report.checks.database.responseTime > 1000) {
      issues.push("Database response time exceeds 1 second");
      report.status = "warning";
    }

    if (issues.length === 0) {
      report.summary = `All systems operational. ${report.checks.users.count} users, ${report.checks.users.activeToday} active today.`;
    } else {
      report.summary = `Issues detected: ${issues.join("; ")}`;
      if (report.status === "healthy") report.status = "warning";
    }
  } catch (error) {
    report.status = "critical";
    report.checks.database.status = "error";
    report.summary = `❌ Health check failed: ${
      error instanceof Error ? error.message : "Unknown error"
    }`;
  }

  return report;
}

export async function healthCheckHandler(req: Request, res: Response) {
  try {
    const report = await performHealthCheck();

    // Store report in database (optional - for historical tracking)
    // You could add a health_checks table to store these reports

    res.json({
      ok: true,
      report,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: error instanceof Error ? error.message : "Unknown error",
      timestamp: new Date().toISOString(),
    });
  }
}
