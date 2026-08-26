import { router, publicProcedure, protectedProcedure } from './_core/trpc';
import { z } from 'zod';
import { randomUUID } from 'node:crypto';
import { TRPCError } from '@trpc/server';
import { storagePut } from './storage';
import { adminProcedure } from './_core/trpc';
import {
  addGalleryImage,
  getApprovedGalleryImages,
  getUserGalleryImages,
  approveGalleryImage,
  likeGalleryImage,
  recordGalleryImageView,
  submitContactInquiry,
  getContactInquiries,
  updateInquiryStatus,
  subscribeToNewsletter,
  unsubscribeFromNewsletter,
  getActiveSubscribers,
  confirmNewsletterSubscription,
} from './db-features';

// Gallery router
const COMMUNITY_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
const COMMUNITY_IMAGE_MAX_BYTES = 5 * 1024 * 1024;
const COMMUNITY_GALLERY_SORTS = ['newest', 'most-liked', 'most-viewed'] as const;

function isExpectedImageSignature(bytes: Buffer, mimeType: (typeof COMMUNITY_IMAGE_MIME_TYPES)[number]) {
  if (mimeType === 'image/jpeg') return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (mimeType === 'image/png') return bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  return bytes.length >= 12 && bytes.subarray(0, 4).toString('ascii') === 'RIFF' && bytes.subarray(8, 12).toString('ascii') === 'WEBP';
}

export const galleryRouter = router({
  submitPhoto: protectedProcedure
    .input(
      z.object({
        title: z.string().trim().min(2).max(255),
        description: z.string().trim().max(1000).optional(),
        dataUrl: z.string().min(32).max(7_100_000),
        location: z.string().trim().max(255).optional(),
        season: z.enum(['Summer', 'Monsoon', 'Winter', 'Autumn']).optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const dataUrlMatch = input.dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
      if (!dataUrlMatch) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'Use a JPG, PNG, or WebP image file.' });
      }

      const mimeType = dataUrlMatch[1] as (typeof COMMUNITY_IMAGE_MIME_TYPES)[number];
      const imageBuffer = Buffer.from(dataUrlMatch[2], 'base64');
      if (imageBuffer.length === 0 || imageBuffer.length > COMMUNITY_IMAGE_MAX_BYTES || !isExpectedImageSignature(imageBuffer, mimeType)) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'The selected photo is invalid or exceeds the 5 MB limit.' });
      }

      const extension = mimeType === 'image/jpeg' ? 'jpg' : mimeType === 'image/png' ? 'png' : 'webp';
      const imageKey = `community-gallery/${ctx.user.id}/${Date.now()}-${randomUUID()}.${extension}`;
      const storedImage = await storagePut(imageKey, imageBuffer, mimeType);

      await addGalleryImage(
        ctx.user.id,
        input.title,
        input.description || undefined,
        storedImage.url,
        storedImage.key,
        input.location || undefined,
        input.season,
      );

      return { success: true, status: 'pending' as const };
    }),

  submitPhotoGuest: publicProcedure
    .input(
      z.object({
        title: z.string().trim().min(2).max(255),
        description: z.string().trim().max(1000).optional(),
        dataUrl: z.string().min(32).max(7_100_000),
        location: z.string().trim().max(255).optional(),
        season: z.enum(['Summer', 'Monsoon', 'Winter', 'Autumn']).optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const dataUrlMatch = input.dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
      if (!dataUrlMatch) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'Use a JPG, PNG, or WebP image file.' });
      }

      const mimeType = dataUrlMatch[1] as (typeof COMMUNITY_IMAGE_MIME_TYPES)[number];
      const imageBuffer = Buffer.from(dataUrlMatch[2], 'base64');
      if (imageBuffer.length === 0 || imageBuffer.length > COMMUNITY_IMAGE_MAX_BYTES || !isExpectedImageSignature(imageBuffer, mimeType)) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'The selected photo is invalid or exceeds the 5 MB limit.' });
      }

      const extension = mimeType === 'image/jpeg' ? 'jpg' : mimeType === 'image/png' ? 'png' : 'webp';
      const imageKey = `community-gallery/guest/${Date.now()}-${randomUUID()}.${extension}`;
      const storedImage = await storagePut(imageKey, imageBuffer, mimeType);

      await addGalleryImage(
        null,
        input.title,
        input.description || undefined,
        storedImage.url,
        storedImage.key,
        input.location || undefined,
        input.season,
      );

      return { success: true, status: 'pending' as const };
    }),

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
        sortBy: z.enum(COMMUNITY_GALLERY_SORTS).default('newest'),
      })
    )
    .query(async ({ input }) => {
      return await getApprovedGalleryImages(input.limit, input.offset, input.sortBy);
    }),

  getUserImages: protectedProcedure.query(async ({ ctx }) => {
    return await getUserGalleryImages(ctx.user.id);
  }),

  like: publicProcedure
    .input(z.object({ imageId: z.number() }))
    .mutation(async ({ input }) => {
      return await likeGalleryImage(input.imageId);
    }),

  recordView: publicProcedure
    .input(z.object({ imageId: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      return await recordGalleryImageView(input.imageId);
    }),

  approve: adminProcedure
    .input(z.object({ imageId: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      await approveGalleryImage(input.imageId);
      return { success: true };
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
