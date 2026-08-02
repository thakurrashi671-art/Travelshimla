/**
 * Unified notification delivery service
 * Handles email, SMS, push, and in-app notifications
 */

import { sendEmailReminder } from "./email-reminder-templates";
import { sendSmsReminder, sendSmsReminderViaSNS } from "./sms-reminder-templates";
import { sendPushReminderViaFCM, sendPushReminderViaOneSignal, sendPushReminderViaExpo } from "./push-reminder-templates";
import { getDb } from "./db";
import { inAppNotifications } from "../drizzle/schema";

export type NotificationChannel = "email" | "sms" | "push" | "in_app";

export interface NotificationPayload {
  userId: number;
  userEmail?: string;
  phoneNumber?: string;
  fcmToken?: string;
  bookingTitle: string;
  bookingDate: string;
  bookingCode: string;
  reminderType: string;
  channels: NotificationChannel[];
}

export interface DeliveryResult {
  channel: NotificationChannel;
  success: boolean;
  error?: string;
  timestamp: Date;
}

/**
 * Send notification via all configured channels
 */
export async function sendNotificationViaChannels(payload: NotificationPayload): Promise<DeliveryResult[]> {
  const results: DeliveryResult[] = [];

  for (const channel of payload.channels) {
    try {
      let success = false;

      switch (channel) {
        case "email":
          if (payload.userEmail) {
            success = await sendEmailReminder({
              userEmail: payload.userEmail,
              userName: `User ${payload.userId}`,
              bookingTitle: payload.bookingTitle,
              bookingDate: payload.bookingDate,
              bookingCode: payload.bookingCode,
              reminderType: payload.reminderType,
              daysUntilBooking: calculateDaysUntil(payload.bookingDate),
            });
          }
          break;

        case "sms":
          if (payload.phoneNumber) {
            // Try Twilio first, fallback to SNS
            success = await sendSmsReminder({
              phoneNumber: payload.phoneNumber,
              bookingTitle: payload.bookingTitle,
              bookingDate: payload.bookingDate,
              bookingCode: payload.bookingCode,
              reminderType: payload.reminderType,
            }).catch(async () => {
              return await sendSmsReminderViaSNS({
                phoneNumber: payload.phoneNumber!,
                bookingTitle: payload.bookingTitle,
                bookingDate: payload.bookingDate,
                bookingCode: payload.bookingCode,
                reminderType: payload.reminderType,
              });
            });
          }
          break;

        case "push":
          if (payload.fcmToken) {
            // Try FCM first, then OneSignal, then Expo
            success = await sendPushReminderViaFCM({
              userId: payload.userId,
              bookingTitle: payload.bookingTitle,
              bookingDate: payload.bookingDate,
              bookingCode: payload.bookingCode,
              reminderType: payload.reminderType,
              fcmToken: payload.fcmToken,
            }).catch(async () => {
              return await sendPushReminderViaOneSignal({
                userId: payload.userId,
                bookingTitle: payload.bookingTitle,
                bookingDate: payload.bookingDate,
                bookingCode: payload.bookingCode,
                reminderType: payload.reminderType,
              }).catch(async () => {
                return await sendPushReminderViaExpo({
                  userId: payload.userId,
                  bookingTitle: payload.bookingTitle,
                  bookingDate: payload.bookingDate,
                  bookingCode: payload.bookingCode,
                  reminderType: payload.reminderType,
                  fcmToken: payload.fcmToken,
                });
              });
            });
          }
          break;

        case "in_app":
          success = await sendInAppNotification(payload);
          break;
      }

      results.push({
        channel,
        success,
        timestamp: new Date(),
      });
    } catch (error) {
      results.push({
        channel,
        success: false,
        error: error instanceof Error ? error.message : String(error),
        timestamp: new Date(),
      });
    }
  }

  return results;
}

/**
 * Send in-app notification
 */
async function sendInAppNotification(payload: NotificationPayload): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) return false;

    const reminderMessages: Record<string, string> = {
      one_week: "Your booking is coming up in one week!",
      three_days: "Your booking is just 3 days away!",
      one_day: "Your booking is tomorrow!",
      same_day: "Your booking is today!",
    };

    const message = reminderMessages[payload.reminderType] || "Your booking is coming up!";

    await db.insert(inAppNotifications).values({
      userId: payload.userId,
      title: `Reminder: ${payload.bookingTitle}`,
      message: `${message} Booking code: ${payload.bookingCode}`,
      type: "reminder",
      isRead: false,
      createdAt: new Date(),
    });

    return true;
  } catch (error) {
    console.error("Error sending in-app notification:", error);
    return false;
  }
}

/**
 * Calculate days until booking date
 */
function calculateDaysUntil(dateString: string): number {
  const bookingDate = new Date(dateString);
  const today = new Date();
  const timeDiff = bookingDate.getTime() - today.getTime();
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

/**
 * Retry failed notifications
 */
export async function retryFailedNotifications(
  failedResults: DeliveryResult[],
  payload: NotificationPayload,
  maxRetries: number = 3
): Promise<DeliveryResult[]> {
  const failedChannels = failedResults
    .filter((r) => !r.success)
    .map((r) => r.channel);

  if (failedChannels.length === 0) {
    return [];
  }

  let retryCount = 0;
  let retryResults: DeliveryResult[] = [];

  while (retryCount < maxRetries && failedChannels.length > 0) {
    console.log(`Retrying failed notifications (attempt ${retryCount + 1}/${maxRetries})`);

    retryResults = await sendNotificationViaChannels({
      ...payload,
      channels: failedChannels as NotificationChannel[],
    });

    // Remove successful channels from retry list
    const successfulChannels = retryResults
      .filter((r) => r.success)
      .map((r) => r.channel);

    failedChannels.splice(
      0,
      failedChannels.length,
      ...failedChannels.filter((c) => !successfulChannels.includes(c))
    );

    retryCount++;

    // Wait before retrying (exponential backoff)
    if (failedChannels.length > 0 && retryCount < maxRetries) {
      await new Promise((resolve) => setTimeout(resolve, Math.pow(2, retryCount) * 1000));
    }
  }

  return retryResults;
}

/**
 * Get notification preferences for user
 */
export async function getUserNotificationPreferences(userId: number): Promise<NotificationChannel[]> {
  try {
    const db = await getDb();
    if (!db) return ["email"];

    // TODO: Fetch from reminderPreferences table
    // For now, return default channels
    return ["email", "in_app"];
  } catch (error) {
    console.error("Error getting user notification preferences:", error);
    return ["email"];
  }
}
