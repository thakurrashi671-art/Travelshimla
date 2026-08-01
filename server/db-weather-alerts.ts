import { eq, and } from "drizzle-orm";
import { weatherAlerts, weatherAlertLogs } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Create a new weather alert for a user
 */
export async function createWeatherAlert(
  userId: number,
  attractionId: string,
  attractionName: string,
  alertType: "temperature" | "rain" | "wind" | "visibility" | "all",
  condition: string,
  threshold?: number,
  notificationMethod: "email" | "push" | "both" = "both"
) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.insert(weatherAlerts).values({
    userId,
    attractionId,
    attractionName,
    alertType,
    condition,
    threshold: threshold ? String(threshold) as any : undefined,
    notificationMethod,
    isActive: true,
    alertCount: 0,
  });

  return result;
}

/**
 * Get all active weather alerts for a user
 */
export async function getUserWeatherAlerts(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const alerts = await db
    .select()
    .from(weatherAlerts)
    .where(and(eq(weatherAlerts.userId, userId), eq(weatherAlerts.isActive, true)));

  return alerts;
}

/**
 * Get weather alerts for a specific attraction
 */
export async function getAttractionWeatherAlerts(attractionId: string) {
  const db = await getDb();
  if (!db) return [];
  
  const alerts = await db
    .select()
    .from(weatherAlerts)
    .where(and(eq(weatherAlerts.attractionId, attractionId), eq(weatherAlerts.isActive, true)));

  return alerts;
}

/**
 * Update a weather alert
 */
export async function updateWeatherAlert(
  alertId: number,
  updates: {
    condition?: string;
    threshold?: number;
    isActive?: boolean;
    notificationMethod?: "email" | "push" | "both";
  }
) {
  const db = await getDb();
  if (!db) return null;
  
  const updateData: any = {};
  if (updates.condition) updateData.condition = updates.condition;
  if (updates.threshold !== undefined) updateData.threshold = String(updates.threshold);
  if (updates.isActive !== undefined) updateData.isActive = updates.isActive;
  if (updates.notificationMethod) updateData.notificationMethod = updates.notificationMethod;
  updateData.updatedAt = new Date();

  const result = await db
    .update(weatherAlerts)
    .set(updateData)
    .where(eq(weatherAlerts.id, alertId));

  return result;
}

/**
 * Delete a weather alert
 */
export async function deleteWeatherAlert(alertId: number) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db
    .delete(weatherAlerts)
    .where(eq(weatherAlerts.id, alertId));

  return result;
}

/**
 * Deactivate a weather alert
 */
export async function deactivateWeatherAlert(alertId: number) {
  return updateWeatherAlert(alertId, { isActive: false });
}

/**
 * Log a weather alert notification
 */
export async function logWeatherAlert(
  alertId: number,
  userId: number,
  attractionId: string,
  attractionName: string,
  alertType: string,
  condition: string,
  currentValue?: number,
  threshold?: number,
  notificationMethod?: string,
  message?: string
) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.insert(weatherAlertLogs).values({
    alertId,
    userId,
    attractionId,
    attractionName,
    alertType,
    condition,
    currentValue: currentValue ? String(currentValue) as any : undefined,
    threshold: threshold ? String(threshold) as any : undefined,
    notificationSent: true,
    notificationMethod,
    message,
  });

  // Update the alert count and last alert sent time
  if (db) {
    const existingAlert = await db.select().from(weatherAlerts).where(eq(weatherAlerts.id, alertId));
    await db
      .update(weatherAlerts)
      .set({
        alertCount: (existingAlert[0]?.alertCount || 0) + 1,
        lastAlertSent: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(weatherAlerts.id, alertId));
  }

  return result;
}

/**
 * Get weather alert logs for a user
 */
export async function getUserWeatherAlertLogs(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  
  const logs = await db
    .select()
    .from(weatherAlertLogs)
    .where(eq(weatherAlertLogs.userId, userId))
    .orderBy((t: any) => t.createdAt)
    .limit(limit);

  return logs;
}

/**
 * Get weather alert logs for a specific alert
 */
export async function getAlertLogs(alertId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  
  const logs = await db
    .select()
    .from(weatherAlertLogs)
    .where(eq(weatherAlertLogs.alertId, alertId))
    .orderBy((t: any) => t.createdAt)
    .limit(limit);

  return logs;
}

/**
 * Check if a user already has an alert for an attraction
 */
export async function hasWeatherAlert(
  userId: number,
  attractionId: string,
  alertType: string
) {
  const db = await getDb();
  if (!db) return false;
  
  const alert = await db
    .select()
    .from(weatherAlerts)
    .where(
      and(
        eq(weatherAlerts.userId, userId),
        eq(weatherAlerts.attractionId, attractionId),
        eq(weatherAlerts.alertType, alertType as any),
        eq(weatherAlerts.isActive, true)
      )
    )
    .limit(1);

  return alert.length > 0;
}

/**
 * Get all active alerts that need to be checked
 */
export async function getActiveWeatherAlerts() {
  const db = await getDb();
  if (!db) return [];
  
  const alerts = await db
    .select()
    .from(weatherAlerts)
    .where(eq(weatherAlerts.isActive, true));

  return alerts;
}
