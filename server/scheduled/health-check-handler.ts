import { Request, Response } from "express";
import { performHealthCheck } from "../health-check";
import { notifyOwner } from "../_core/notification";
import { sdk } from "../_core/sdk";

/**
 * Scheduled health check handler.
 * Called by Heartbeat cron system at `/api/scheduled/health-check`
 * Authenticates via Heartbeat SDK and sends owner notification if issues detected.
 */
export async function healthCheckScheduledHandler(
  req: Request,
  res: Response
) {
  try {
    // Authenticate as cron task
    const user = await sdk.authenticateRequest(req);
    
    // Verify this is a cron request
    if (!user.isCron || !user.taskUid) {
      return res.status(403).json({
        error: "cron-only",
        message: "This endpoint is only accessible to scheduled cron tasks",
      });
    }

    // Perform health check
    const report = await performHealthCheck();

    // Notify owner if there are issues
    let notificationSent = false;
    if (report.status !== "healthy") {
      notificationSent = await notifyOwner({
        title: `⚠️ Travel Shimla Health Check: ${report.status.toUpperCase()}`,
        content: `
Health Check Report - ${report.timestamp}

Status: ${report.status}
Summary: ${report.summary}

Details:
- Database: ${report.checks.database.status} (${report.checks.database.responseTime}ms)
- Users: ${report.checks.users.count} total, ${report.checks.users.activeToday} active today
- Attractions: ${report.checks.attractions.count}
- Notifications: ${report.checks.notifications.pending} total, ${report.checks.notifications.unread} unread
        `.trim(),
      });
    }

    // Return success response
    res.json({
      ok: true,
      report,
      notificationSent,
      timestamp: new Date().toISOString(),
      taskUid: user.taskUid,
    });
  } catch (error) {
    console.error("[HealthCheckScheduled] Error:", error);
    
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    const errorStack = error instanceof Error ? error.stack : "";

    res.status(500).json({
      ok: false,
      error: errorMessage,
      stack: errorStack,
      context: {
        url: req.url,
        timestamp: new Date().toISOString(),
      },
    });
  }
}
