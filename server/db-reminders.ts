import { eq, and } from "drizzle-orm";
import { bookingReminders, reminderHistory, reminderPreferences, inAppNotifications } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Create a booking reminder
 */
export async function createBookingReminder(
  bookingId: number,
  userId: number,
  bookingType: "itinerary" | "hotel" | "tour",
  bookingDate: Date,
  bookingTitle: string,
  reminderType: "one_week" | "three_days" | "one_day" | "same_day" | "custom",
  reminderTime?: string,
  daysBeforeBooking?: number
) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(bookingReminders).values({
    bookingId,
    userId,
    bookingType,
    bookingDate: bookingDate.toISOString().split("T")[0] as any,
    bookingTitle,
    reminderType,
    reminderTime,
    daysBeforeBooking,
    isActive: true,
    remindersSent: 0,
  });

  return result;
}

/**
 * Get all active reminders for a user
 */
export async function getUserReminders(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const reminders = await db
    .select()
    .from(bookingReminders)
    .where(and(eq(bookingReminders.userId, userId), eq(bookingReminders.isActive, true)));

  return reminders;
}

/**
 * Get all active reminders that need to be sent
 */
export async function getUpcomingReminders() {
  const db = await getDb();
  if (!db) return [];

  const reminders = await db
    .select()
    .from(bookingReminders)
    .where(eq(bookingReminders.isActive, true));

  return reminders;
}

/**
 * Update a booking reminder
 */
export async function updateBookingReminder(
  reminderId: number,
  updates: {
    reminderType?: string;
    reminderTime?: string;
    isActive?: boolean;
    remindersSent?: number;
    lastReminderSent?: Date;
  }
) {
  const db = await getDb();
  if (!db) return null;

  const updateData: any = {};
  if (updates.reminderType) updateData.reminderType = updates.reminderType;
  if (updates.reminderTime) updateData.reminderTime = updates.reminderTime;
  if (updates.isActive !== undefined) updateData.isActive = updates.isActive;
  if (updates.remindersSent !== undefined) updateData.remindersSent = updates.remindersSent;
  if (updates.lastReminderSent) updateData.lastReminderSent = updates.lastReminderSent;
  updateData.updatedAt = new Date();

  const result = await db
    .update(bookingReminders)
    .set(updateData)
    .where(eq(bookingReminders.id, reminderId));

  return result;
}

/**
 * Delete a booking reminder
 */
export async function deleteBookingReminder(reminderId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.delete(bookingReminders).where(eq(bookingReminders.id, reminderId));

  return result;
}

/**
 * Deactivate a booking reminder
 */
export async function deactivateBookingReminder(reminderId: number) {
  return updateBookingReminder(reminderId, { isActive: false });
}

/**
 * Log a reminder notification
 */
export async function logReminderNotification(
  reminderId: number,
  userId: number,
  bookingId: number,
  bookingType: string,
  reminderType: string,
  notificationMethod: "email" | "sms" | "push" | "in_app",
  subject?: string,
  message?: string,
  status: "sent" | "failed" | "pending" | "bounced" = "pending",
  failureReason?: string
) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(reminderHistory).values({
    reminderId,
    userId,
    bookingId,
    bookingType,
    reminderType,
    notificationMethod,
    subject,
    message,
    status,
    sentAt: status === "sent" ? new Date() : undefined,
    failureReason,
  });

  return result;
}

/**
 * Get reminder history for a user
 */
export async function getUserReminderHistory(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  const history = await db
    .select()
    .from(reminderHistory)
    .where(eq(reminderHistory.userId, userId))
    .limit(limit);

  return history;
}

/**
 * Get or create reminder preferences for a user
 */
export async function getReminderPreferences(userId: number) {
  const db = await getDb();
  if (!db) return null;

  let prefs = await db
    .select()
    .from(reminderPreferences)
    .where(eq(reminderPreferences.userId, userId))
    .limit(1);

  if (prefs.length === 0) {
    // Create default preferences
    await db.insert(reminderPreferences).values({
      userId,
      emailReminders: true,
      smsReminders: false,
      pushReminders: true,
      inAppReminders: true,
      oneWeekBefore: true,
      threeDaysBefore: true,
      oneDayBefore: true,
      sameDayReminder: false,
      quietHoursEnabled: false,
      combineReminders: true,
      includeItinerary: true,
      includeWeatherInfo: true,
      includeTravelTips: true,
    });

    prefs = await db
      .select()
      .from(reminderPreferences)
      .where(eq(reminderPreferences.userId, userId))
      .limit(1);
  }

  return prefs[0] || null;
}

/**
 * Update reminder preferences
 */
export async function updateReminderPreferences(
  userId: number,
  updates: {
    emailReminders?: boolean;
    smsReminders?: boolean;
    pushReminders?: boolean;
    inAppReminders?: boolean;
    oneWeekBefore?: boolean;
    threeDaysBefore?: boolean;
    oneDayBefore?: boolean;
    sameDayReminder?: boolean;
    quietHoursEnabled?: boolean;
    quietHoursStart?: string;
    quietHoursEnd?: string;
    combineReminders?: boolean;
    includeItinerary?: boolean;
    includeWeatherInfo?: boolean;
    includeTravelTips?: boolean;
  }
) {
  const db = await getDb();
  if (!db) return null;

  const updateData: any = {};
  Object.entries(updates).forEach(([key, value]) => {
    if (value !== undefined) {
      updateData[key] = value;
    }
  });
  updateData.updatedAt = new Date();

  const result = await db
    .update(reminderPreferences)
    .set(updateData)
    .where(eq(reminderPreferences.userId, userId));

  return result;
}

/**
 * Create an in-app notification
 */
export async function createInAppNotification(
  userId: number,
  title: string,
  message: string,
  type: "reminder" | "alert" | "info" | "success" | "warning" = "info",
  relatedBookingId?: number,
  relatedBookingType?: string,
  actionUrl?: string,
  expiresAt?: Date
) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(inAppNotifications).values({
    userId,
    title,
    message,
    type,
    relatedBookingId,
    relatedBookingType,
    actionUrl,
    isRead: false,
    expiresAt,
  });

  return result;
}

/**
 * Get unread in-app notifications for a user
 */
export async function getUserNotifications(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  const notifications = await db
    .select()
    .from(inAppNotifications)
    .where(eq(inAppNotifications.userId, userId))
    .limit(limit);

  return notifications;
}

/**
 * Mark notification as read
 */
export async function markNotificationAsRead(notificationId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .update(inAppNotifications)
    .set({
      isRead: true,
      readAt: new Date(),
    })
    .where(eq(inAppNotifications.id, notificationId));

  return result;
}

/**
 * Delete an in-app notification
 */
export async function deleteNotification(notificationId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.delete(inAppNotifications).where(eq(inAppNotifications.id, notificationId));

  return result;
}

/**
 * Get unread notification count for a user
 */
export async function getUnreadNotificationCount(userId: number) {
  const db = await getDb();
  if (!db) return 0;

  const notifications = await db
    .select()
    .from(inAppNotifications)
    .where(and(eq(inAppNotifications.userId, userId), eq(inAppNotifications.isRead, false)));

  return notifications.length;
}
