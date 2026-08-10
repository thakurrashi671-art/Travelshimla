import { getDb } from './db';
import { eq, and, desc, asc, avg } from 'drizzle-orm';
import { productReviews as productReviewsTable } from '../drizzle/schema';

/**
 * Create a new product/service review
 */
export const createProductReview = async (data: {
  userId: string;
  productId: string;
  productType: 'hotel' | 'tour' | 'restaurant' | 'guide' | 'transport' | 'activity';
  rating: number;
  title: string;
  description: string;
  verified: boolean;
}) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const result = await db.insert(productReviewsTable).values({
      userId: parseInt(data.userId),
      productId: data.productId,
      productType: data.productType,
      rating: data.rating,
      title: data.title,
      description: data.description,
      verified: data.verified,
      helpful: 0,
      unhelpful: 0,
    });
    return result;
  } catch (error) {
    console.error('Error creating product review:', error);
    throw error;
  }
};

/**
 * Get reviews for a specific product with sorting and filtering
 */
export const getProductReviewsSorted = async (
  productId: string,
  sortBy: 'newest' | 'oldest' | 'highest-rating' | 'lowest-rating' | 'most-helpful' = 'newest',
  filterBy: 'all' | '5-star' | '4-star' | '3-star' | '2-star' | '1-star' | 'verified-only' = 'all',
  limit = 10,
  offset = 0
) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Build where conditions
    const whereConditions: any[] = [eq(productReviewsTable.productId, productId)];
    
    if (filterBy === 'verified-only') {
      whereConditions.push(eq(productReviewsTable.verified, true));
    } else if (filterBy.endsWith('-star')) {
      const rating = parseInt(filterBy.split('-')[0]);
      whereConditions.push(eq(productReviewsTable.rating, rating));
    }

    let baseQuery = db
      .select()
      .from(productReviewsTable)
      .where(and(...whereConditions));

    // Apply sorting
    let query;
    switch (sortBy) {
      case 'newest':
        query = baseQuery.orderBy(desc(productReviewsTable.createdAt));
        break;
      case 'oldest':
        query = baseQuery.orderBy(asc(productReviewsTable.createdAt));
        break;
      case 'highest-rating':
        query = baseQuery.orderBy(desc(productReviewsTable.rating));
        break;
      case 'lowest-rating':
        query = baseQuery.orderBy(asc(productReviewsTable.rating));
        break;
      case 'most-helpful':
        query = baseQuery.orderBy(desc(productReviewsTable.helpful));
        break;
      default:
        query = baseQuery.orderBy(desc(productReviewsTable.createdAt));
    }

    const reviews = await query.limit(limit).offset(offset);
    return reviews;
  } catch (error) {
    console.error('Error fetching sorted product reviews:', error);
    throw error;
  }
};

/**
 * Get reviews for a specific product
 */
export const getProductReviews = async (productId: string, limit = 10, offset = 0) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const reviews = await db
      .select()
      .from(productReviewsTable)
      .where(eq(productReviewsTable.productId, productId))
      .orderBy(desc(productReviewsTable.createdAt))
      .limit(limit)
      .offset(offset);
    return reviews;
  } catch (error) {
    console.error('Error fetching product reviews:', error);
    throw error;
  }
};

/**
 * Get average rating for a product
 */
export const getProductAverageRating = async (productId: string) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const allReviews = await db
      .select()
      .from(productReviewsTable)
      .where(eq(productReviewsTable.productId, productId));
    
    const averageRating = allReviews.length > 0
      ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
      : 0;
    
    return { averageRating, totalReviews: allReviews.length }
  } catch (error) {
    console.error('Error calculating average rating:', error);
    throw error;
  }
};

/**
 * Get rating distribution for a product
 */
