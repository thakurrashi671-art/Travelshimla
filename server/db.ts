import { drizzle } from "drizzle-orm/mysql2";
import { createHash } from "crypto";
import { and, eq, desc } from "drizzle-orm";
import { InsertUser, users, signups, InsertSignup, emailLogins, InsertEmailLogin, notifications, InsertNotification, authCredentials, InsertAuthCredential, products, cartItems, orders, orderItems, Product, CartItem, Order, OrderItem, hotelBookings, InsertHotelBooking, HotelBooking, itineraryBookings, InsertItineraryBooking, ItineraryBooking, notificationPreferences, InsertNotificationPreference, NotificationPreference, favoriteItineraries, InsertFavoriteItinerary, FavoriteItinerary, favoriteHotels, InsertFavoriteHotel, FavoriteHotel, chatMessages, InsertChatMessage, ChatMessage, hotelCartItems, InsertHotelCartItem, HotelCartItem, itineraryCartItems, InsertItineraryCartItem, ItineraryCartItem, phonePePayments, InsertPhonePePayment, PhonePePayment } from "../drizzle/schema";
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
  return createHash('sha256').update(password).digest('hex');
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
    await db.insert(notifications).values(data);
    // Retrieve the created notification
    if (data.userId) {
      const result = await db.select().from(notifications).where(eq(notifications.userId, data.userId)).orderBy(desc(notifications.createdAt)).limit(1);
      return result[0];
    }
    return data as any;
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

export async function getNotificationById(notificationId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get notification: database not available");
    return null;
  }

  try {
    const result = await db.select().from(notifications).where(eq(notifications.id, notificationId)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to get notification:", error);
    return null;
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

// ============ E-Commerce Functions ============

// Product functions
export async function createProduct(product: {
  name: string;
  description?: string;
  price: number;
  image?: string;
  category?: string;
  stock: number;
  sku?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(products).values(product);
  return result;
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result[0] || null;
}

export async function getAllProducts(limit = 50, offset = 0) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(products).limit(limit).offset(offset);
  return result;
}

export async function getProductsByCategory(category: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(products).where(eq(products.category, category));
  return result;
}

// Cart functions
export async function addToCart(userId: number, productId: number, quantity: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Check if product exists and has stock
  const product = await getProductById(productId);
  if (!product) throw new Error("Product not found");
  if (product.stock < quantity) throw new Error("Insufficient stock");

  // Check if item already in cart
  const existing = await db.select().from(cartItems).where(
    and(eq(cartItems.userId, userId), eq(cartItems.productId, productId))
  ).limit(1);

  if (existing.length > 0) {
    // Update quantity
    return await db.update(cartItems).set({
      quantity: existing[0].quantity + quantity,
      updatedAt: new Date(),
    }).where(eq(cartItems.id, existing[0].id));
  } else {
    // Add new item
    return await db.insert(cartItems).values({ userId, productId, quantity });
  }
}

export async function getCartItems(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select({
    id: cartItems.id,
    productId: cartItems.productId,
    quantity: cartItems.quantity,
    product: products,
  }).from(cartItems).innerJoin(products, eq(cartItems.productId, products.id)).where(eq(cartItems.userId, userId));
  
  return result;
}

export async function updateCartItem(cartItemId: number, quantity: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  if (quantity <= 0) {
    return await db.delete(cartItems).where(eq(cartItems.id, cartItemId));
  }
  
  return await db.update(cartItems).set({
    quantity,
    updatedAt: new Date(),
  }).where(eq(cartItems.id, cartItemId));
}

export async function removeFromCart(cartItemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(cartItems).where(eq(cartItems.id, cartItemId));
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(cartItems).where(eq(cartItems.userId, userId));
}

// Order functions
export async function createOrder(userId: number, totalAmount: number, itemCount: number, shippingAddress?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(orders).values({
    userId,
    totalAmount,
    itemCount,
    shippingAddress,
    status: "pending",
  });
  
  return result;
}

export async function updateOrderStatus(orderId: number, status: "pending" | "completed" | "failed" | "cancelled", stripePaymentIntentId?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const updateData: any = { status, updatedAt: new Date() };
  if (stripePaymentIntentId) {
    updateData.stripePaymentIntentId = stripePaymentIntentId;
  }
  
  return await db.update(orders).set(updateData).where(eq(orders.id, orderId));
}

export async function getOrderById(orderId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
  return result[0] || null;
}

export async function getUserOrders(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
  return result;
}

export async function addOrderItems(orderId: number, items: Array<{ productId: number; productName: string; price: number; quantity: number }>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const itemsWithOrderId = items.map(item => ({ ...item, orderId }));
  return await db.insert(orderItems).values(itemsWithOrderId);
}

export async function getOrderItems(orderId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
  return result;
}

// Hotel booking functions
export async function addHotelBooking(booking: InsertHotelBooking) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(hotelBookings).values(booking);
  return result;
}

export async function getUserHotelBookings(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(hotelBookings).where(eq(hotelBookings.userId, userId)).orderBy(desc(hotelBookings.createdAt));
  return result;
}

export async function getHotelBookingById(bookingId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(hotelBookings).where(eq(hotelBookings.id, bookingId)).limit(1);
  return result[0] || null;
}

export async function deleteHotelBooking(bookingId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(hotelBookings).where(eq(hotelBookings.id, bookingId));
}




// Itinerary booking functions
export async function addItineraryBooking(booking: InsertItineraryBooking) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(itineraryBookings).values(booking);
  // Retrieve the created booking
  const result = await db.select().from(itineraryBookings).where(eq(itineraryBookings.userId, booking.userId)).orderBy(desc(itineraryBookings.createdAt)).limit(1);
  return result[0];
}

