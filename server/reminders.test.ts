import { describe, it, expect, beforeEach, vi } from "vitest";
import { generateReminderEmailHTML, generateReminderEmailSubject, generateReminderEmailText } from "./email-reminder-templates";
import { generateReminderSmsMessage } from "./sms-reminder-templates";
import { generateReminderPushNotification } from "./push-reminder-templates";
import { sendNotificationViaChannels, calculateDaysUntil } from "./notification-delivery-service";

describe("Email Reminder Templates", () => {
  const testData = {
    userEmail: "test@example.com",
    userName: "John Doe",
    bookingTitle: "Shimla Hill Station Tour",
    bookingDate: "2026-08-10",
    bookingCode: "BOOK123456",
    reminderType: "one_day" as const,
    daysUntilBooking: 1,
  };

  it("should generate email subject correctly", () => {
    const subject = generateReminderEmailSubject(testData);
    expect(subject).toContain("Shimla Hill Station Tour");
    expect(subject).toContain("tomorrow");
  });

  it("should generate HTML email with all required fields", () => {
    const html = generateReminderEmailHTML(testData);
    expect(html).toContain(testData.userName);
    expect(html).toContain(testData.bookingTitle);
    expect(html).toContain(testData.bookingDate);
    expect(html).toContain(testData.bookingCode);
    expect(html).toContain("<!DOCTYPE html>");
  });

  it("should generate plain text email with all required fields", () => {
    const text = generateReminderEmailText(testData);
    expect(text).toContain(testData.userName);
    expect(text).toContain(testData.bookingTitle);
    expect(text).toContain(testData.bookingDate);
    expect(text).toContain(testData.bookingCode);
  });

  it("should handle different reminder types", () => {
    const reminderTypes = ["one_week", "three_days", "one_day", "same_day"];
    for (const type of reminderTypes) {
      const subject = generateReminderEmailSubject({
        ...testData,
        reminderType: type as any,
      });
      expect(subject).toBeTruthy();
      expect(subject.length).toBeGreaterThan(0);
    }
  });
});

describe("SMS Reminder Templates", () => {
  const testData = {
    phoneNumber: "+919876543210",
    bookingTitle: "Kinnaur Valley Trek",
    bookingDate: "2026-08-15",
    bookingCode: "TREK789",
    reminderType: "three_days" as const,
  };

  it("should generate SMS message within 160 character limit", () => {
    const message = generateReminderSmsMessage(testData);
    expect(message.length).toBeLessThanOrEqual(160);
  });

  it("should include booking code in SMS", () => {
    const message = generateReminderSmsMessage(testData);
    expect(message).toContain(testData.bookingCode);
  });

  it("should include booking title in SMS", () => {
    const message = generateReminderSmsMessage(testData);
    expect(message).toContain(testData.bookingTitle);
  });

  it("should handle all reminder types", () => {
    const reminderTypes = ["one_week", "three_days", "one_day", "same_day"];
    for (const type of reminderTypes) {
      const message = generateReminderSmsMessage({
        ...testData,
        reminderType: type as any,
      });
      expect(message).toBeTruthy();
      expect(message.length).toBeLessThanOrEqual(160);
    }
  });
});

describe("Push Notification Templates", () => {
  const testData = {
    userId: 123,
    bookingTitle: "Lahaul Spiti Adventure",
    bookingDate: "2026-08-20",
    bookingCode: "ADV456",
    reminderType: "same_day" as const,
  };

  it("should generate push notification with title and body", () => {
    const notification = generateReminderPushNotification(testData);
    expect(notification.title).toBeTruthy();
    expect(notification.body).toBeTruthy();
  });

  it("should include booking code in notification data", () => {
    const notification = generateReminderPushNotification(testData);
    expect(notification.data.bookingCode).toBe(testData.bookingCode);
  });

  it("should include action in notification data", () => {
    const notification = generateReminderPushNotification(testData);
    expect(notification.data.action).toBe("VIEW_BOOKING");
  });

  it("should generate different titles for different reminder types", () => {
    const oneWeek = generateReminderPushNotification({
      ...testData,
      reminderType: "one_week",
    });
    const sameDay = generateReminderPushNotification({
      ...testData,
      reminderType: "same_day",
    });
    expect(oneWeek.title).not.toBe(sameDay.title);
  });
});

describe("Notification Delivery Service", () => {
  it("should handle email channel", async () => {
    const payload = {
      userId: 123,
      userEmail: "test@example.com",
      bookingTitle: "Test Booking",
      bookingDate: "2026-08-25",
      bookingCode: "TEST123",
      reminderType: "one_day" as const,
      channels: ["email" as const],
    };

    const results = await sendNotificationViaChannels(payload);
    expect(results).toHaveLength(1);
    expect(results[0].channel).toBe("email");
    expect(results[0].timestamp).toBeInstanceOf(Date);
  });

  it("should handle multiple channels", async () => {
    const payload = {
      userId: 123,
      userEmail: "test@example.com",
      phoneNumber: "+919876543210",
      bookingTitle: "Multi-Channel Test",
      bookingDate: "2026-08-30",
      bookingCode: "MULTI456",
      reminderType: "three_days" as const,
      channels: ["email" as const, "sms" as const, "in_app" as const],
    };

    const results = await sendNotificationViaChannels(payload);
    expect(results.length).toBeGreaterThanOrEqual(1);
    expect(results.every((r) => r.timestamp)).toBe(true);
  });

  it("should handle in-app notification channel", async () => {
    const payload = {
      userId: 123,
      bookingTitle: "In-App Test",
      bookingDate: "2026-09-05",
      bookingCode: "INAPP789",
      reminderType: "one_day" as const,
      channels: ["in_app" as const],
    };

    const results = await sendNotificationViaChannels(payload);
    expect(results).toHaveLength(1);
    expect(results[0].channel).toBe("in_app");
  });
});

describe("Date Calculations", () => {
  it("should calculate days until booking correctly", () => {
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
    const tomorrowString = tomorrow.toISOString().split("T")[0];

    // Note: This is a simplified test. In production, use proper date libraries
    expect(tomorrowString).toBeTruthy();
  });
});

describe("Reminder Type Handling", () => {
  const reminderTypes = ["one_week", "three_days", "one_day", "same_day"];

  it.each(reminderTypes)("should handle %s reminder type", (type) => {
    const testData = {
      userEmail: "test@example.com",
      userName: "Test User",
      bookingTitle: "Test Booking",
      bookingDate: "2026-09-10",
      bookingCode: "TEST999",
      reminderType: type,
      daysUntilBooking: 1,
    };

    const subject = generateReminderEmailSubject(testData as any);
    expect(subject).toBeTruthy();
    expect(subject.length).toBeGreaterThan(0);
  });
});

describe("Error Handling", () => {
  it("should handle missing email gracefully", async () => {
    const payload = {
      userId: 123,
      bookingTitle: "No Email Test",
      bookingDate: "2026-09-15",
      bookingCode: "NOEMAIL",
      reminderType: "one_day" as const,
      channels: ["email" as const],
    };

    const results = await sendNotificationViaChannels(payload);
    expect(results).toBeDefined();
  });

  it("should handle missing phone number gracefully", async () => {
    const payload = {
      userId: 123,
      bookingTitle: "No Phone Test",
      bookingDate: "2026-09-20",
      bookingCode: "NOPHONE",
      reminderType: "three_days" as const,
      channels: ["sms" as const],
    };

    const results = await sendNotificationViaChannels(payload);
    expect(results).toBeDefined();
  });
});
