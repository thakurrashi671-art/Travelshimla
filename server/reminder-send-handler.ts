import { Request, Response } from "express";
import { getDb } from "./db";
import { bookingReminders, reminderHistory } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import { sdk } from "./_core/sdk";

/**
 * Handler for sending scheduled reminders
 * Called by Heartbeat cron at `/api/scheduled/sendReminder`
 */
export async function sendReminderHandler(req: Request, res: Response) {
  try {
    // Authenticate as cron
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) {
      return res.status(403).json({ error: "cron-only" });
    }

    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: "Database not available" });
    }

    // Find the reminder by task UID
    const reminders = await db
      .select()
      .from(bookingReminders)
      .where(eq(bookingReminders.scheduleCronTaskUid, user.taskUid))
      .limit(1);

    if (!reminders[0]) {
      // Orphan task - return 200 so cron stops retrying
      return res.json({ ok: true, skipped: "orphan" });
    }

    const reminder = reminders[0];

    // Check if reminder is active
    if (!reminder.isActive) {
      return res.json({ ok: true, skipped: "inactive" });
    }

    // Send reminder via configured notification methods (default to email)
    const notificationMethods = ["email"]; // TODO: Get from reminder preferences
    const sendResults: Record<string, boolean> = {};

    for (const method of notificationMethods) {
      try {
        switch (method) {
          case "email":
            sendResults.email = await sendEmailReminder(reminder);
            break;
          case "sms":
            sendResults.sms = await sendSmsReminder(reminder);
            break;
          case "push":
            sendResults.push = await sendPushReminder(reminder);
            break;
          case "in_app":
            sendResults.in_app = await sendInAppReminder(reminder);
            break;
        }
      } catch (error) {
        console.error(`Error sending ${method} reminder:`, error);
        sendResults[method] = false;
      }
    }

    // Log reminder history
    const allSuccessful = Object.values(sendResults).every((v) => v);
    await db.insert(reminderHistory).values({
      reminderId: reminder.id,
      userId: reminder.userId,
      bookingId: reminder.bookingId,
      bookingType: reminder.bookingType,
      reminderType: reminder.reminderType,
      notificationMethod: notificationMethods[0] as any,
      subject: `Reminder: ${reminder.bookingTitle}`,
      status: allSuccessful ? "sent" : "failed",
      sentAt: new Date(),
      createdAt: new Date(),
    });

    // Update reminder sent count
    await db
      .update(bookingReminders)
      .set({
        remindersSent: (reminder.remindersSent || 0) + 1,
        lastReminderSent: new Date(),
      })
      .where(eq(bookingReminders.id, reminder.id));

    res.json({
      ok: true,
      reminderId: reminder.id,
      results: sendResults,
    });
  } catch (error) {
    console.error("Error in sendReminderHandler:", error);
    res.status(500).json({
      error: String(error),
      stack: error instanceof Error ? error.stack : undefined,
      context: {
        url: req.url,
        taskUid: (await sdk.authenticateRequest(req)).taskUid,
      },
      timestamp: new Date().toISOString(),
    });
  }
}

/**
 * Send email reminder
 */
async function sendEmailReminder(reminder: any): Promise<boolean> {
  try {
    // TODO: Implement email sending via Gmail or SendGrid
    console.log(`Sending email reminder for booking: ${reminder.bookingTitle}`);
    return true;
  } catch (error) {
    console.error("Error sending email reminder:", error);
    return false;
  }
}

/**
 * Send SMS reminder
 */
async function sendSmsReminder(reminder: any): Promise<boolean> {
  try {
    // TODO: Implement SMS sending via Twilio or similar
    console.log(`Sending SMS reminder for booking: ${reminder.bookingTitle}`);
    return true;
  } catch (error) {
    console.error("Error sending SMS reminder:", error);
    return false;
  }
}

/**
 * Send push notification reminder
 */
async function sendPushReminder(reminder: any): Promise<boolean> {
  try {
    // TODO: Implement push notification via Firebase Cloud Messaging
    console.log(`Sending push reminder for booking: ${reminder.bookingTitle}`);
    return true;
  } catch (error) {
    console.error("Error sending push reminder:", error);
    return false;
  }
}

/**
 * Send in-app notification reminder
 */
async function sendInAppReminder(reminder: any): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) return false;

    // Create in-app notification
    const { inAppNotifications } = await import("../drizzle/schema");
    await db.insert(inAppNotifications).values({
      userId: reminder.userId,
      title: `Reminder: ${reminder.bookingTitle}`,
      message: `Your booking is coming up on ${reminder.bookingDate}`,
      type: "reminder",
      isRead: false,
      createdAt: new Date(),
    });

    return true;
  } catch (error) {
    console.error("Error sending in-app reminder:", error);
    return false;
  }
}