export async function getUserItineraryBookings(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(itineraryBookings).where(eq(itineraryBookings.userId, userId)).orderBy(desc(itineraryBookings.createdAt));
  return result;
}

export async function getItineraryBookingById(bookingId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(itineraryBookings).where(eq(itineraryBookings.id, bookingId)).limit(1);
  return result[0] || null;
}

export async function deleteItineraryBooking(bookingId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(itineraryBookings).where(eq(itineraryBookings.id, bookingId));
}

export async function clearUserItineraryBookings(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(itineraryBookings).where(eq(itineraryBookings.userId, userId));
}


// Notification Preferences Functions
export async function getNotificationPreferences(userId: number): Promise<NotificationPreference | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(notificationPreferences).where(eq(notificationPreferences.userId, userId)).limit(1);
  return result[0] || null;
}

export async function createNotificationPreferences(userId: number): Promise<NotificationPreference> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Check if preferences already exist
  const existing = await getNotificationPreferences(userId);
  if (existing) {
    return existing;
  }
  
  const result = await db.insert(notificationPreferences).values({
    userId,
    infoEnabled: 1,
    successEnabled: 1,
    warningEnabled: 1,
    errorEnabled: 1,
    promotionalEnabled: 1,
    bookingEnabled: 1,
    alertEnabled: 1,
    emailNotificationsEnabled: 0,
  });
  
  const created = await getNotificationPreferences(userId);
  if (!created) throw new Error("Failed to create notification preferences");
  return created;
}

export async function updateNotificationPreferences(userId: number, updates: Partial<InsertNotificationPreference>): Promise<NotificationPreference> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(notificationPreferences).set(updates).where(eq(notificationPreferences.userId, userId));
  
  const updated = await getNotificationPreferences(userId);
  if (!updated) throw new Error("Failed to update notification preferences");
  return updated;
}

export async function isNotificationTypeEnabled(userId: number, type: string): Promise<boolean> {
  const prefs = await getNotificationPreferences(userId);
  if (!prefs) return true; // Default to enabled if no preferences exist
  
  const typeMap: Record<string, keyof NotificationPreference> = {
    info: "infoEnabled",
    success: "successEnabled",
    warning: "warningEnabled",
    error: "errorEnabled",
    promotional: "promotionalEnabled",
    booking: "bookingEnabled",
    alert: "alertEnabled",
  };
  
  const key = typeMap[type];
  if (!key) return true;
  
  return (prefs[key] as number) === 1;
}


