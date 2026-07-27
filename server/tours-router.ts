import { publicProcedure, router } from "./_core/trpc";
import { protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  createTour,
  getTourById,
  getAllTours,
  getToursByCategory,
  updateTourRating,
  createTourBooking,
  getTourBookingById,
  getTourBookingByCode,
  getUserTourBookings,
  updateTourBookingStatus,
  cancelTourBooking,
  addBookingParticipant,
  getBookingParticipants,
  createTourPayment,
  getTourPaymentByBookingId,
  updatePaymentStatus,
  createTourReview,
  getTourReviews,
  getUserTourReview,
  updateReviewHelpfulness,
  getPhonepeConfig,
  generateBookingCode,
  calculateTourPrice,
} from "./tours-db";

export const toursRouter = router({
  /**
   * Tour Listing & Details
   */
  getAllTours: publicProcedure.query(async (opts) => {
    return await getAllTours();
  }),

  getTourById: publicProcedure.input(z.object({ tourId: z.number() })).query(async (opts) => {
    const { input } = opts;
    return await getTourById(input.tourId);
  }),

  getToursByCategory: publicProcedure
    .input(z.object({ category: z.string() }))
    .query(async (opts) => {
    const { input } = opts;
      return await getToursByCategory(input.category);
    }),

  /**
   * Tour Booking
   */
  createBooking: protectedProcedure
    .input(
      z.object({
        tourId: z.number(),
        bookingDate: z.string(),
        groupSize: z.number().min(1).max(50),
        basePrice: z.number(),
        specialRequests: z.string().optional(),
        participants: z.array(
          z.object({
            name: z.string().min(2),
            email: z.string().email().optional(),
            phone: z.string().optional(),
            age: z.number().optional(),
            specialRequirements: z.string().optional(),
          })
        ),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Calculate pricing
      const pricing = await calculateTourPrice(input.basePrice, input.groupSize);

      // Generate booking code
      const bookingCode = await generateBookingCode();

      // Create booking
      const bookingResult = await createTourBooking({
        userId: ctx.user.id,
        tourId: input.tourId,
        bookingCode,
        bookingDate: new Date(input.bookingDate),
        groupSize: input.groupSize,
        basePrice: input.basePrice.toString() as any,
        totalPrice: pricing.totalPrice.toString() as any,
        taxAmount: pricing.taxAmount.toString() as any,
        discountAmount: pricing.discountAmount.toString() as any,
        specialRequests: input.specialRequests,
        paymentStatus: "pending" as any,
        bookingStatus: "confirmed" as any,
      });

      // Get booking ID from result
      const bookingId = (bookingResult as any).insertId || (bookingResult as any)[0]?.id;

      // Add participants
      for (const participant of input.participants) {
        await addBookingParticipant({
          bookingId,
          participantName: participant.name,
          participantEmail: participant.email,
          participantPhone: participant.phone,
          participantAge: participant.age,
          specialRequirements: participant.specialRequirements,
        });
      }

      // Create payment record
      const config = await getPhonepeConfig();
      if (config) {
        await createTourPayment({
          bookingId,
          amount: pricing.totalPrice.toString() as any,
          paymentMethod: "phonepe" as any,
          phonepeQrCode: config.qrCodeImage,
          paymentStatus: "pending" as any,
        });
      }

      return {
        bookingId,
        bookingCode,
        totalPrice: pricing.totalPrice,
        taxAmount: pricing.taxAmount,
        discountAmount: pricing.discountAmount,
      };
    }),

  getMyBookings: protectedProcedure.query(async ({ ctx }) => {
    return await getUserTourBookings(ctx.user.id);
  }),

  getBookingById: protectedProcedure
    .input(z.object({ bookingId: z.number() }))
    .query(async ({ ctx, input }) => {
      const booking = await getTourBookingById(input.bookingId);
      if (booking && booking.userId !== ctx.user.id) {
        throw new Error("Unauthorized");
      }
      return booking;
    }),

  getBookingByCode: publicProcedure
    .input(z.object({ bookingCode: z.string() }))
    .query(async ({ input }) => {
      return await getTourBookingByCode(input.bookingCode);
    }),

  getBookingParticipants: publicProcedure
    .input(z.object({ bookingId: z.number() }))
    .query(async ({ input }) => {
      return await getBookingParticipants(input.bookingId);
    }),

  cancelBooking: protectedProcedure
    .input(z.object({ bookingId: z.number(), reason: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const booking = await getTourBookingById(input.bookingId);
      if (!booking || booking.userId !== ctx.user.id) {
        throw new Error("Unauthorized");
      }
      return await cancelTourBooking(input.bookingId, input.reason);
    }),

  /**
   * Payments
   */
  getPaymentByBookingId: protectedProcedure
    .input(z.object({ bookingId: z.number() }))
    .query(async ({ ctx, input }) => {
      const booking = await getTourBookingById(input.bookingId);
      if (!booking || booking.userId !== ctx.user.id) {
        throw new Error("Unauthorized");
      }
      return await getTourPaymentByBookingId(input.bookingId);
    }),

  updatePaymentStatus: publicProcedure
    .input(z.object({ paymentId: z.number(), status: z.string(), transactionId: z.string().optional() }))
    .mutation(async ({ input }) => {
      return await updatePaymentStatus(input.paymentId, input.status, input.transactionId);
    }),

  /**
   * Reviews
   */
  getTourReviews: publicProcedure
    .input(z.object({ tourId: z.number() }))
    .query(async ({ input }) => {
      return await getTourReviews(input.tourId);
    }),

  createReview: protectedProcedure
    .input(
      z.object({
        bookingId: z.number(),
        tourId: z.number(),
        rating: z.number().min(1).max(5),
        title: z.string().min(5),
        comment: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if user already reviewed this booking
      const existingReview = await getUserTourReview(input.bookingId);
      if (existingReview) {
        throw new Error("You have already reviewed this tour");
      }

      // Create review
      const result = await createTourReview({
        bookingId: input.bookingId,
        userId: ctx.user.id,
        tourId: input.tourId,
        rating: input.rating,
        title: input.title,
        comment: input.comment,
        verified: true,
      });

      // Update tour rating
      const reviews = await getTourReviews(input.tourId);
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await updateTourRating(input.tourId, avgRating, reviews.length);

      return result;
    }),

  updateReviewHelpfulness: publicProcedure
    .input(z.object({ reviewId: z.number(), helpful: z.boolean() }))
    .mutation(async ({ input }) => {
      return await updateReviewHelpfulness(input.reviewId, input.helpful);
    }),

  /**
   * PhonePe Configuration
   */
  getPhonepeConfig: publicProcedure.query(async () => {
    return await getPhonepeConfig();
  }),
});
