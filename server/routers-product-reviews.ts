import { z } from 'zod';
import { protectedProcedure, publicProcedure, router } from './_core/trpc';
import {
  createProductReview,
  getProductReviews,
  getProductReviewsSorted,
  getProductAverageRating,
  getProductRatingDistribution,
  updateReviewHelpfulness,
  getUserReviews,
  getVerifiedProductReviews,
  deleteProductReview,
  updateProductReview,
} from './db-product-reviews';

export const productReviewsRouter = router({
  /**
   * Create a new product review
   */
  createReview: protectedProcedure
    .input(
      z.object({
        productId: z.string().min(1),
        productType: z.enum(['hotel', 'tour', 'restaurant', 'guide', 'transport', 'activity']),
        rating: z.number().int().min(1).max(5),
        title: z.string().min(5).max(255),
        description: z.string().min(20).max(2000),
        verified: z.boolean().default(false),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const result = await createProductReview({
          userId: ctx.user.id.toString(),
          productId: input.productId,
          productType: input.productType,
          rating: input.rating,
          title: input.title,
          description: input.description,
          verified: input.verified,
        });
        return { success: true, message: 'Review submitted successfully' };
      } catch (error) {
        throw new Error(`Failed to create review: ${(error as Error).message}`);
      }
    }),

  /**
   * Get reviews for a specific product
   */
  getProductReviews: publicProcedure
    .input(
      z.object({
        productId: z.string().min(1),
        limit: z.number().int().min(1).max(100).default(10),
        offset: z.number().int().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      try {
        const reviews = await getProductReviews(input.productId, input.limit, input.offset);
        return reviews;
      } catch (error) {
        throw new Error(`Failed to fetch reviews: ${(error as Error).message}`);
      }
    }),

  /**
   * Get reviews with sorting and filtering
   */
  getProductReviewsSorted: publicProcedure
    .input(
      z.object({
        productId: z.string().min(1),
        sortBy: z.enum(['newest', 'oldest', 'highest-rating', 'lowest-rating', 'most-helpful']).default('newest'),
        filterBy: z.enum(['all', '5-star', '4-star', '3-star', '2-star', '1-star', 'verified-only']).default('all'),
        limit: z.number().int().min(1).max(100).default(10),
        offset: z.number().int().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      try {
        const reviews = await getProductReviewsSorted(input.productId, input.sortBy, input.filterBy, input.limit, input.offset);
        return reviews;
      } catch (error) {
        throw new Error(`Failed to fetch sorted reviews: ${(error as Error).message}`);
      }
    }),

  /**
   * Get average rating for a product
   */
  getAverageRating: publicProcedure
    .input(z.object({ productId: z.string().min(1) }))
    .query(async ({ input }) => {
      try {
        const result = await getProductAverageRating(input.productId);
        return {
          averageRating: parseFloat(result.averageRating?.toString() || '0'),
          totalReviews: parseInt(result.totalReviews?.toString() || '0'),
        };
      } catch (error) {
        throw new Error(`Failed to fetch average rating: ${(error as Error).message}`);
      }
    }),

  /**
   * Get rating distribution for a product
   */
  getRatingDistribution: publicProcedure
    .input(z.object({ productId: z.string().min(1) }))
    .query(async ({ input }) => {
      try {
        const distribution = await getProductRatingDistribution(input.productId);
        return distribution;
      } catch (error) {
        throw new Error(`Failed to fetch rating distribution: ${(error as Error).message}`);
      }
    }),

  /**
   * Mark review as helpful
   */
  markHelpful: publicProcedure
    .input(z.object({ reviewId: z.string().min(1) }))
    .mutation(async ({ input }) => {
      try {
        const result = await updateReviewHelpfulness(input.reviewId, true);
        return result;
      } catch (error) {
        throw new Error(`Failed to mark review as helpful: ${(error as Error).message}`);
      }
    }),

  /**
   * Mark review as unhelpful
   */
  markUnhelpful: publicProcedure
    .input(z.object({ reviewId: z.string().min(1) }))
    .mutation(async ({ input }) => {
      try {
        const result = await updateReviewHelpfulness(input.reviewId, false);
        return result;
      } catch (error) {
        throw new Error(`Failed to mark review as unhelpful: ${(error as Error).message}`);
      }
    }),

  /**
   * Get user's reviews
   */
  getUserReviews: protectedProcedure.query(async ({ ctx }) => {
    try {
      const reviews = await getUserReviews(ctx.user.id.toString());
      return reviews;
    } catch (error) {
      throw new Error(`Failed to fetch user reviews: ${(error as Error).message}`);
    }
  }),

  /**
   * Get verified reviews for a product
   */
  getVerifiedReviews: publicProcedure
    .input(z.object({ productId: z.string().min(1), limit: z.number().int().min(1).max(50).default(10) }))
    .query(async ({ input }) => {
      try {
        const reviews = await getVerifiedProductReviews(input.productId, input.limit);
        return reviews;
      } catch (error) {
        throw new Error(`Failed to fetch verified reviews: ${(error as Error).message}`);
      }
    }),

  /**
   * Delete a review
   */
  deleteReview: protectedProcedure
    .input(z.object({ reviewId: z.string().min(1) }))
    .mutation(async ({ input, ctx }) => {
      try {
        const result = await deleteProductReview(input.reviewId, ctx.user.id.toString());
        return result;
      } catch (error) {
        throw new Error(`Failed to delete review: ${(error as Error).message}`);
      }
    }),

  /**
   * Update a review
   */
  updateReview: protectedProcedure
    .input(
      z.object({
        reviewId: z.string().min(1),
        rating: z.number().int().min(1).max(5).optional(),
        title: z.string().min(5).max(255).optional(),
        description: z.string().min(20).max(2000).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const result = await updateProductReview(input.reviewId, ctx.user.id.toString(), {
          rating: input.rating,
          title: input.title,
          description: input.description,
        });
        return result;
      } catch (error) {
        throw new Error(`Failed to update review: ${(error as Error).message}`);
      }
    }),
});
