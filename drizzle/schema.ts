import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, date, boolean } from "drizzle-orm/mysql-core";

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


// Tours table for managing tour offerings
export const tours = mysqlTable("tours", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  shortDescription: varchar("shortDescription", { length: 500 }),
  category: mysqlEnum("category", ["adventure", "cultural", "nature", "heritage"]).notNull(),
  difficulty: mysqlEnum("difficulty", ["easy", "moderate", "challenging"]).notNull(),
  duration: int("duration").notNull(), // in hours
  groupSizeMin: int("groupSizeMin").notNull().default(2 as any),
  groupSizeMax: int("groupSizeMax").notNull().default(10 as any),
  basePrice: decimal("basePrice", { precision: 10, scale: 2 }).notNull(),
  rating: decimal("rating", { precision: 3, scale: 1 }).default("0"),
  reviewCount: int("reviewCount").default(0),
  imageUrl: text("imageUrl"),
  highlights: text("highlights"), // JSON array
  itinerary: text("itinerary"), // JSON array
  includedServices: text("includedServices"), // JSON array
  excludedServices: text("excludedServices"), // JSON array
  languages: varchar("languages", { length: 255 }), // comma-separated
  meetingPoint: varchar("meetingPoint", { length: 255 }),
  emergencyContact: varchar("emergencyContact", { length: 20 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Tour = typeof tours.$inferSelect;
export type InsertTour = typeof tours.$inferInsert;

// Tour bookings table for managing tour reservations
export const tourBookings = mysqlTable("tourBookings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  tourId: int("tourId").notNull(),
  bookingCode: varchar("bookingCode", { length: 50 }).notNull().unique(),
  bookingDate: date("bookingDate").notNull(),
  groupSize: int("groupSize").notNull(),
  basePrice: decimal("basePrice", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("totalPrice", { precision: 10, scale: 2 }).notNull(),
  taxAmount: decimal("taxAmount", { precision: 10, scale: 2 }).default("0"),
  discountAmount: decimal("discountAmount", { precision: 10, scale: 2 }).default("0"),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "completed", "failed", "refunded"]).default("pending"),
  bookingStatus: mysqlEnum("bookingStatus", ["confirmed", "cancelled", "completed"]).default("confirmed"),
  specialRequests: text("specialRequests"),
  cancellationReason: text("cancellationReason"),
  cancelledAt: timestamp("cancelledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TourBooking = typeof tourBookings.$inferSelect;
export type InsertTourBooking = typeof tourBookings.$inferInsert;

// Tour booking participants table for storing participant details
export const tourBookingParticipants = mysqlTable("tourBookingParticipants", {
  id: int("id").autoincrement().primaryKey(),
  bookingId: int("bookingId").notNull(),
  participantName: varchar("participantName", { length: 255 }).notNull(),
  participantEmail: varchar("participantEmail", { length: 320 }),
  participantPhone: varchar("participantPhone", { length: 20 }),
  participantAge: int("participantAge"),
  specialRequirements: text("specialRequirements"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TourBookingParticipant = typeof tourBookingParticipants.$inferSelect;
export type InsertTourBookingParticipant = typeof tourBookingParticipants.$inferInsert;

// Tour payments table for tracking PhonePe payments
export const tourPayments = mysqlTable("tourPayments", {
  id: int("id").autoincrement().primaryKey(),
  bookingId: int("bookingId").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: mysqlEnum("paymentMethod", ["phonepe", "stripe", "manual"]).notNull(),
  transactionId: varchar("transactionId", { length: 255 }),
  phonepeQrCode: text("phonepeQrCode"), // QR code data/image URL
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "completed", "failed"]).default("pending"),
  verificationCode: varchar("verificationCode", { length: 100 }),
  verifiedAt: timestamp("verifiedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TourPayment = typeof tourPayments.$inferSelect;
export type InsertTourPayment = typeof tourPayments.$inferInsert;

// Tour reviews table for customer feedback
export const tourReviews = mysqlTable("tourReviews", {
  id: int("id").autoincrement().primaryKey(),
  bookingId: int("bookingId").notNull(),
  userId: int("userId").notNull(),
  tourId: int("tourId").notNull(),
  rating: int("rating").notNull(), // 1-5
  title: varchar("title", { length: 255 }).notNull(),
  comment: text("comment"),
  helpful: int("helpful").default(0),
  notHelpful: int("notHelpful").default(0),
  verified: boolean("verified").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TourReview = typeof tourReviews.$inferSelect;
export type InsertTourReview = typeof tourReviews.$inferInsert;

// PhonePe configuration table for storing QR code and payment settings
export const phonepeConfig = mysqlTable("phonepeConfig", {
  id: int("id").autoincrement().primaryKey(),
  qrCodeImage: text("qrCodeImage").notNull(), // Base64 or URL to QR code image
  upiId: varchar("upiId", { length: 255 }).notNull(), // UPI ID for payments
  merchantName: varchar("merchantName", { length: 255 }).notNull(),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PhonepeConfig = typeof phonepeConfig.$inferSelect;
export type InsertPhonepeConfig = typeof phonepeConfig.$inferInsert;

// Itinerary cart items table for managing itinerary selections in cart
export const itineraryCartItems = mysqlTable("itineraryCartItems", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  itineraryType: varchar("itineraryType", { length: 100 }).notNull(), // e.g., "3-day", "5-day", "7-day"
  itineraryName: varchar("itineraryName", { length: 255 }).notNull(),
  price: int("price").notNull(), // Price in rupees
  duration: varchar("duration", { length: 100 }).notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ItineraryCartItem = typeof itineraryCartItems.$inferSelect;
export type InsertItineraryCartItem = typeof itineraryCartItems.$inferInsert;

// Hotel cart items table for managing hotel selections in cart
export const hotelCartItems = mysqlTable("hotelCartItems", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  hotelName: varchar("hotelName", { length: 255 }).notNull(),
  pricePerNight: int("pricePerNight").notNull(), // Price in rupees
  nights: int("nights").default(1).notNull(),
  totalPrice: int("totalPrice").notNull(), // Total in rupees
  itineraryType: varchar("itineraryType", { length: 100 }).notNull(),
  checkInDate: timestamp("checkInDate"),
  checkOutDate: timestamp("checkOutDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type HotelCartItem = typeof hotelCartItems.$inferSelect;
export type InsertHotelCartItem = typeof hotelCartItems.$inferInsert;

// PhonePe payments table for tracking PhonePe payments with QR codes
export const phonePePayments = mysqlTable("phonePePayments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  orderId: int("orderId"),
  amount: int("amount").notNull(), // Amount in rupees
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "completed", "failed", "cancelled"]).default("pending").notNull(),
  transactionId: varchar("transactionId", { length: 255 }).unique(),
  upiTransactionId: varchar("upiTransactionId", { length: 255 }),
  verificationCode: varchar("verificationCode", { length: 100 }),
  verifiedAt: timestamp("verifiedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PhonePePayment = typeof phonePePayments.$inferSelect;
export type InsertPhonePePayment = typeof phonePePayments.$inferInsert;


// Booking time slots table for managing available time slots for tours
export const bookingTimeSlots = mysqlTable("bookingTimeSlots", {
  id: int("id").autoincrement().primaryKey(),
  itineraryType: varchar("itineraryType", { length: 100 }).notNull(), // e.g., "3-day-classic", "5-day-adventure"
  date: date("date").notNull(), // The date of the slot
  startTime: varchar("startTime", { length: 10 }).notNull(), // e.g., "09:00"
  endTime: varchar("endTime", { length: 10 }).notNull(), // e.g., "17:00"
  maxCapacity: int("maxCapacity").default(10).notNull(), // Maximum bookings for this slot
  currentBookings: int("currentBookings").default(0).notNull(), // Current number of bookings
  price: int("price").notNull(), // Price in rupees
  isAvailable: boolean("isAvailable").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BookingTimeSlot = typeof bookingTimeSlots.$inferSelect;
export type InsertBookingTimeSlot = typeof bookingTimeSlots.$inferInsert;

// Booking confirmations table for storing confirmed bookings
export const bookingConfirmations = mysqlTable("bookingConfirmations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  itineraryType: varchar("itineraryType", { length: 100 }).notNull(),
  itineraryName: varchar("itineraryName", { length: 255 }).notNull(),
  slotId: int("slotId").notNull(), // Reference to bookingTimeSlots
  bookingDate: date("bookingDate").notNull(), // The date selected
  startTime: varchar("startTime", { length: 10 }).notNull(),
  endTime: varchar("endTime", { length: 10 }).notNull(),
  hotelName: varchar("hotelName", { length: 255 }),
  numberOfGuests: int("numberOfGuests").default(1).notNull(),
  totalPrice: int("totalPrice").notNull(), // Total price in rupees
  guestName: varchar("guestName", { length: 255 }).notNull(),
  guestEmail: varchar("guestEmail", { length: 320 }).notNull(),
  guestPhone: varchar("guestPhone", { length: 20 }).notNull(),
  specialRequests: text("specialRequests"),
  bookingStatus: mysqlEnum("bookingStatus", ["pending", "confirmed", "cancelled", "completed"]).default("pending").notNull(),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "completed", "failed"]).default("pending").notNull(),
  confirmationCode: varchar("confirmationCode", { length: 50 }).unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BookingConfirmation = typeof bookingConfirmations.$inferSelect;
export type InsertBookingConfirmation = typeof bookingConfirmations.$inferInsert;


// Gallery images table for user-submitted photos
export const galleryImages = mysqlTable("galleryImages", {
  id: int("id").autoincrement().primaryKey(),
  // Null for moderated guest submissions; authenticated uploads retain their user ownership.
  userId: int("userId"),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: varchar("imageUrl", { length: 500 }).notNull(),
  imageKey: varchar("imageKey", { length: 255 }).notNull(), // S3 key for storage
  location: varchar("location", { length: 255 }), // Where the photo was taken
  season: varchar("season", { length: 50 }), // Summer, Monsoon, Winter, Autumn
  approved: boolean("approved").default(false).notNull(), // Moderation flag
  likes: int("likes").default(0).notNull(),
  views: int("views").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GalleryImage = typeof galleryImages.$inferSelect;
export type InsertGalleryImage = typeof galleryImages.$inferInsert;

// Community discussion comments for public pages such as the gallery.
export const communityComments = mysqlTable("communityComments", {
  id: int("id").autoincrement().primaryKey(),
  threadKey: varchar("threadKey", { length: 100 }).notNull(),
  parentId: int("parentId"),
  authorName: varchar("authorName", { length: 80 }).notNull(),
  // A browser-local author token permits guest authors to manage only their own comments.
  authorToken: varchar("authorToken", { length: 128 }).notNull(),
  body: text("body").notNull(),
  likes: int("likes").default(0).notNull(),
  deleted: boolean("deleted").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CommunityComment = typeof communityComments.$inferSelect;
export type InsertCommunityComment = typeof communityComments.$inferInsert;

// Contact inquiries table for custom itinerary requests
export const contactInquiries = mysqlTable("contactInquiries", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  itineraryPreference: varchar("itineraryPreference", { length: 100 }), // 3-day, 5-day, 7-day, custom
  message: text("message").notNull(),
  budget: varchar("budget", { length: 100 }),
  travelDates: varchar("travelDates", { length: 100 }),
  numberOfPeople: int("numberOfPeople"),
  status: mysqlEnum("status", ["new", "read", "responded", "closed"]).default("new").notNull(),
  respondedAt: timestamp("respondedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ContactInquiry = typeof contactInquiries.$inferSelect;
export type InsertContactInquiry = typeof contactInquiries.$inferInsert;

// Newsletter subscribers table
export const newsletterSubscribers = mysqlTable("newsletterSubscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  subscribed: boolean("subscribed").default(true).notNull(),
  confirmationToken: varchar("confirmationToken", { length: 255 }),
  confirmedAt: timestamp("confirmedAt"),
  unsubscribedAt: timestamp("unsubscribedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;


// Weather alerts table for user notifications about weather conditions
export const weatherAlerts = mysqlTable("weatherAlerts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  attractionId: varchar("attractionId", { length: 100 }).notNull(),
  attractionName: varchar("attractionName", { length: 255 }).notNull(),
  alertType: mysqlEnum("alertType", ["temperature", "rain", "wind", "visibility", "all"]).notNull(),
  condition: varchar("condition", { length: 100 }).notNull(), // e.g., "below_10", "above_30", "heavy_rain", "strong_wind"
  threshold: decimal("threshold", { precision: 5, scale: 2 }), // Temperature threshold or wind speed threshold
  isActive: boolean("isActive").default(true).notNull(),
  notificationMethod: mysqlEnum("notificationMethod", ["email", "push", "both"]).default("both").notNull(),
  lastAlertSent: timestamp("lastAlertSent"),
  alertCount: int("alertCount").default(0).notNull(), // Number of alerts sent
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WeatherAlert = typeof weatherAlerts.$inferSelect;
export type InsertWeatherAlert = typeof weatherAlerts.$inferInsert;

// Weather alert logs table for tracking sent alerts
export const weatherAlertLogs = mysqlTable("weatherAlertLogs", {
  id: int("id").autoincrement().primaryKey(),
  alertId: int("alertId").notNull(),
  userId: int("userId").notNull(),
  attractionId: varchar("attractionId", { length: 100 }).notNull(),
  attractionName: varchar("attractionName", { length: 255 }).notNull(),
  alertType: varchar("alertType", { length: 50 }).notNull(),
  condition: varchar("condition", { length: 100 }).notNull(),
  currentValue: decimal("currentValue", { precision: 5, scale: 2 }), // Current temperature/wind speed
  threshold: decimal("threshold", { precision: 5, scale: 2 }),
  notificationSent: boolean("notificationSent").default(false).notNull(),
  notificationMethod: varchar("notificationMethod", { length: 50 }),
  message: text("message"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type WeatherAlertLog = typeof weatherAlertLogs.$inferSelect;
export type InsertWeatherAlertLog = typeof weatherAlertLogs.$inferInsert;


// Booking reminders table for tracking reminder schedules
export const bookingReminders = mysqlTable("bookingReminders", {
  id: int("id").autoincrement().primaryKey(),
  bookingId: int("bookingId").notNull(),
  userId: int("userId").notNull(),
  bookingType: mysqlEnum("bookingType", ["itinerary", "hotel", "tour"]).notNull(),
  bookingDate: date("bookingDate").notNull(),
  bookingTitle: varchar("bookingTitle", { length: 255 }).notNull(),
  reminderType: mysqlEnum("reminderType", ["one_week", "three_days", "one_day", "same_day", "custom"]).notNull(),
  reminderTime: varchar("reminderTime", { length: 8 }), // Time of day to send reminder (HH:MM:SS)
  daysBeforeBooking: int("daysBeforeBooking"), // For custom reminders
  isActive: boolean("isActive").default(true).notNull(),
  remindersSent: int("remindersSent").default(0).notNull(),
  lastReminderSent: timestamp("lastReminderSent"),
  scheduleCronTaskUid: varchar("scheduleCronTaskUid", { length: 65 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BookingReminder = typeof bookingReminders.$inferSelect;
export type InsertBookingReminder = typeof bookingReminders.$inferInsert;

// Reminder history table for tracking sent reminders
export const reminderHistory = mysqlTable("reminderHistory", {
  id: int("id").autoincrement().primaryKey(),
  reminderId: int("reminderId").notNull(),
  userId: int("userId").notNull(),
  bookingId: int("bookingId").notNull(),
  bookingType: varchar("bookingType", { length: 50 }).notNull(),
  reminderType: varchar("reminderType", { length: 50 }).notNull(),
  notificationMethod: mysqlEnum("notificationMethod", ["email", "sms", "push", "in_app"]).notNull(),
  subject: varchar("subject", { length: 255 }),
  message: text("message"),
  status: mysqlEnum("status", ["sent", "failed", "pending", "bounced"]).default("pending").notNull(),
  sentAt: timestamp("sentAt"),
  failureReason: text("failureReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ReminderHistory = typeof reminderHistory.$inferSelect;
export type InsertReminderHistory = typeof reminderHistory.$inferInsert;

// Notification preferences table for user customization
export const reminderPreferences = mysqlTable("reminderPreferences", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  emailReminders: boolean("emailReminders").default(true).notNull(),
  smsReminders: boolean("smsReminders").default(false).notNull(),
  pushReminders: boolean("pushReminders").default(true).notNull(),
  inAppReminders: boolean("inAppReminders").default(true).notNull(),
  
  // Reminder timing preferences
  oneWeekBefore: boolean("oneWeekBefore").default(true).notNull(),
  threeDaysBefore: boolean("threeDaysBefore").default(true).notNull(),
  oneDayBefore: boolean("oneDayBefore").default(true).notNull(),
  sameDayReminder: boolean("sameDayReminder").default(false).notNull(),
  
  // Quiet hours
  quietHoursEnabled: boolean("quietHoursEnabled").default(false).notNull(),
  quietHoursStart: varchar("quietHoursStart", { length: 8 }), // e.g., 22:00
  quietHoursEnd: varchar("quietHoursEnd", { length: 8 }), // e.g., 08:00
  
  // Notification preferences
  combineReminders: boolean("combineReminders").default(true).notNull(), // Combine multiple reminders into one
  includeItinerary: boolean("includeItinerary").default(true).notNull(),
  includeWeatherInfo: boolean("includeWeatherInfo").default(true).notNull(),
  includeTravelTips: boolean("includeTravelTips").default(true).notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ReminderPreference = typeof reminderPreferences.$inferSelect;
export type InsertReminderPreference = typeof reminderPreferences.$inferInsert;

// In-app notifications table
export const inAppNotifications = mysqlTable("inAppNotifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  type: mysqlEnum("type", ["reminder", "alert", "info", "success", "warning"]).default("info").notNull(),
  relatedBookingId: int("relatedBookingId"),
  relatedBookingType: varchar("relatedBookingType", { length: 50 }),
  actionUrl: varchar("actionUrl", { length: 500 }),
  isRead: boolean("isRead").default(false).notNull(),
  readAt: timestamp("readAt"),
  expiresAt: timestamp("expiresAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type InAppNotification = typeof inAppNotifications.$inferSelect;
export type InsertInAppNotification = typeof inAppNotifications.$inferInsert;


// Reviews and Ratings table
export const attractionReviews = mysqlTable("attractionReviews", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  attractionId: varchar("attractionId", { length: 100 }).notNull(),
  attractionName: varchar("attractionName", { length: 255 }).notNull(),
  rating: int("rating").notNull(), // 1-5 stars
  title: varchar("title", { length: 255 }).notNull(),
  review: text("review").notNull(),
  visitDate: date("visitDate"),
  helpful: int("helpful").default(0 as any).notNull(),
  unhelpful: int("unhelpful").default(0 as any).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  moderatedBy: int("moderatedBy"),
  moderationNotes: text("moderationNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type AttractionReview = typeof attractionReviews.$inferSelect;
export type InsertAttractionReview = typeof attractionReviews.$inferInsert;

// Seasonal Information table
export const seasonalInformation = mysqlTable("seasonalInformation", {
  id: int("id").autoincrement().primaryKey(),
  attractionId: varchar("attractionId", { length: 100 }).notNull().unique(),
  attractionName: varchar("attractionName", { length: 255 }).notNull(),
  season: mysqlEnum("season", ["spring", "summer", "autumn", "winter"]).notNull(),
  temperature: varchar("temperature", { length: 50 }), // e.g., "15-25°C"
  rainfall: varchar("rainfall", { length: 50 }), // e.g., "100-200mm"
  bestActivities: text("bestActivities"), // JSON array of activities
  weatherDescription: text("weatherDescription"),
  clothingRecommendations: text("clothingRecommendations"),
  crowdLevel: mysqlEnum("crowdLevel", ["low", "moderate", "high", "very_high"]).notNull(),
  priceLevel: mysqlEnum("priceLevel", ["budget", "moderate", "premium"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type SeasonalInformation = typeof seasonalInformation.$inferSelect;
export type InsertSeasonalInformation = typeof seasonalInformation.$inferInsert;

// Booking Cancellations table
export const bookingCancellations = mysqlTable("bookingCancellations", {
  id: int("id").autoincrement().primaryKey(),
  bookingId: int("bookingId").notNull(),
  userId: int("userId").notNull(),
  cancellationReason: text("cancellationReason"),
  cancellationPolicy: varchar("cancellationPolicy", { length: 50 }).notNull(), // e.g., "full_refund", "50_percent", "no_refund"
  refundAmount: decimal("refundAmount", { precision: 10, scale: 2 }).notNull(),
  refundStatus: mysqlEnum("refundStatus", ["pending", "processed", "failed"]).default("pending").notNull(),
  refundDate: timestamp("refundDate"),
  cancellationDate: timestamp("cancellationDate").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type BookingCancellation = typeof bookingCancellations.$inferSelect;
export type InsertBookingCancellation = typeof bookingCancellations.$inferInsert;

// Booking Rescheduling table
export const bookingReschedulings = mysqlTable("bookingReschedulings", {
  id: int("id").autoincrement().primaryKey(),
  bookingId: int("bookingId").notNull(),
  userId: int("userId").notNull(),
  originalStartDate: date("originalStartDate").notNull(),
  originalEndDate: date("originalEndDate").notNull(),
  newStartDate: date("newStartDate").notNull(),
  newEndDate: date("newEndDate").notNull(),
  rescheduleReason: text("rescheduleReason"),
  rescheduleFee: decimal("rescheduleFee", { precision: 10, scale: 2 }).default("0").notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  approvedBy: int("approvedBy"),
  approvalNotes: text("approvalNotes"),
  rescheduleDate: timestamp("rescheduleDate").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type BookingRescheduling = typeof bookingReschedulings.$inferSelect;
export type InsertBookingRescheduling = typeof bookingReschedulings.$inferInsert;

// Payment Transactions table
export const paymentTransactions = mysqlTable("paymentTransactions", {
  id: int("id").autoincrement().primaryKey(),
  bookingId: int("bookingId").notNull(),
  userId: int("userId").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("INR").notNull(),
  paymentMethod: mysqlEnum("paymentMethod", ["stripe", "phonepe", "upi", "card", "wallet"]).notNull(),
  transactionId: varchar("transactionId", { length: 255 }).notNull().unique(),
  status: mysqlEnum("status", ["pending", "success", "failed", "refunded"]).default("pending").notNull(),
  receiptUrl: varchar("receiptUrl", { length: 500 }),
  refundedAmount: decimal("refundedAmount", { precision: 10, scale: 2 }).default("0").notNull(),
  refundDate: timestamp("refundDate"),
  paymentDate: timestamp("paymentDate").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PaymentTransaction = typeof paymentTransactions.$inferSelect;
export type InsertPaymentTransaction = typeof paymentTransactions.$inferInsert;

// Product/Service Reviews table (hotels, tours, restaurants, guides, etc.)
export const productReviews = mysqlTable("productReviews", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  productId: varchar("productId", { length: 100 }).notNull(),
  productType: mysqlEnum("productType", ["hotel", "tour", "restaurant", "guide", "transport", "activity"]).notNull(),
  rating: int("rating").notNull(), // 1-5 stars
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  verified: boolean("verified").default(false).notNull(), // Whether user has actually purchased/used the service
  helpful: int("helpful").default(0 as any).notNull(),
  unhelpful: int("unhelpful").default(0 as any).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  moderatedBy: int("moderatedBy"),
  moderationNotes: text("moderationNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ProductReview = typeof productReviews.$inferSelect;
export type InsertProductReview = typeof productReviews.$inferInsert;
