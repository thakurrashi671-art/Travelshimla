import { eq } from "drizzle-orm";
import { tourBookings } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Get user's upcoming bookings for reminders
 */
export async function getUserUpcomingBookings(userId: number) {
  const db = await getDb();
  if (!db) return [];

  try {
    // Get tour bookings
    const tourBookingsList = await db
      .select({
        id: tourBookings.id,
        title: tourBookings.bookingCode,
        date: tourBookings.bookingDate,
        createdAt: tourBookings.createdAt,
      })
      .from(tourBookings)
      .where(eq(tourBookings.userId, userId));

    // Transform tour bookings to reminder format
    const transformedTourBookings = tourBookingsList.map((booking) => ({
      id: booking.id,
      type: "tour" as const,
      title: `Tour Booking - ${booking.title}`,
      date: booking.date || new Date(),
    }));

    // Combine all bookings
    const allBookings = [...transformedTourBookings];

    // Filter for upcoming bookings (within 30 days)
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return allBookings.filter((booking) => {
      const bookingDate = new Date(booking.date);
      return bookingDate >= now && bookingDate <= thirtyDaysFromNow;
    });
  } catch (error) {
    console.error("Error fetching user bookings:", error);
    return [];
  }
}

/**
 * Get booking details by ID
 */
export async function getBookingDetails(bookingId: number, bookingType: string) {
  const db = await getDb();
  if (!db) return null;

  try {
    if (bookingType === "tour") {
      const booking = await db
        .select()
        .from(tourBookings)
        .where(eq(tourBookings.id, bookingId))
        .limit(1);

      return booking[0] || null;
    }

    return null;
  } catch (error) {
    console.error("Error fetching booking details:", error);
    return null;
  }
}

/**
 * Get all bookings that need reminders sent today
 */
export async function getBookingsThatNeedReminders() {
  const db = await getDb();
  if (!db) return [];

  try {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Get all tour bookings
    const bookings = await db
      .select()
      .from(tourBookings);

    // Filter bookings that need reminders
    return bookings.filter((booking) => {
      const bookingDate = new Date(booking.bookingDate || new Date());
      const daysUntilBooking = Math.ceil(
        (bookingDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
      );

      // Check if reminder should be sent
      return daysUntilBooking === 7 || daysUntilBooking === 3 || daysUntilBooking === 1 || daysUntilBooking === 0;
    });
  } catch (error) {
    console.error("Error fetching bookings for reminders:", error);
    return [];
  }
}
