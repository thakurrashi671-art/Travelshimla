import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import ReviewForm from '@/components/ReviewForm';
import ReviewsList from '@/components/ReviewsList';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';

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

// Mock reviews data (fallback)
const mockReviews: Review[] = [
  {
    id: 1,
    userId: 1,
    attractionId: 'shimla-main',
    attractionName: 'Shimla',
    rating: 5,
    title: 'Absolutely stunning views!',
    review: 'The panoramic views from this attraction are breathtaking. We spent hours here watching the sunset. The local guides were very knowledgeable and friendly. Highly recommended for everyone visiting Shimla.',
    visitDate: new Date('2026-07-15'),
    helpful: 45,
    unhelpful: 2,
    status: 'approved' as const,
    createdAt: new Date('2026-07-15'),
    updatedAt: new Date('2026-07-15'),
  },
  {
    id: 2,
    userId: 2,
    attractionId: 'shimla-main',
    attractionName: 'Shimla',
    rating: 4,
    title: 'Great experience, slightly crowded',
    review: 'Beautiful location with excellent photo opportunities. The only downside was the crowd during peak hours. I would suggest visiting early morning for a better experience. Overall, worth the visit!',
    visitDate: new Date('2026-07-10'),
    helpful: 32,
    unhelpful: 1,
    status: 'approved' as const,
    createdAt: new Date('2026-07-10'),
    updatedAt: new Date('2026-07-10'),
  },
  {
    id: 3,
    userId: 3,
    attractionId: 'shimla-main',
    attractionName: 'Shimla',
    rating: 5,
    title: 'Perfect for family outing',
    review: 'Took my family here and everyone loved it. The kids enjoyed the open spaces and the adults appreciated the scenic beauty. There are good food options nearby as well.',
    visitDate: new Date('2026-07-05'),
    helpful: 28,
    unhelpful: 0,
    status: 'approved' as const,
    createdAt: new Date('2026-07-05'),
    updatedAt: new Date('2026-07-05'),
  },
  {
    id: 4,
    userId: 4,
    attractionId: 'shimla-main',
    attractionName: 'Shimla',
    rating: 3,
    title: 'Good but could be better',
    review: 'The location is nice but facilities could be improved. The parking is limited and there are not enough benches to sit. Would appreciate better maintenance of the pathways.',
    visitDate: new Date('2026-06-28'),
    helpful: 15,
    unhelpful: 5,
    status: 'approved' as const,
    createdAt: new Date('2026-06-28'),
    updatedAt: new Date('2026-06-28'),
  },
  {
    id: 5,
    userId: 5,
    attractionId: 'shimla-main',
    attractionName: 'Shimla',
    rating: 5,
    title: 'Must visit when in Shimla',
    review: 'This is a gem! The views are spectacular and the atmosphere is peaceful. Perfect place to escape the hustle and bustle. Visited during monsoon and it was even more beautiful with the clouds.',
    visitDate: new Date('2026-06-20'),
    helpful: 52,
    unhelpful: 1,
    status: 'approved' as const,
    createdAt: new Date('2026-06-20'),
    updatedAt: new Date('2026-06-20'),
  },
];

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
