import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, signups, InsertSignup, emailLogins, InsertEmailLogin, notifications, InsertNotification, authCredentials, InsertAuthCredential } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function createEmailUser(data: { email: string; phone: string; name?: string }) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create email user: database not available");
    return undefined;
  }

  try {
    // Generate a unique openId for email-based users
    const openId = `email_${data.email.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}`;
    
    const result = await db.insert(users).values({
      openId,
      name: data.name || data.email.split('@')[0],
      email: data.email,
      phone: data.phone,
      loginMethod: 'email',
      role: 'user',
      lastSignedIn: new Date(),
    });
    
    // Get the inserted user
    const user = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
    return user.length > 0 ? user[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to create email user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createSignup(data: InsertSignup) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create signup: database not available");
    return undefined;
  }

  try {
    const result = await db.insert(signups).values(data);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create signup:", error);
    throw error;
  }
}

export async function getAllSignups() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get signups: database not available");
    return [];
  }

  try {
    const result = await db.select().from(signups);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get signups:", error);
    return [];
  }
}

// Hash password using SHA256
function hashPassword(password: string): string {
  const crypto = require('crypto');
  return crypto.createHash('sha256').update(password).digest('hex');
}

export async function createEmailLogin(data: InsertEmailLogin) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create email login: database not available");
    return undefined;
  }

  try {
    // Hash the password before storing
    const hashedData = {
      ...data,
      passwordHash: hashPassword(data.passwordHash),
    };
    const result = await db.insert(emailLogins).values(hashedData);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create email login:", error);
    throw error;
  }
}

export async function getEmailLoginByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get email login: database not available");
    return undefined;
  }

  try {
    const result = await db.select().from(emailLogins).where(eq(emailLogins.email, email)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get email login:", error);
    return undefined;
  }
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Notification functions
export async function createNotification(data: InsertNotification) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create notification: database not available");
    return undefined;
  }

  try {
    const result = await db.insert(notifications).values(data);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create notification:", error);
    throw error;
  }
}

export async function getNotifications(userId?: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get notifications: database not available");
    return [];
  }

  try {
    if (userId) {
      const result = await db.select().from(notifications).where(eq(notifications.userId, userId));
      return result;
    } else {
      const result = await db.select().from(notifications);
      return result;
    }
  } catch (error) {
    console.error("[Database] Failed to get notifications:", error);
    return [];
  }
}

export async function markNotificationAsRead(notificationId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot mark notification as read: database not available");
    return undefined;
  }

  try {
    const result = await db.update(notifications).set({ isRead: 1 }).where(eq(notifications.id, notificationId));
    return result;
  } catch (error) {
    console.error("[Database] Failed to mark notification as read:", error);
    throw error;
  }
}

export async function deleteNotification(notificationId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot delete notification: database not available");
    return undefined;
  }

  try {
    const result = await db.delete(notifications).where(eq(notifications.id, notificationId));
    return result;
  } catch (error) {
    console.error("[Database] Failed to delete notification:", error);
    throw error;
  }
}

// Auth credentials functions (email, phone, password)
export async function createAuthCredential(data: InsertAuthCredential) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create auth credential: database not available");
    return undefined;
  }

  try {
    // Hash the password before storing
    const hashedData = {
      ...data,
      passwordHash: hashPassword(data.passwordHash),
    };
    const result = await db.insert(authCredentials).values(hashedData);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create auth credential:", error);
    throw error;
  }
}

export async function getAuthCredentialByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get auth credential: database not available");
    return undefined;
  }

  try {
    const result = await db.select().from(authCredentials).where(eq(authCredentials.email, email)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get auth credential:", error);
    return undefined;
  }
}

export async function getAuthCredentialByPhone(phone: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get auth credential: database not available");
    return undefined;
  }

  try {
    const result = await db.select().from(authCredentials).where(eq(authCredentials.phone, phone)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get auth credential:", error);
    return undefined;
  }
}
