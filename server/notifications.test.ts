import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { getDb } from "./db";
import {
  createNotification,
  getNotifications,
  getNotificationById,
  markNotificationAsRead,
  deleteNotification,
} from "./db";

describe("Notification System", () => {
  const testUserId = 8888;

  beforeAll(async () => {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }
  });

  afterAll(async () => {
    // Cleanup test data
    const db = await getDb();
    if (db) {
      try {
        const notifications = await getNotifications(testUserId);
        for (const notification of notifications) {
          await deleteNotification(notification.id);
        }
      } catch (e) {
        // Ignore cleanup errors
      }
    }
  });

  it("should create a notification", async () => {
    const result = await createNotification({
      userId: testUserId,
      title: "Test Notification",
      message: "This is a test notification",
      type: "info",
      isRead: 0,
    });

    expect(result).toBeDefined();
    expect(result?.userId).toBe(testUserId);
    expect(result?.title).toBe("Test Notification");
    expect(result?.type).toBe("info");
  });

  it("should handle undefined userId gracefully", async () => {
    const result = await createNotification({
      userId: undefined,
      title: "No User Notification",
      message: "Test",
      type: "info",
      isRead: 0,
    });

    expect(result).toBeDefined();
  });

  it("should create notification with all types", async () => {
    const types = ["info", "success", "warning", "error", "promotional", "booking", "alert"] as const;

    for (const type of types) {
      const result = await createNotification({
        userId: testUserId,
        title: `${type} notification`,
        message: `This is a ${type} notification`,
        type,
        isRead: 0,
      });

      // Verify the created notification is defined
      expect(result).toBeDefined();
      expect(result?.userId).toBe(testUserId);
    }
  });

  it("should retrieve user notifications", async () => {
    // Create a notification
    const created = await createNotification({
      userId: testUserId,
      title: "Test Notification",
      message: "Test message",
      type: "success",
      isRead: 0,
    });

    // Retrieve notifications
    const notifications = await getNotifications(testUserId);

    expect(notifications).toBeDefined();
    expect(notifications.length).toBeGreaterThan(0);
    expect(notifications.some((n) => n.id === created?.id)).toBe(true);
  });

  it("should get notification by ID", async () => {
    // Create a notification
    const created = await createNotification({
      userId: testUserId,
      title: "Specific Notification",
      message: "Find me by ID",
      type: "booking",
      isRead: 0,
    });

    // Retrieve by ID
    const notification = await getNotificationById(created?.id || 0);

    expect(notification).not.toBeNull();
    expect(notification?.id).toBe(created?.id);
  });

  it("should mark notification as read", async () => {
    // Create a notification
    const created = await createNotification({
      userId: testUserId,
      title: "Unread Notification",
      message: "Mark me as read",
      type: "info",
      isRead: 0,
    });

    expect(created?.isRead).toBe(0);

    // Mark as read
    if (created?.id) {
      await markNotificationAsRead(created.id);

      // Verify
      const updated = await getNotificationById(created.id);
      expect(updated?.isRead).toBe(1);
    }
  });

  it("should delete notification", async () => {
    // Create a notification
    const created = await createNotification({
      userId: testUserId,
      title: "Delete Me",
      message: "Remove this notification",
      type: "warning",
      isRead: 0,
    });

    // Delete the notification
    if (created?.id) {
      await deleteNotification(created.id);

      // Verify it's deleted
      const deleted = await getNotificationById(created.id);
      expect(deleted).toBeNull();
    }
  });

  it("should create notification with action URL", async () => {
    const result = await createNotification({
      userId: testUserId,
      title: "Action Notification",
      message: "Click to view details",
      type: "booking",
      isRead: 0,
      actionUrl: "/orders/123",
      actionText: "View Order",
    });

    expect(result).toBeDefined();
    expect(result?.actionUrl).toBe("/orders/123");
    expect(result?.actionText).toBe("View Order");
  });

  it("should handle multiple notifications for same user", async () => {
    // Create multiple notifications
    const notif1 = await createNotification({
      userId: testUserId,
      title: "First Notification",
      message: "First message",
      type: "success",
      isRead: 0,
    });

    const notif2 = await createNotification({
      userId: testUserId,
      title: "Second Notification",
      message: "Second message",
      type: "error",
      isRead: 0,
    });

    const notif3 = await createNotification({
      userId: testUserId,
      title: "Third Notification",
      message: "Third message",
      type: "booking",
      isRead: 0,
    });

    // Retrieve all notifications
    const notifications = await getNotifications(testUserId);

    expect(notifications.length).toBeGreaterThanOrEqual(3);
    const ids = notifications.map((n) => n.id);
    expect(ids).toContain(notif1?.id);
    expect(ids).toContain(notif2?.id);
    expect(ids).toContain(notif3?.id);

    // Cleanup
    try {
      if (notif1?.id) await deleteNotification(notif1.id);
      if (notif2?.id) await deleteNotification(notif2.id);
      if (notif3?.id) await deleteNotification(notif3.id);
    } catch (e) {
      // Ignore cleanup errors
    }
  });
});
