import { router, publicProcedure, protectedProcedure } from './_core/trpc';
import { z } from 'zod';
import {
  addGalleryImage,
  getApprovedGalleryImages,
  getUserGalleryImages,
  approveGalleryImage,
  likeGalleryImage,
  submitContactInquiry,
  getContactInquiries,
  updateInquiryStatus,
  subscribeToNewsletter,
  unsubscribeFromNewsletter,
  getActiveSubscribers,
  confirmNewsletterSubscription,
} from './db-features';

// Gallery router
export const galleryRouter = router({
  addImage: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(255),
        description: z.string().optional(),
        imageUrl: z.string().url(),
        imageKey: z.string(),
        location: z.string().optional(),
        season: z.enum(['Summer', 'Monsoon', 'Winter', 'Autumn']).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await addGalleryImage(
        ctx.user.id,
        input.title,
        input.description,
        input.imageUrl,
        input.imageKey,
        input.location,
        input.season
      );
    }),

  getApproved: publicProcedure
    .input(
      z.object({
        limit: z.number().default(20),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input }) => {
      return await getApprovedGalleryImages(input.limit, input.offset);
    }),

  getUserImages: protectedProcedure.query(async ({ ctx }) => {
    return await getUserGalleryImages(ctx.user.id);
  }),

  like: publicProcedure
    .input(z.object({ imageId: z.number() }))
    .mutation(async ({ input }) => {
      return await likeGalleryImage(input.imageId);
    }),
});

// Contact inquiry router
export const contactRouter = router({
  submit: publicProcedure
    .input(
      z.object({
        name: z.string().min(2).max(255),
        email: z.string().email(),
        phone: z.string().min(10).max(20),
        message: z.string().min(10),
        itineraryPreference: z.string().optional(),
        budget: z.string().optional(),
        travelDates: z.string().optional(),
        numberOfPeople: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await submitContactInquiry(
        input.name,
        input.email,
        input.phone,
        input.message,
        input.itineraryPreference,
        input.budget,
        input.travelDates,
        input.numberOfPeople,
        ctx.user?.id
      );
    }),

  getAll: publicProcedure
    .input(
      z.object({
        limit: z.number().default(50),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input }) => {
      return await getContactInquiries(input.limit, input.offset);
    }),

  updateStatus: publicProcedure
    .input(
      z.object({
        inquiryId: z.number(),
        status: z.enum(['new', 'read', 'responded', 'closed']),
      })
    )
    .mutation(async ({ input }) => {
      return await updateInquiryStatus(input.inquiryId, input.status);
    }),
});

// Newsletter router
export const newsletterRouter = router({
  subscribe: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        name: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      return await subscribeToNewsletter(input.email, input.name);
    }),

  unsubscribe: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      return await unsubscribeFromNewsletter(input.email);
    }),

  getActive: publicProcedure.query(async () => {
    return await getActiveSubscribers();
  }),

  confirm: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      return await confirmNewsletterSubscription(input.email);
    }),
});
