import { router, protectedProcedure, publicProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db-weather-alerts";

export const weatherAlertsRouter = router({
  /**
   * Create a new weather alert for the authenticated user
   */
  create: protectedProcedure
    .input(
      z.object({
        attractionId: z.string(),
        attractionName: z.string(),
        alertType: z.enum(["temperature", "rain", "wind", "visibility", "all"]),
        condition: z.string(),
        threshold: z.number().optional(),
        notificationMethod: z.enum(["email", "push", "both"]).default("both"),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Check if user already has this alert
      const exists = await db.hasWeatherAlert(ctx.user.id, input.attractionId, input.alertType);
      if (exists) {
        throw new Error("You already have an alert for this attraction and type");
      }

      const result = await db.createWeatherAlert(
        ctx.user.id,
        input.attractionId,
        input.attractionName,
        input.alertType,
        input.condition,
        input.threshold,
        input.notificationMethod
      );

      return { success: true, message: "Weather alert created successfully" };
    }),

  /**
   * Get all weather alerts for the authenticated user
   */
  getMyAlerts: protectedProcedure.query(async ({ ctx }) => {
    const alerts = await db.getUserWeatherAlerts(ctx.user.id);
    return alerts;
  }),

  /**
   * Get weather alerts for a specific attraction
   */
  getAttractionAlerts: publicProcedure
    .input(z.object({ attractionId: z.string() }))
    .query(async ({ input }) => {
      const alerts = await db.getAttractionWeatherAlerts(input.attractionId);
      return alerts;
    }),

  /**
   * Update a weather alert
   */
  update: protectedProcedure
    .input(
      z.object({
        alertId: z.number(),
        condition: z.string().optional(),
        threshold: z.number().optional(),
        isActive: z.boolean().optional(),
        notificationMethod: z.enum(["email", "push", "both"]).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Verify the alert belongs to the user
      const alerts = await db.getUserWeatherAlerts(ctx.user.id);
      const alertExists = alerts.some((a) => a.id === input.alertId);

      if (!alertExists) {
        throw new Error("Alert not found or you don't have permission to update it");
      }

      await db.updateWeatherAlert(input.alertId, {
        condition: input.condition,
        threshold: input.threshold,
        isActive: input.isActive,
        notificationMethod: input.notificationMethod,
      });

      return { success: true, message: "Weather alert updated successfully" };
    }),

  /**
   * Delete a weather alert
   */
  delete: protectedProcedure
    .input(z.object({ alertId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      // Verify the alert belongs to the user
      const alerts = await db.getUserWeatherAlerts(ctx.user.id);
      const alertExists = alerts.some((a) => a.id === input.alertId);

      if (!alertExists) {
        throw new Error("Alert not found or you don't have permission to delete it");
      }

      await db.deleteWeatherAlert(input.alertId);

      return { success: true, message: "Weather alert deleted successfully" };
    }),

  /**
   * Deactivate a weather alert
   */
  deactivate: protectedProcedure
    .input(z.object({ alertId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      // Verify the alert belongs to the user
      const alerts = await db.getUserWeatherAlerts(ctx.user.id);
      const alertExists = alerts.some((a) => a.id === input.alertId);

      if (!alertExists) {
        throw new Error("Alert not found or you don't have permission to deactivate it");
      }

      await db.deactivateWeatherAlert(input.alertId);

      return { success: true, message: "Weather alert deactivated successfully" };
    }),

  /**
   * Get weather alert logs for the authenticated user
   */
  getMyAlertLogs: protectedProcedure
    .input(z.object({ limit: z.number().default(50) }))
    .query(async ({ input, ctx }) => {
      const logs = await db.getUserWeatherAlertLogs(ctx.user.id, input.limit);
      return logs;
    }),

  /**
   * Get weather alert logs for a specific alert
   */
  getAlertLogs: protectedProcedure
    .input(z.object({ alertId: z.number(), limit: z.number().default(50) }))
    .query(async ({ input, ctx }) => {
      // Verify the alert belongs to the user
      const alerts = await db.getUserWeatherAlerts(ctx.user.id);
      const alertExists = alerts.some((a) => a.id === input.alertId);

      if (!alertExists) {
        throw new Error("Alert not found or you don't have permission to view its logs");
      }

      const logs = await db.getAlertLogs(input.alertId, input.limit);
      return logs;
    }),

  /**
   * Check if user has an alert for an attraction
   */
  hasAlert: protectedProcedure
    .input(
      z.object({
        attractionId: z.string(),
        alertType: z.string(),
      })
    )
    .query(async ({ input, ctx }) => {
      const hasAlert = await db.hasWeatherAlert(ctx.user.id, input.attractionId, input.alertType);
      return { hasAlert };
    }),
});
