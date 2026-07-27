import { getDb } from "./db";
import {
  tours,
  tourBookings,
  tourBookingParticipants,
  tourPayments,
  tourReviews,
  phonepeConfig,
  InsertTour,
  InsertTourBooking,
  InsertTourBookingParticipant,
  InsertTourPayment,
  InsertTourReview,
} from "../drizzle/schema";
import { eq } from "drizzle-orm";

/**
 * Tour Management Functions
 */

export async function createTour(data: InsertTour) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(tours).values(data);
  return result;
}

export async function getTourById(tourId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const tourList = await db.select().from(tours).where(eq(tours.id, tourId));
  return tourList[0] || null;
}

export async function getAllTours() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const allTours = await db.select().from(tours);
  return allTours;
}

export async function getToursByCategory(category: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const categoryTours = await db.select().from(tours).where(eq(tours.category, category as any));
  return categoryTours;
}

export async function updateTourRating(tourId: number, newRating: number, reviewCount: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db
    .update(tours)
    .set({
      rating: newRating.toString() as any,
      reviewCount,
    })
    .where(eq(tours.id, tourId));
  return result;
}

/**
 * Tour Booking Functions
 */

export async function createTourBooking(data: InsertTourBooking) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(tourBookings).values(data);
  return result;
}

export async function getTourBookingById(bookingId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const bookings = await db.select().from(tourBookings).where(eq(tourBookings.id, bookingId));
  return bookings[0] || null;
}

export async function getTourBookingByCode(bookingCode: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const bookings = await db.select().from(tourBookings).where(eq(tourBookings.bookingCode, bookingCode));
  return bookings[0] || null;
}

export async function getUserTourBookings(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const userBookings = await db.select().from(tourBookings).where(eq(tourBookings.userId, userId));
  return userBookings;
}

export async function updateTourBookingStatus(
  bookingId: number,
  paymentStatus: string,
  bookingStatus: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db
    .update(tourBookings)
    .set({
      paymentStatus: paymentStatus as any,
      bookingStatus: bookingStatus as any,
    })
    .where(eq(tourBookings.id, bookingId));
  return result;
}

export async function cancelTourBooking(bookingId: number, reason: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db
    .update(tourBookings)
    .set({
      bookingStatus: "cancelled" as any,
      cancellationReason: reason,
      cancelledAt: new Date(),
    })
    .where(eq(tourBookings.id, bookingId));
  return result;
}

/**
 * Tour Booking Participants Functions
 */

export async function addBookingParticipant(data: InsertTourBookingParticipant) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(tourBookingParticipants).values(data);
  return result;
}

export async function getBookingParticipants(bookingId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const participants = await db.select().from(tourBookingParticipants).where(eq(tourBookingParticipants.bookingId, bookingId));
  return participants;
}

/**
 * Tour Payment Functions
 */

export async function createTourPayment(data: InsertTourPayment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(tourPayments).values(data);
  return result;
}

export async function getTourPaymentByBookingId(bookingId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const payments = await db.select().from(tourPayments).where(eq(tourPayments.bookingId, bookingId));
  return payments[0] || null;
}

export async function updatePaymentStatus(paymentId: number, status: string, transactionId?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db
    .update(tourPayments)
    .set({
      paymentStatus: status as any,
      transactionId: transactionId || undefined,
      verifiedAt: status === "completed" ? new Date() : undefined,
    })
    .where(eq(tourPayments.id, paymentId));
  return result;
}

/**
 * Tour Review Functions
 */

export async function createTourReview(data: InsertTourReview) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(tourReviews).values(data);
  return result;
}

export async function getTourReviews(tourId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const reviews = await db.select().from(tourReviews).where(eq(tourReviews.tourId, tourId));
  return reviews;
}

export async function getUserTourReview(bookingId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const reviews = await db.select().from(tourReviews).where(eq(tourReviews.bookingId, bookingId));
  return reviews[0] || null;
}

export async function updateReviewHelpfulness(reviewId: number, helpful: boolean) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const reviews = await db.select().from(tourReviews).where(eq(tourReviews.id, reviewId));
  const review = reviews[0];

  if (!review) return null;

  const result = await db
    .update(tourReviews)
    .set({
      helpful: helpful ? (review.helpful || 0) + 1 : review.helpful || 0,
      notHelpful: !helpful ? (review.notHelpful || 0) + 1 : review.notHelpful || 0,
    })
    .where(eq(tourReviews.id, reviewId));

  return result;
}

/**
 * PhonePe Configuration Functions
 */

export async function getPhonepeConfig() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const configs = await db.select().from(phonepeConfig).where(eq(phonepeConfig.isActive, true));
  return configs[0] || null;
}

export async function updatePhonepeConfig(
  configId: number,
  qrCodeImage: string,
  upiId: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db
    .update(phonepeConfig)
    .set({
      qrCodeImage,
      upiId,
    })
    .where(eq(phonepeConfig.id, configId));
  return result;
}

/**
 * Utility Functions
 */

export async function generateBookingCode(): Promise<string> {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TOUR${timestamp}${random}`;
}

export async function calculateTourPrice(
  basePrice: number,
  groupSize: number,
  discountPercentage: number = 0
): Promise<{ basePrice: number; taxAmount: number; discountAmount: number; totalPrice: number }> {
  // Apply group discount (5% for 5+ people, 10% for 10+ people)
  let groupDiscount = 0;
  if (groupSize >= 10) {
    groupDiscount = 10;
  } else if (groupSize >= 5) {
    groupDiscount = 5;
  }

  const totalDiscount = discountPercentage + groupDiscount;
  const discountAmount = (basePrice * groupSize * totalDiscount) / 100;
  const subtotal = basePrice * groupSize - discountAmount;

  // Calculate 18% GST tax
  const taxAmount = (subtotal * 18) / 100;
  const totalPrice = subtotal + taxAmount;

  return {
    basePrice: basePrice * groupSize,
    taxAmount,
    discountAmount,
    totalPrice,
  };
}