// Favorite Itineraries Functions
export async function addFavoriteItinerary(userId: number, itinerary: InsertFavoriteItinerary): Promise<FavoriteItinerary> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Check if already favorited
  const existing = await db.select().from(favoriteItineraries)
    .where(and(eq(favoriteItineraries.userId, userId), eq(favoriteItineraries.itineraryId, itinerary.itineraryId)))
    .limit(1);
  
  if (existing.length > 0) {
    return existing[0];
  }
  
  await db.insert(favoriteItineraries).values({
    ...itinerary,
    userId,
  });
  
  const created = await db.select().from(favoriteItineraries)
    .where(and(eq(favoriteItineraries.userId, userId), eq(favoriteItineraries.itineraryId, itinerary.itineraryId)))
    .limit(1);
  
  if (!created[0]) throw new Error("Failed to add favorite itinerary");
  return created[0];
}

export async function getFavoriteItineraries(userId: number): Promise<FavoriteItinerary[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.select().from(favoriteItineraries)
    .where(eq(favoriteItineraries.userId, userId))
    .orderBy(desc(favoriteItineraries.createdAt));
}

export async function removeFavoriteItinerary(userId: number, itineraryId: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(favoriteItineraries)
    .where(and(eq(favoriteItineraries.userId, userId), eq(favoriteItineraries.itineraryId, itineraryId)));
}

export async function isFavoriteItinerary(userId: number, itineraryId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(favoriteItineraries)
    .where(and(eq(favoriteItineraries.userId, userId), eq(favoriteItineraries.itineraryId, itineraryId)))
    .limit(1);
  return result.length > 0;
}

// Favorite Hotels Functions
export async function addFavoriteHotel(userId: number, hotel: InsertFavoriteHotel): Promise<FavoriteHotel> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Check if already favorited
  const existing = await db.select().from(favoriteHotels)
    .where(and(eq(favoriteHotels.userId, userId), eq(favoriteHotels.hotelId, hotel.hotelId)))
    .limit(1);
  
  if (existing.length > 0) {
    return existing[0];
  }
  
  await db.insert(favoriteHotels).values({
    ...hotel,
    userId,
  });
  
  const created = await db.select().from(favoriteHotels)
    .where(and(eq(favoriteHotels.userId, userId), eq(favoriteHotels.hotelId, hotel.hotelId)))
    .limit(1);
  
  if (!created[0]) throw new Error("Failed to add favorite hotel");
  return created[0];
}

export async function getFavoriteHotels(userId: number): Promise<FavoriteHotel[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.select().from(favoriteHotels)
    .where(eq(favoriteHotels.userId, userId))
    .orderBy(desc(favoriteHotels.createdAt));
}

export async function removeFavoriteHotel(userId: number, hotelId: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(favoriteHotels)
    .where(and(eq(favoriteHotels.userId, userId), eq(favoriteHotels.hotelId, hotelId)));
}

export async function isFavoriteHotel(userId: number, hotelId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(favoriteHotels)
    .where(and(eq(favoriteHotels.userId, userId), eq(favoriteHotels.hotelId, hotelId)))
    .limit(1);
  return result.length > 0;
}

// Chat Messages Functions
export async function createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(chatMessages).values(message);
  
  const created = await db.select().from(chatMessages)
    .where(eq(chatMessages.sessionId, message.sessionId))
    .orderBy(desc(chatMessages.createdAt))
    .limit(1);
  
  if (!created[0]) throw new Error("Failed to create chat message");
  return created[0];
}

export async function getChatMessages(sessionId: string): Promise<ChatMessage[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(chatMessages)
    .where(eq(chatMessages.sessionId, sessionId))
    .orderBy(desc(chatMessages.createdAt));
  
  return result;
}

