/**
 * SMS reminder templates and delivery service
 */

export interface ReminderSmsData {
  phoneNumber: string;
  bookingTitle: string;
  bookingDate: string;
  bookingCode: string;
  reminderType: string;
}

/**
 * Generate reminder SMS message
 */
export function generateReminderSmsMessage(data: ReminderSmsData): string {
  const messages: Record<string, string> = {
    one_week: `Reminder: Your ${data.bookingTitle} booking is in 7 days on ${data.bookingDate}. Code: ${data.bookingCode}. Reply HELP for support.`,
    three_days: `Reminder: Your ${data.bookingTitle} booking is in 3 days on ${data.bookingDate}. Code: ${data.bookingCode}. Reply HELP for support.`,
    one_day: `Reminder: Your ${data.bookingTitle} booking is tomorrow (${data.bookingDate}). Code: ${data.bookingCode}. Reply HELP for support.`,
    same_day: `Reminder: Your ${data.bookingTitle} booking is today (${data.bookingDate}). Code: ${data.bookingCode}. Reply HELP for support.`,
  };

  const message = messages[data.reminderType] || `Reminder: Your ${data.bookingTitle} booking on ${data.bookingDate}. Code: ${data.bookingCode}`;

  // Truncate to SMS length limit (160 characters)
  return message.substring(0, 160);
}

/**
 * Send SMS reminder via Twilio
 */
export async function sendSmsReminder(data: ReminderSmsData): Promise<boolean> {
  try {
    // TODO: Implement Twilio SMS sending
    // const twilio = require('twilio');
    // const client = twilio(accountSid, authToken);
    // await client.messages.create({
    //   body: generateReminderSmsMessage(data),
    //   from: process.env.TWILIO_PHONE_NUMBER,
    //   to: data.phoneNumber
    // });
    console.log(`Sending SMS reminder to ${data.phoneNumber}`);
    console.log(`Message: ${generateReminderSmsMessage(data)}`);
    return true;
  } catch (error) {
    console.error("Error sending SMS reminder:", error);
    return false;
  }
}

/**
 * Send SMS reminder via AWS SNS
 */
export async function sendSmsReminderViaSNS(data: ReminderSmsData): Promise<boolean> {
  try {
    // TODO: Implement AWS SNS SMS sending
    // const AWS = require('aws-sdk');
    // const sns = new AWS.SNS();
    // await sns.publish({
    //   Message: generateReminderSmsMessage(data),
    //   PhoneNumber: data.phoneNumber
    // }).promise();
    console.log(`Sending SMS reminder via SNS to ${data.phoneNumber}`);
    console.log(`Message: ${generateReminderSmsMessage(data)}`);
    return true;
  } catch (error) {
    console.error("Error sending SMS reminder via SNS:", error);
    return false;
  }
}
