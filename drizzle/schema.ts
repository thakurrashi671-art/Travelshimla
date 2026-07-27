import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 20 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Authentication credentials table for email/password login with phone
export const authCredentials = mysqlTable("authCredentials", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  phone: varchar("phone", { length: 20 }).notNull().unique(),
  passwordHash: text("passwordHash").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AuthCredential = typeof authCredentials.$inferSelect;
export type InsertAuthCredential = typeof authCredentials.$inferInsert;

export const signups = mysqlTable("signups", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  preferredDestination: varchar("preferredDestination", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Signup = typeof signups.$inferSelect;
export type InsertSignup = typeof signups.$inferInsert;

// Email/password login credentials
export const emailLogins = mysqlTable("emailLogins", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  passwordHash: text("passwordHash").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EmailLogin = typeof emailLogins.$inferSelect;
export type InsertEmailLogin = typeof emailLogins.$inferInsert;

// Notifications table for custom notifications
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  type: mysqlEnum("type", ["info", "success", "warning", "error", "promotional", "booking", "alert"]).default("info").notNull(),
  isRead: int("isRead").default(0).notNull(),
  actionUrl: varchar("actionUrl", { length: 500 }),
  actionText: varchar("actionText", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt"),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

// Products table for e-commerce
export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  price: int("price").notNull(), // Price in cents (e.g., $10.00 = 1000)
  image: varchar("image", { length: 500 }),
  category: varchar("category", { length: 100 }),
  stock: int("stock").default(0).notNull(),
  sku: varchar("sku", { length: 100 }).unique(),
  rating: int("rating").default(0), // Average rating out of 5
  reviewCount: int("reviewCount").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

// Cart items table
export const cartItems = mysqlTable("cartItems", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  productId: int("productId").notNull(),
  quantity: int("quantity").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;

// Orders table
export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }).unique(),
  status: mysqlEnum("status", ["pending", "completed", "failed", "cancelled"]).default("pending").notNull(),
  totalAmount: int("totalAmount").notNull(), // Total in cents
  itemCount: int("itemCount").notNull(),
  shippingAddress: text("shippingAddress"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

// Order items table (line items in an order)
export const orderItems = mysqlTable("orderItems", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  productId: int("productId").notNull(),
  productName: varchar("productName", { length: 255 }).notNull(),
  price: int("price").notNull(), // Price at time of purchase
  quantity: int("quantity").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;

// Hotel bookings table for itinerary hotel selections
export const hotelBookings = mysqlTable("hotelBookings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  hotelName: varchar("hotelName", { length: 255 }).notNull(),
  pricePerNight: int("pricePerNight").notNull(), // Price in rupees
  nights: int("nights").default(1).notNull(), // Number of nights
  totalPrice: int("totalPrice").notNull(), // Total in rupees
  itineraryType: varchar("itineraryType", { length: 100 }).notNull(), // e.g., "3-day", "5-day", "7-day"
  checkInDate: timestamp("checkInDate"),
  checkOutDate: timestamp("checkOutDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type HotelBooking = typeof hotelBookings.$inferSelect;
export type InsertHotelBooking = typeof hotelBookings.$inferInsert;

// Itinerary bookings table for storing itinerary cart items
export const itineraryBookings = mysqlTable("itineraryBookings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  itineraryName: varchar("itineraryName", { length: 255 }).notNull(), // e.g., "3-Day Classic Shimla"
  itineraryType: varchar("itineraryType", { length: 100 }).notNull(), // e.g., "3-day", "5-day", "7-day"
  price: int("price").notNull(), // Price in rupees
  duration: varchar("duration", { length: 100 }).notNull(), // e.g., "3 Days / 2 Nights"
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ItineraryBooking = typeof itineraryBookings.$inferSelect;
export type InsertItineraryBooking = typeof itineraryBookings.$inferInsert;


// Notification preferences table for user notification settings
export const notificationPreferences = mysqlTable("notificationPreferences", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  infoEnabled: int("infoEnabled").default(1).notNull(),
  successEnabled: int("successEnabled").default(1).notNull(),
  warningEnabled: int("warningEnabled").default(1).notNull(),
  errorEnabled: int("errorEnabled").default(1).notNull(),
  promotionalEnabled: int("promotionalEnabled").default(1).notNull(),
  bookingEnabled: int("bookingEnabled").default(1).notNull(),
  alertEnabled: int("alertEnabled").default(1).notNull(),
  emailNotificationsEnabled: int("emailNotificationsEnabled").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NotificationPreference = typeof notificationPreferences.$inferSelect;
export type InsertNotificationPreference = typeof notificationPreferences.$inferInsert;


// Favorite itineraries table for bookmarking itineraries
export const favoriteItineraries = mysqlTable("favoriteItineraries", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  itineraryId: int("itineraryId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }),
  duration: varchar("duration", { length: 100 }),
  imageUrl: text("imageUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type FavoriteItinerary = typeof favoriteItineraries.$inferSelect;
export type InsertFavoriteItinerary = typeof favoriteItineraries.$inferInsert;

// Favorite hotels table for bookmarking hotels
export const favoriteHotels = mysqlTable("favoriteHotels", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  hotelId: int("hotelId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }),
  pricePerNight: decimal("pricePerNight", { precision: 10, scale: 2 }),
  rating: decimal("rating", { precision: 3, scale: 1 }),
  imageUrl: text("imageUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type FavoriteHotel = typeof favoriteHotels.$inferSelect;
export type InsertFavoriteHotel = typeof favoriteHotels.$inferInsert;

// Password reset tokens table for secure password reset flow
export const passwordResetTokens = mysqlTable("passwordResetTokens", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  tokenHash: varchar("tokenHash", { length: 255 }).notNull().unique(),
  expiresAt: timestamp("expiresAt").notNull(),
  usedAt: timestamp("usedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PasswordResetToken = typeof passwordResetTokens.$inferSelect;
export type InsertPasswordResetToken = typeof passwordResetTokens.$inferInsert;

// Chat messages table for storing customer support conversations
export const chatMessages = mysqlTable("chatMessages", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  message: text("message").notNull(),
  sender: mysqlEnum("sender", ["user", "bot"]).notNull(),
  sessionId: varchar("sessionId", { length: 255 }).notNull(),
  senderName: varchar("senderName", { length: 255 }),
  senderPhone: varchar("senderPhone", { length: 20 }),
  senderEmail: varchar("senderEmail", { length: 320 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = typeof chatMessages.$inferInsert;
