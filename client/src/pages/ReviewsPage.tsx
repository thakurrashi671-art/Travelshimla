import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import ReviewForm from '@/components/ReviewForm';
import ReviewsList from '@/components/ReviewsList';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { SEO } from '@/components/SEO';

interface Review {
  id: number;
  userId: number;
  attractionId: string;
  attractionName: string;
  rating: number;
  title: string;
  review: string;
  visitDate?: Date | null;
  helpful: number;
  unhelpful: number;
  status: 'pending' | 'approved' | 'rejected';
  moderatedBy?: number | null;
  moderationNotes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export default function ReviewsPage() {
  const { isAuthenticated } = useAuth();
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'rating-high' | 'rating-low'>('recent');
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [attractionId] = useState('shimla-main');

  // Fetch reviews from backend
  const { data: reviews = [], isLoading: reviewsLoading, refetch: refetchReviews } = trpc.features.reviews.getReviews.useQuery({
    attractionId,
    limit: 100,
    offset: 0,
  });

  // Fetch average rating
  const { data: averageRating = 0 } = trpc.features.reviews.getAverageRating.useQuery(attractionId);

  // Submit review mutation
  const submitReviewMutation = trpc.features.reviews.submitReview.useMutation({
    onSuccess: () => {
      refetchReviews();
    },
  });

  const calculateAverageRating = () => {
    if (!reviews || reviews.length === 0) return 0;
    const sum = reviews.reduce((acc: number, review: any) => acc + (review.rating || 0), 0);
    return sum / reviews.length;
  };

  const getFilteredAndSortedReviews = () => {
    if (!reviews) return [];
    
    let filtered = reviews;

    // Filter by rating
    if (filterRating !== 'all') {
      filtered = filtered.filter((review: any) => review.rating === filterRating);
    }

    // Sort
    const sorted = [...filtered];
    switch (sortBy) {
      case 'helpful':
        sorted.sort((a, b) => (b.helpful || 0) - (a.helpful || 0));
        break;
      case 'rating-high':
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'rating-low':
        sorted.sort((a, b) => (a.rating || 0) - (b.rating || 0));
        break;
      case 'recent':
      default:
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return sorted;
  };

  const handleReviewSubmitted = () => {
    refetchReviews();
  };

  if (reviewsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <Spinner className="w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <SEO
        title="Shimla Attraction Reviews and Travel Experiences"
        description="Read and share traveler experiences about Shimla attractions, with helpful ratings and practical visit insights."
        keywords="Shimla attraction reviews, Shimla travel experiences, Himachal Pradesh visitor reviews"
        canonicalPath="/reviews"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Shimla Attraction Reviews and Travel Experiences",
          description: "Traveler experiences and practical insights for visiting Shimla attractions.",
          url: "https://shimlaguide.click/reviews",
          publisher: { "@type": "Organization", name: "Travel Shimla" },
        }}
      />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900 sm:text-4xl">Attraction Reviews</h1>
          <p className="max-w-2xl text-sm text-gray-600 sm:text-base">
            Read and share reviews from travelers who have visited this amazing destination
          </p>
        </div>

        {/* Review Form */}
        {isAuthenticated ? (
          <div className="mb-8">
            <ReviewForm
              attractionId="shimla-main"
              attractionName="Shimla"
              onReviewSubmitted={handleReviewSubmitted}
            />
          </div>
        ) : (
          <Card className="mb-8 bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <p className="text-blue-900">
                Please{' '}
                <a href="/auth" className="font-semibold underline hover:no-underline">
                  sign in
                </a>{' '}
                to submit a review
              </p>
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {!reviewsLoading && (!reviews || reviews.length === 0) && (
          <Alert className="mb-8">
            <AlertDescription>
              No reviews yet. Be the first to share your experience!
            </AlertDescription>
          </Alert>
        )}

        {/* Reviews List */}
        {reviews && reviews.length > 0 && (
          <ReviewsList
            reviews={getFilteredAndSortedReviews()}
            averageRating={calculateAverageRating()}
            totalReviews={reviews.length}
            onSortChange={setSortBy}
            onFilterChange={setFilterRating}
          />
        )}
      </div>
    </div>
  );
}