export async function getUserChatSessions(userId: number): Promise<string[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select({ sessionId: chatMessages.sessionId })
    .from(chatMessages)
    .where(eq(chatMessages.userId, userId))
    .groupBy(chatMessages.sessionId)
    .orderBy(desc(chatMessages.createdAt));
  
  return result.map(r => r.sessionId);
}


// Itinerary Cart Item Functions
export async function addItineraryToCart(item: InsertItineraryCartItem) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(itineraryCartItems).values(item);
  const result = await db.select().from(itineraryCartItems).where(eq(itineraryCartItems.userId, item.userId)).orderBy(desc(itineraryCartItems.createdAt)).limit(1);
  return result[0];
}

export async function getUserItineraryCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.select().from(itineraryCartItems).where(eq(itineraryCartItems.userId, userId)).orderBy(desc(itineraryCartItems.createdAt));
}

export async function getItineraryCartItemById(itemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(itineraryCartItems).where(eq(itineraryCartItems.id, itemId)).limit(1);
  return result[0] || null;
}

export async function removeItineraryFromCart(itemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(itineraryCartItems).where(eq(itineraryCartItems.id, itemId));
}

export async function clearUserItineraryCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(itineraryCartItems).where(eq(itineraryCartItems.userId, userId));
}

// Hotel Cart Item Functions
export async function addHotelToCart(item: InsertHotelCartItem) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(hotelCartItems).values(item);
  const result = await db.select().from(hotelCartItems).where(eq(hotelCartItems.userId, item.userId)).orderBy(desc(hotelCartItems.createdAt)).limit(1);
  return result[0];
}

export async function getUserHotelCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.select().from(hotelCartItems).where(eq(hotelCartItems.userId, userId)).orderBy(desc(hotelCartItems.createdAt));
}

export async function getHotelCartItemById(itemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(hotelCartItems).where(eq(hotelCartItems.id, itemId)).limit(1);
  return result[0] || null;
}

export async function removeHotelFromCart(itemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(hotelCartItems).where(eq(hotelCartItems.id, itemId));
}

export async function clearUserHotelCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(hotelCartItems).where(eq(hotelCartItems.userId, userId));
}

// PhonePe Payment Functions
export async function createPhonePePayment(payment: InsertPhonePePayment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(phonePePayments).values(payment);
  return result;
}

export async function getPhonePePaymentById(paymentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(phonePePayments).where(eq(phonePePayments.id, paymentId)).limit(1);
  return result[0] || null;
}

export async function getPhonePePaymentByTransactionId(transactionId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(phonePePayments).where(eq(phonePePayments.transactionId, transactionId)).limit(1);
  return result[0] || null;
}

export async function updatePhonePePaymentStatus(paymentId: number, status: "pending" | "completed" | "failed" | "cancelled", verificationCode?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const updateData: any = { paymentStatus: status };
  if (status === "completed") {
    updateData.verifiedAt = new Date();
  }
  if (verificationCode) {
    updateData.verificationCode = verificationCode;
  }
  return await db.update(phonePePayments).set(updateData).where(eq(phonePePayments.id, paymentId));
}

export async function getUserPhonePePayments(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.select().from(phonePePayments).where(eq(phonePePayments.userId, userId)).orderBy(desc(phonePePayments.createdAt));
}

// Combined Cart Functions
export async function getUserFullCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const [itineraries, hotels, products] = await Promise.all([
    db.select().from(itineraryCartItems).where(eq(itineraryCartItems.userId, userId)),
    db.select().from(hotelCartItems).where(eq(hotelCartItems.userId, userId)),
    db.select().from(cartItems).where(eq(cartItems.userId, userId)),
  ]);
  
  return {
    itineraries,
    hotels,
    products,
  };
}

export async function clearUserFullCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await Promise.all([
    db.delete(itineraryCartItems).where(eq(itineraryCartItems.userId, userId)),
    db.delete(hotelCartItems).where(eq(hotelCartItems.userId, userId)),
    db.delete(cartItems).where(eq(cartItems.userId, userId)),
  ]);
}
