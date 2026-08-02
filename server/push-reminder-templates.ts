/**
 * Push notification reminder templates and delivery service
 */

export interface ReminderPushData {
  userId: number;
  bookingTitle: string;
  bookingDate: string;
  bookingCode: string;
  reminderType: string;
  fcmToken?: string;
}

export interface PushNotificationPayload {
  title: string;
  body: string;
  data: Record<string, string>;
}

/**
 * Generate reminder push notification
 */
export function generateReminderPushNotification(data: ReminderPushData): PushNotificationPayload {
  const titles: Record<string, string> = {
    one_week: "Booking Reminder - 7 Days Away",
    three_days: "Booking Reminder - 3 Days Away",
    one_day: "Booking Reminder - Tomorrow",
    same_day: "Booking Reminder - Today",
  };

  const bodies: Record<string, string> = {
    one_week: `Your ${data.bookingTitle} booking is coming up in 7 days on ${data.bookingDate}`,
    three_days: `Your ${data.bookingTitle} booking is just 3 days away on ${data.bookingDate}`,
    one_day: `Your ${data.bookingTitle} booking is tomorrow (${data.bookingDate})`,
    same_day: `Your ${data.bookingTitle} booking is today (${data.bookingDate})`,
  };

  return {
    title: titles[data.reminderType] || "Booking Reminder",
    body: bodies[data.reminderType] || `Your ${data.bookingTitle} booking on ${data.bookingDate}`,
    data: {
      bookingCode: data.bookingCode,
      bookingDate: data.bookingDate,
      reminderType: data.reminderType,
      action: "VIEW_BOOKING",
    },
  };
}

/**
 * Send push notification via Firebase Cloud Messaging
 */
export async function sendPushReminderViaFCM(data: ReminderPushData): Promise<boolean> {
  try {
    // TODO: Implement Firebase Cloud Messaging
    // const admin = require('firebase-admin');
    // const message = {
    //   notification: {
    //     title: notification.title,
    //     body: notification.body,
    //   },
    //   data: notification.data,
    //   token: data.fcmToken,
    // };
    // await admin.messaging().send(message);
    const notification = generateReminderPushNotification(data);
    console.log(`Sending push notification to user ${data.userId}`);
    console.log(`Title: ${notification.title}`);
    console.log(`Body: ${notification.body}`);
    return true;
  } catch (error) {
    console.error("Error sending push reminder via FCM:", error);
    return false;
  }
}

/**
 * Send push notification via OneSignal
 */
export async function sendPushReminderViaOneSignal(data: ReminderPushData): Promise<boolean> {
  try {
    // TODO: Implement OneSignal push notifications
    // const OneSignal = require('onesignal-node');
    // const client = new OneSignal.Client({
    //   userAuthKey: process.env.ONESIGNAL_AUTH_KEY,
    //   app: { appAuthKey: process.env.ONESIGNAL_APP_KEY, appId: process.env.ONESIGNAL_APP_ID },
    // });
    // await client.createNotification({
    //   include_external_user_ids: [data.userId.toString()],
    //   headings: { en: notification.title },
    //   contents: { en: notification.body },
    //   data: notification.data,
    // });
    const notification = generateReminderPushNotification(data);
    console.log(`Sending push notification via OneSignal to user ${data.userId}`);
    console.log(`Title: ${notification.title}`);
    console.log(`Body: ${notification.body}`);
    return true;
  } catch (error) {
    console.error("Error sending push reminder via OneSignal:", error);
    return false;
  }
}

/**
 * Send push notification via Expo Push Notifications
 */
export async function sendPushReminderViaExpo(data: ReminderPushData): Promise<boolean> {
  try {
    // TODO: Implement Expo Push Notifications
    // const fetch = require('node-fetch');
    // await fetch('https://exp.host/--/api/v2/push/send', {
    //   method: 'POST',
    //   headers: { 'Accept': 'application/json', 'Accept-encoding': 'gzip, deflate', 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     to: data.fcmToken,
    //     sound: 'default',
    //     title: notification.title,
    //     body: notification.body,
    //     data: notification.data,
    //   }),
    // });
    const notification = generateReminderPushNotification(data);
    console.log(`Sending push notification via Expo to user ${data.userId}`);
    console.log(`Title: ${notification.title}`);
    console.log(`Body: ${notification.body}`);
    return true;
  } catch (error) {
    console.error("Error sending push reminder via Expo:", error);
    return false;
  }
}