export const getProductRatingDistribution = async (productId: string) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const allReviews = await db
      .select()
      .from(productReviewsTable)
      .where(eq(productReviewsTable.productId, productId));
    
    // Calculate distribution manually
    const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    allReviews.forEach(review => {
      if (review.rating >= 1 && review.rating <= 5) {
        distribution[review.rating]++;
      }
    });
    return distribution;
  } catch (error) {
    console.error('Error fetching rating distribution:', error);
    throw error;
  }
};

/**
 * Update review helpfulness
 */
export const updateReviewHelpfulness = async (reviewId: string, helpful: boolean) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const review = await db.select().from(productReviewsTable).where(eq(productReviewsTable.id, parseInt(reviewId)));
    
    if (!review.length) {
      throw new Error('Review not found');
    }

    const currentReview = review[0];
    const updatedHelpful = helpful ? currentReview.helpful + 1 : currentReview.helpful;
    const updatedUnhelpful = !helpful ? currentReview.unhelpful + 1 : currentReview.unhelpful;

    await db
      .update(productReviewsTable)
      .set({
        helpful: updatedHelpful,
        unhelpful: updatedUnhelpful,
      })
      .where(eq(productReviewsTable.id, parseInt(reviewId)));

    return { helpful: updatedHelpful, unhelpful: updatedUnhelpful };
  } catch (error) {
    console.error('Error updating review helpfulness:', error);
    throw error;
  }
};

/**
 * Get reviews by user
 */
export const getUserReviews = async (userId: string) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const reviews = await db
      .select()
      .from(productReviewsTable)
      .where(eq(productReviewsTable.userId, parseInt(userId)))
      .orderBy(desc(productReviewsTable.createdAt));
    return reviews;
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    throw error;
  }
};

/**
 * Get reviews by product type
 */
export const getReviewsByProductType = async (productType: string, limit = 20) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const reviews = await db
      .select()
      .from(productReviewsTable)
      .where(eq(productReviewsTable.productType, productType as any))
      .orderBy(desc(productReviewsTable.createdAt))
      .limit(limit);
    return reviews;
  } catch (error) {
    console.error('Error fetching reviews by product type:', error);
    throw error;
  }
};

/**
 * Get verified reviews for a product
 */
export const getVerifiedProductReviews = async (productId: string, limit = 10) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const reviews = await db
      .select()
      .from(productReviewsTable)
      .where(and(
        eq(productReviewsTable.productId, productId),
        eq(productReviewsTable.verified, true)
      ))
      .orderBy(desc(productReviewsTable.helpful))
      .limit(limit);
    return reviews;
  } catch (error) {
    console.error('Error fetching verified reviews:', error);
    throw error;
  }
};

/**
 * Delete a review
 */
export const deleteProductReview = async (reviewId: string, userId: string) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const review = await db.select().from(productReviewsTable).where(eq(productReviewsTable.id, parseInt(reviewId)));
    
    if (!review.length) {
      throw new Error('Review not found');
    }

    if (review[0].userId !== parseInt(userId)) {
      throw new Error('Unauthorized: Cannot delete review from another user');
    }

    await db.delete(productReviewsTable).where(eq(productReviewsTable.id, parseInt(reviewId)));
    return { success: true };
  } catch (error) {
    console.error('Error deleting review:', error);
    throw error;
  }
};

/**
 * Update a review
 */
export const updateProductReview = async (
  reviewId: string,
  userId: string,
  data: {
    rating?: number;
    title?: string;
    description?: string;
  }
) => {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    const review = await db.select().from(productReviewsTable).where(eq(productReviewsTable.id, parseInt(reviewId)));
    
    if (!review.length) {
      throw new Error('Review not found');
    }

    if (review[0].userId !== parseInt(userId)) {
      throw new Error('Unauthorized: Cannot update review from another user');
    }

    await db
      .update(productReviewsTable)
      .set({
        rating: data.rating,
        title: data.title,
        description: data.description,
      })
      .where(eq(productReviewsTable.id, parseInt(reviewId)));

    return { success: true };
  } catch (error) {
    console.error('Error updating review:', error);
    throw error;
  }
};
