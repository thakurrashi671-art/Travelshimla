import { router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db-reminders";

export const remindersRouter = router({
  /**
   * Create a booking reminder
   */
  createReminder: protectedProcedure
    .input(
      z.object({
        bookingId: z.number(),
        bookingType: z.enum(["itinerary", "hotel", "tour"]),
        bookingDate: z.date(),
        bookingTitle: z.string(),
        reminderType: z.enum(["one_week", "three_days", "one_day", "same_day", "custom"]),
        reminderTime: z.string().optional(),
        daysBeforeBooking: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const result = await db.createBookingReminder(
        input.bookingId,
        ctx.user.id,
        input.bookingType,
        input.bookingDate,
        input.bookingTitle,
        input.reminderType,
        input.reminderTime,
        input.daysBeforeBooking
      );

      return { success: true, message: "Reminder created successfully" };
    }),

  /**
   * Get user's reminders
   */
  getMyReminders: protectedProcedure.query(async ({ ctx }) => {
    const reminders = await db.getUserReminders(ctx.user.id);
    return reminders;
  }),

  /**
   * Update a reminder
   */
  updateReminder: protectedProcedure
    .input(
      z.object({
        reminderId: z.number(),
        reminderType: z.enum(["one_week", "three_days", "one_day", "same_day", "custom"]).optional(),
        reminderTime: z.string().optional(),
        isActive: z.boolean().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Verify reminder belongs to user
      const reminders = await db.getUserReminders(ctx.user.id);
      const reminderExists = reminders.some((r) => r.id === input.reminderId);

      if (!reminderExists) {
        throw new Error("Reminder not found or you don't have permission to update it");
      }

      await db.updateBookingReminder(input.reminderId, {
        reminderType: input.reminderType,
        reminderTime: input.reminderTime,
        isActive: input.isActive,
      });

      return { success: true, message: "Reminder updated successfully" };
    }),

  /**
   * Delete a reminder
   */
  deleteReminder: protectedProcedure
    .input(z.object({ reminderId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      // Verify reminder belongs to user
      const reminders = await db.getUserReminders(ctx.user.id);
      const reminderExists = reminders.some((r) => r.id === input.reminderId);

      if (!reminderExists) {
        throw new Error("Reminder not found or you don't have permission to delete it");
      }

      await db.deleteBookingReminder(input.reminderId);

      return { success: true, message: "Reminder deleted successfully" };
    }),

  /**
   * Get reminder preferences
   */
  getPreferences: protectedProcedure.query(async ({ ctx }) => {
    const prefs = await db.getReminderPreferences(ctx.user.id);
    return prefs;
  }),

  /**
   * Update reminder preferences
   */
  updatePreferences: protectedProcedure
    .input(
      z.object({
        emailReminders: z.boolean().optional(),
        smsReminders: z.boolean().optional(),
        pushReminders: z.boolean().optional(),
        inAppReminders: z.boolean().optional(),
        oneWeekBefore: z.boolean().optional(),
        threeDaysBefore: z.boolean().optional(),
        oneDayBefore: z.boolean().optional(),
        sameDayReminder: z.boolean().optional(),
        quietHoursEnabled: z.boolean().optional(),
        quietHoursStart: z.string().optional(),
        quietHoursEnd: z.string().optional(),
        combineReminders: z.boolean().optional(),
        includeItinerary: z.boolean().optional(),
        includeWeatherInfo: z.boolean().optional(),
        includeTravelTips: z.boolean().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      await db.updateReminderPreferences(ctx.user.id, input);

      return { success: true, message: "Preferences updated successfully" };
    }),

  /**
   * Get in-app notifications
   */
  getNotifications: protectedProcedure
    .input(z.object({ limit: z.number().default(50) }))
    .query(async ({ input, ctx }) => {
      const notifications = await db.getUserNotifications(ctx.user.id, input.limit);
      return notifications;
    }),

  /**
   * Get unread notification count
   */
  getUnreadCount: protectedProcedure.query(async ({ ctx }) => {
    const count = await db.getUnreadNotificationCount(ctx.user.id);
    return { unreadCount: count };
  }),

  /**
   * Mark notification as read
   */
  markAsRead: protectedProcedure
    .input(z.object({ notificationId: z.number() }))
    .mutation(async ({ input }) => {
      await db.markNotificationAsRead(input.notificationId);

      return { success: true, message: "Notification marked as read" };
    }),

  /**
   * Delete a notification
   */
  deleteNotification: protectedProcedure
    .input(z.object({ notificationId: z.number() }))
    .mutation(async ({ input }) => {
      await db.deleteNotification(input.notificationId);

      return { success: true, message: "Notification deleted" };
    }),

  /**
   * Get reminder history
   */
  getReminderHistory: protectedProcedure
    .input(z.object({ limit: z.number().default(50) }))
    .query(async ({ input, ctx }) => {
      const history = await db.getUserReminderHistory(ctx.user.id, input.limit);
      return history;
    }),
});
