import { parse as parseCookie } from "cookie";
import { COOKIE_NAME } from "@shared/const";
import { createHeartbeatJob, updateHeartbeatJob, deleteHeartbeatJob } from "./_core/heartbeat";
import { getDb } from "./db";
import { bookingReminders } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

/**
 * Create a reminder scheduler job for a booking
 */
export async function createReminderScheduler(
  reminderId: number,
  bookingDate: Date,
  reminderType: "one_week" | "three_days" | "one_day" | "same_day",
  sessionToken: string
) {
  try {
    // Calculate cron time based on reminder type
    const reminderDate = new Date(bookingDate);
    let daysToSubtract = 0;

    switch (reminderType) {
      case "one_week":
        daysToSubtract = 7;
        break;
      case "three_days":
        daysToSubtract = 3;
        break;
      case "one_day":
        daysToSubtract = 1;
        break;
      case "same_day":
        daysToSubtract = 0;
        break;
    }

    reminderDate.setDate(reminderDate.getDate() - daysToSubtract);
    reminderDate.setHours(9, 0, 0, 0); // 9 AM UTC

    // Format cron expression (6-field: sec min hour dom mon dow)
    const cron = `0 0 9 ${reminderDate.getDate()} ${reminderDate.getMonth() + 1} *`;

    // Create Heartbeat job
    const job = await createHeartbeatJob(
      {
        name: `reminder-${reminderId}`,
        cron,
        path: "/api/scheduled/sendReminder",
        payload: { reminderId },
        description: `Reminder for booking ${reminderId}`,
      },
      sessionToken
    );

    // Save task UID to database
    const db = await getDb();
    if (db) {
      await db
        .update(bookingReminders)
        .set({ scheduleCronTaskUid: job.taskUid })
        .where(eq(bookingReminders.id, reminderId));
    }

    return job;
  } catch (error) {
    console.error("Error creating reminder scheduler:", error);
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Failed to create reminder scheduler",
    });
  }
}

/**
 * Update reminder scheduler job
 */
export async function updateReminderScheduler(
  reminderId: number,
  enable: boolean,
  sessionToken: string
) {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Get the reminder to find its task UID
    const reminder = await db
      .select()
      .from(bookingReminders)
      .where(eq(bookingReminders.id, reminderId))
      .limit(1);

    if (!reminder[0] || !reminder[0].scheduleCronTaskUid) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Reminder scheduler not found",
      });
    }

    // Update Heartbeat job
    await updateHeartbeatJob(
      reminder[0].scheduleCronTaskUid,
      { enable },
      sessionToken
    );

    return { success: true };
  } catch (error) {
    console.error("Error updating reminder scheduler:", error);
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Failed to update reminder scheduler",
    });
  }
}

/**
 * Delete reminder scheduler job
 */
export async function deleteReminderScheduler(
  reminderId: number,
  sessionToken: string
) {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Get the reminder to find its task UID
    const reminder = await db
      .select()
      .from(bookingReminders)
      .where(eq(bookingReminders.id, reminderId))
      .limit(1);

    if (!reminder[0] || !reminder[0].scheduleCronTaskUid) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Reminder scheduler not found",
      });
    }

    // Delete Heartbeat job
    await deleteHeartbeatJob(reminder[0].scheduleCronTaskUid, sessionToken);

    // Clear task UID from database
    await db
      .update(bookingReminders)
      .set({ scheduleCronTaskUid: null })
      .where(eq(bookingReminders.id, reminderId));

    return { success: true };
  } catch (error) {
    console.error("Error deleting reminder scheduler:", error);
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Failed to delete reminder scheduler",
    });
  }
}

/**
 * Get session token from request cookies
 */
export function getSessionToken(cookieHeader: string | undefined): string {
  const cookies = parseCookie(cookieHeader ?? "");
  return cookies[COOKIE_NAME] ?? "";
}
