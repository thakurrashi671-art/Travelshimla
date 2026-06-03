import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { getDb } from "./db";
import {
  addItineraryBooking,
  getUserItineraryBookings,
  getItineraryBookingById,
  deleteItineraryBooking,
} from "./db";

describe("Itinerary Bookings", () => {
  const testUserId = 9999;
  const testItinerary = {
    itineraryName: "3-Day Classic Shimla",
    itineraryType: "3-day",
    price: 899900,
    duration: "3 Days / 2 Nights",
    description: "Experience the best of Shimla",
  };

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
      // Delete test itinerary bookings
      const bookings = await getUserItineraryBookings(testUserId);
      for (const booking of bookings) {
        await deleteItineraryBooking(booking.id);
      }
    }
  });

  it("should add an itinerary booking", async () => {
    const result = await addItineraryBooking({
      userId: testUserId,
      ...testItinerary,
    });

    expect(result).toBeDefined();
    expect(result.userId).toBe(testUserId);
    expect(result.itineraryName).toBe(testItinerary.itineraryName);
    expect(result.price).toBe(testItinerary.price);
  });

  it("should retrieve user itinerary bookings", async () => {
    // Add a booking first
    const added = await addItineraryBooking({
      userId: testUserId,
      ...testItinerary,
    });

    // Retrieve bookings
    const bookings = await getUserItineraryBookings(testUserId);

    expect(bookings).toBeDefined();
    expect(bookings.length).toBeGreaterThan(0);
    expect(bookings.some((b) => b.id === added.id)).toBe(true);
  });

  it("should get itinerary booking by ID", async () => {
    // Add a booking first
    const added = await addItineraryBooking({
      userId: testUserId,
      ...testItinerary,
    });

    // Retrieve by ID
    const booking = await getItineraryBookingById(added.id);

    expect(booking).not.toBeNull();
    expect(booking?.id).toBe(added.id);
    expect(booking?.itineraryName).toBe(testItinerary.itineraryName);
  });

  it("should delete an itinerary booking", async () => {
    // Add a booking first
    const added = await addItineraryBooking({
      userId: testUserId,
      ...testItinerary,
    });

    // Delete the booking
    await deleteItineraryBooking(added.id);

    // Verify it's deleted
    const booking = await getItineraryBookingById(added.id);
    expect(booking).toBeNull();
  });

  it("should handle multiple itinerary bookings for same user", async () => {
    // Add multiple bookings
    const booking1 = await addItineraryBooking({
      userId: testUserId,
      itineraryName: "3-Day Classic Shimla",
      itineraryType: "3-day",
      price: 899900,
      duration: "3 Days / 2 Nights",
      description: "Classic itinerary",
    });

    const booking2 = await addItineraryBooking({
      userId: testUserId,
      itineraryName: "5-Day Extended Shimla",
      itineraryType: "5-day",
      price: 1499900,
      duration: "5 Days / 4 Nights",
      description: "Extended itinerary",
    });

    // Retrieve all bookings
    const bookings = await getUserItineraryBookings(testUserId);

    expect(bookings.length).toBeGreaterThanOrEqual(2);
    const bookingIds = bookings.map((b) => b.id);
    expect(bookingIds).toContain(booking1.id);
    expect(bookingIds).toContain(booking2.id);

    // Cleanup
    try {
      await deleteItineraryBooking(booking1.id);
      await deleteItineraryBooking(booking2.id);
    } catch (e) {
      // Ignore cleanup errors
    }
  });
});
