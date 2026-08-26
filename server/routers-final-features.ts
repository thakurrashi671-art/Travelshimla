import { router, publicProcedure, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { getAirQualityByCoordinates, getAirQualityForAttractions, getCityWeather, getCurrentWeatherByCoordinates, getDaylightTimesByCoordinates, getFiveDayForecastByCoordinates, getTenDayForecastByCoordinates, getReverseGeocodedLocationName } from "./weather-city-search";
const ensureDb = getDb;
import { 
  attractionReviews, 
  seasonalInformation, 
  bookingCancellations, 
  bookingReschedulings,
  paymentTransactions 
} from "../drizzle/schema";
import { eq, and, desc } from "drizzle-orm";

export const finalFeaturesRouter = router({
  weather: router({
    searchCity: publicProcedure
      .input(z.object({ city: z.string().trim().min(2).max(120) }))
      .query(async ({ input }) => getCityWeather(input.city)),
    getByCoordinates: publicProcedure
      .input(z.object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
      }))
      .query(async ({ input }) => {
        const [weather, city] = await Promise.all([
          getCurrentWeatherByCoordinates(input.latitude, input.longitude),
          getReverseGeocodedLocationName(input.latitude, input.longitude),
        ]);
        return {
          city,
          latitude: input.latitude,
          longitude: input.longitude,
          ...weather,
        };
      }),
    getAirQuality: publicProcedure
      .input(z.object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
      }))
      .query(async ({ input }) => getAirQualityByCoordinates(input.latitude, input.longitude)),
    getAirQualityForAttractions: publicProcedure
      .input(z.object({
        attractions: z.array(z.object({
          id: z.string().min(1).max(120),
          latitude: z.number().min(-90).max(90),
          longitude: z.number().min(-180).max(180),
        })).min(1).max(20),
      }))
      .query(async ({ input }) => getAirQualityForAttractions(input.attractions)),
    getFiveDayForecast: publicProcedure
      .input(z.object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
      }))
      .query(async ({ input }) => getFiveDayForecastByCoordinates(input.latitude, input.longitude)),
    getTenDayForecast: publicProcedure
      .input(z.object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
      }))
      .query(async ({ input }) => getTenDayForecastByCoordinates(input.latitude, input.longitude)),
    getDaylightTimes: publicProcedure
      .input(z.object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
      }))
      .query(async ({ input }) => getDaylightTimesByCoordinates(input.latitude, input.longitude)),
  }),

  // Review and Rating System
  reviews: router({
    submitReview: protectedProcedure
      .input(z.object({
        attractionId: z.string(),
        attractionName: z.string(),
        rating: z.number().min(1).max(5),
        title: z.string(),
        review: z.string(),
        visitDate: z.date().optional(),
      }))
      .mutation(async (opts: any) => {
        const { ctx, input } = opts;
        const db = await ensureDb();
        if (!db) throw new Error("Database not available");
        
        const result = await db.insert(attractionReviews).values({
          userId: ctx.user.id,
          attractionId: input.attractionId,
          attractionName: input.attractionName,
          rating: input.rating,
          title: input.title,
          review: input.review,
          visitDate: input.visitDate,
          status: "pending",
        });
        
        return { success: true, id: 0 };
      }),

    getReviews: publicProcedure
      .input(z.object({
        attractionId: z.string(),
        limit: z.number().default(10),
        offset: z.number().default(0),
      }))
      .query(async (opts: any) => {
        const { input } = opts;
        const db = await ensureDb();
        if (!db) return [];
        
        return await db
          .select()
          .from(attractionReviews)
          .where(and(
            eq(attractionReviews.attractionId, input.attractionId),
            eq(attractionReviews.status, "approved")
          ))
          .orderBy(desc(attractionReviews.createdAt))
          .limit(input.limit)
          .offset(input.offset);
      }),

    getAverageRating: publicProcedure
      .input(z.string())
      .query(async (opts: any) => {
        const { input } = opts;
        const db = await ensureDb();
        if (!db) return 0;
        
        const reviews = await db
          .select()
          .from(attractionReviews)
          .where(and(
            eq(attractionReviews.attractionId, input),
            eq(attractionReviews.status, "approved")
          ));
        
        if (reviews.length === 0) return 0;
        const sum = reviews.reduce((acc: number, r: any) => acc + r.rating, 0);
        return sum / reviews.length;
      }),
  }),

  // Seasonal Information
  seasonal: router({
    getSeasonalInfo: publicProcedure
      .input(z.string())
      .query(async (opts: any) => {
        const { input } = opts;
        const db = await ensureDb();
        if (!db) return [];
        
        return await db
          .select()
          .from(seasonalInformation)
          .where(eq(seasonalInformation.attractionId, input));
      }),

    updateSeasonalInfo: protectedProcedure
      .input(z.object({
        attractionId: z.string(),
        season: z.enum(["spring", "summer", "autumn", "winter"]),
        temperature: z.string().optional(),
        rainfall: z.string().optional(),
        weatherDescription: z.string().optional(),
        crowdLevel: z.enum(["low", "moderate", "high", "very_high"]),
        priceLevel: z.enum(["budget", "moderate", "premium"]),
      }))
      .mutation(async (opts: any) => {
        const { ctx, input } = opts;
        if (ctx.user.role !== "admin") throw new Error("Admin only");
        
        const db = await ensureDb();
        if (!db) throw new Error("Database not available");
        
        await db.insert(seasonalInformation).values(input);
        return { success: true };
      }),
  }),

  // Booking Cancellation
  cancellation: router({
    cancelBooking: protectedProcedure
      .input(z.object({
        bookingId: z.number(),
        cancellationReason: z.string().optional(),
        cancellationPolicy: z.string(),
        refundAmount: z.number(),
      }))
      .mutation(async (opts: any) => {
        const { ctx, input } = opts;
        const db = await ensureDb();
        if (!db) throw new Error("Database not available");
        
        const result = await db.insert(bookingCancellations).values({
          bookingId: input.bookingId,
          userId: ctx.user.id,
          cancellationReason: input.cancellationReason,
          cancellationPolicy: input.cancellationPolicy,
          refundAmount: input.refundAmount.toString(),
          refundStatus: "pending",
        });
        
        return { success: true, id: 0 };
      }),

    getCancellationStatus: protectedProcedure
      .input(z.number())
      .query(async (opts: any) => {
        const { ctx, input } = opts;
        const db = await ensureDb();
        if (!db) return null;
        
        return await db
          .select()
          .from(bookingCancellations)
          .where(and(
            eq(bookingCancellations.bookingId, input),
            eq(bookingCancellations.userId, ctx.user.id)
          ))
          .then((r: any) => r[0] || null);
      }),
  }),

  // Booking Rescheduling
  rescheduling: router({
    rescheduleBooking: protectedProcedure
      .input(z.object({
        bookingId: z.number(),
        newStartDate: z.date(),
        newEndDate: z.date(),
        rescheduleReason: z.string().optional(),
      }))
      .mutation(async (opts: any) => {
        const { ctx, input } = opts;
        const db = await ensureDb();
        if (!db) throw new Error("Database not available");
        
        const originalStartDate = new Date();
        const originalEndDate = new Date();
        
        const result = await db.insert(bookingReschedulings).values({
          bookingId: input.bookingId,
          userId: ctx.user.id,
          originalStartDate,
          originalEndDate,
          newStartDate: input.newStartDate,
          newEndDate: input.newEndDate,
          rescheduleReason: input.rescheduleReason,
          rescheduleFee: "0",
          status: "pending",
        });
        
        return { success: true, id: 0 };
      }),

    getRescheduleStatus: protectedProcedure
      .input(z.number())
      .query(async (opts: any) => {
        const { ctx, input } = opts;
        const db = await ensureDb();
        if (!db) return null;
        
        return await db
          .select()
          .from(bookingReschedulings)
          .where(and(
            eq(bookingReschedulings.bookingId, input),
            eq(bookingReschedulings.userId, ctx.user.id)
          ))
          .then((r: any) => r[0] || null);
      }),
  }),

  // Payment Integration
  payments: router({
    createPayment: protectedProcedure
      .input(z.object({
        bookingId: z.number(),
        amount: z.number(),
        paymentMethod: z.enum(["stripe", "phonepe", "upi", "card", "wallet"]),
      }))
      .mutation(async (opts: any) => {
        const { ctx, input } = opts;
        const db = await ensureDb();
        if (!db) throw new Error("Database not available");
        
        const transactionId = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        const result = await db.insert(paymentTransactions).values({
          bookingId: input.bookingId,
          userId: ctx.user.id,
          amount: input.amount.toString(),
          currency: "INR",
          paymentMethod: input.paymentMethod,
          transactionId,
          status: "pending",
        });
        
        return { 
          success: true, 
          transactionId,
          id: 0 
        };
      }),

    getPaymentHistory: protectedProcedure
      .input(z.object({
        limit: z.number().default(10),
        offset: z.number().default(0),
      }))
      .query(async (opts: any) => {
        const { ctx, input } = opts;
        const db = await ensureDb();
        if (!db) return [];
        
        return await db
          .select()
          .from(paymentTransactions)
          .where(eq(paymentTransactions.userId, ctx.user.id))
          .orderBy(desc(paymentTransactions.createdAt))
          .limit(input.limit)
          .offset(input.offset);
      }),

    updatePaymentStatus: protectedProcedure
      .input(z.object({
        transactionId: z.string(),
        status: z.enum(["pending", "success", "failed", "refunded"]),
      }))
      .mutation(async (opts: any) => {
        const { ctx, input } = opts;
        const db = await ensureDb();
        if (!db) throw new Error("Database not available");
        
        await db
          .update(paymentTransactions)
          .set({ status: input.status })
          .where(eq(paymentTransactions.transactionId, input.transactionId));
        
        return { success: true };
      }),
  }),
});
