import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, ThumbsUp, ThumbsDown, User } from 'lucide-react';
import { ReviewFilterSort, type SortOption, type FilterOption } from './ReviewFilterSort';

interface Review {
  id: number;
  userId: number;
  productId: string;
  productType: string;
  rating: number;
  title: string;
  description: string;
  verified: boolean;
  helpful: number;
  unhelpful: number;
  status: string;
  createdAt: Date;
}

interface ProductReviewsListProps {
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
  ratingDistribution?: Record<number, number>;
  onHelpful?: (reviewId: number) => void;
  onUnhelpful?: (reviewId: number) => void;
  onSortChange?: (sort: SortOption) => void;
  onFilterChange?: (filter: FilterOption) => void;
}

export const ProductReviewsList: React.FC<ProductReviewsListProps> = ({
  reviews,
  averageRating,
  totalReviews,
  ratingDistribution = {},
  onHelpful,
  onUnhelpful,
  onSortChange,
  onFilterChange,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');

  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort);
    onSortChange?.(sort);
  };

  const handleFilterChange = (filter: FilterOption) => {
    setFilterBy(filter);
    onFilterChange?.(filter);
  };

  // Filter reviews based on selected filter
  const filteredReviews = reviews.filter((review) => {
    if (filterBy === 'all') return true;
    if (filterBy === 'verified-only') return review.verified;
    if (filterBy.endsWith('-star')) {
      const rating = parseInt(filterBy.split('-')[0]);
      return review.rating === rating;
    }
    return true;
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'most-helpful':
        return b.helpful - a.helpful;
      case 'highest-rating':
        return b.rating - a.rating;
      case 'lowest-rating':
        return a.rating - b.rating;
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <Card className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 dark:from-slate-900 dark:to-slate-800 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {/* Average Rating */}
          <div className="flex flex-col items-center justify-center">
            <div className="text-4xl font-bold text-primary mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex gap-1 mb-2">{renderStars(Math.round(averageRating))}</div>
            <p className="text-sm text-muted-foreground">{totalReviews} reviews</p>
          </div>

          {/* Rating Distribution */}
          <div className="md:col-span-2 space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = ratingDistribution[rating] || 0;
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
              return (
                <div key={rating} className="flex items-center gap-2 sm:gap-3">
                  <span className="w-10 shrink-0 text-sm font-medium sm:w-12">{rating} ★</span>
                  <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-10 shrink-0 text-right text-sm text-muted-foreground sm:w-12">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Filter and Sort */}
      <ReviewFilterSort
        sortBy={sortBy}
        filterBy={filterBy}
        onSortChange={handleSortChange}
        onFilterChange={handleFilterChange}
        totalReviews={totalReviews}
      />

      {/* Reviews List */}
      <div className="space-y-4">
        {sortedReviews.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No reviews yet. Be the first to share your experience!</p>
          </Card>
        ) : (
          sortedReviews.map((review) => (
            <Card key={review.id} className="p-4 transition-shadow duration-200 hover:shadow-lg sm:p-6">
              {/* Review Header */}
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <h4 className="truncate font-semibold text-foreground">Anonymous User</h4>
                      {review.verified && (
                        <span className="shrink-0 whitespace-nowrap rounded bg-green-100 px-2 py-1 text-xs text-green-800 dark:bg-green-900 dark:text-green-200">
                          ✓ Verified Purchase
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{formatDate(review.createdAt)}</p>
                  </div>
                </div>
                <div className="self-start text-left sm:text-right">
                  {renderStars(review.rating)}
                </div>
              </div>

              {/* Review Content */}
              <div className="mb-4">
                <h5 className="font-semibold text-foreground mb-2">{review.title}</h5>
                <p className="text-muted-foreground leading-relaxed">{review.description}</p>
              </div>

              {/* Helpful/Unhelpful Buttons */}
              <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:gap-4">
                <span className="text-xs text-muted-foreground">Was this helpful?</span>
                <div className="flex gap-2">
                  <Button
                    onClick={() => onHelpful?.(review.id)}
                    variant="ghost"
                    size="sm"
                    className="flex min-h-10 items-center gap-1 text-xs"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>{review.helpful}</span>
                  </Button>
                  <Button
                    onClick={() => onUnhelpful?.(review.id)}
                    variant="ghost"
                    size="sm"
                    className="flex min-h-10 items-center gap-1 text-xs"
                  >
                    <ThumbsDown className="w-4 h-4" />
                    <span>{review.unhelpful}</span>
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductReviewsList;
