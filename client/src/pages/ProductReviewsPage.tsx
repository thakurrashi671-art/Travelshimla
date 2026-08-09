import React, { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductReviewForm } from '@/components/ProductReviewForm';
import { ProductReviewsList } from '@/components/ProductReviewsList';
import { Loader, AlertCircle } from 'lucide-react';

interface ProductReviewsPageProps {
  productId: string;
  productName: string;
  productType: 'hotel' | 'tour' | 'restaurant' | 'guide' | 'transport' | 'activity';
}

export const ProductReviewsPage: React.FC<ProductReviewsPageProps> = ({
  productId,
  productName,
  productType,
}) => {
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);

  // Fetch reviews
  const { data: reviews, isLoading: reviewsLoading, refetch: refetchReviews } = trpc.productReviews.getProductReviews.useQuery({
    productId,
    limit: 50,
    offset: 0,
  });

  // Fetch average rating
  const { data: ratingData } = trpc.productReviews.getAverageRating.useQuery({
    productId,
  });

  // Fetch rating distribution
  const { data: distribution } = trpc.productReviews.getRatingDistribution.useQuery({
    productId,
  });

  // Create review mutation
  const createReviewMutation = trpc.productReviews.createReview.useMutation({
    onSuccess: () => {
      refetchReviews();
      setShowForm(false);
    },
  });

  // Mark helpful mutation
  const markHelpfulMutation = trpc.productReviews.markHelpful.useMutation({
    onSuccess: () => {
      refetchReviews();
    },
  });

  // Mark unhelpful mutation
  const markUnhelpfulMutation = trpc.productReviews.markUnhelpful.useMutation({
    onSuccess: () => {
      refetchReviews();
    },
  });

  const handleSubmitReview = async (reviewData: {
    rating: number;
    title: string;
    description: string;
  }) => {
    if (!user) {
      alert('Please log in to submit a review');
      return;
    }

    try {
      await createReviewMutation.mutateAsync({
        productId,
        productType,
        rating: reviewData.rating,
        title: reviewData.title,
        description: reviewData.description,
        verified: false,
      });
    } catch (error) {
      console.error('Failed to submit review:', error);
      throw error;
    }
  };

  const handleMarkHelpful = (reviewId: number) => {
    markHelpfulMutation.mutate({ reviewId: reviewId.toString() });
  };

  const handleMarkUnhelpful = (reviewId: number) => {
    markUnhelpfulMutation.mutate({ reviewId: reviewId.toString() });
  };

  if (reviewsLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-foreground">{productName} Reviews</h1>
        <p className="text-muted-foreground">
          See what other travelers think about {productName}
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="reviews" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reviews">All Reviews</TabsTrigger>
          <TabsTrigger value="write">Write a Review</TabsTrigger>
        </TabsList>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-6">
          {reviews && reviews.length > 0 ? (
            <ProductReviewsList
              reviews={reviews}
              averageRating={ratingData?.averageRating || 0}
              totalReviews={ratingData?.totalReviews || 0}
              ratingDistribution={distribution || {}}
              onHelpful={handleMarkHelpful}
              onUnhelpful={handleMarkUnhelpful}
            />
          ) : (
            <Card className="p-8 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No reviews yet</p>
              <Button
                onClick={() => setShowForm(true)}
                className="bg-primary hover:bg-primary/90"
              >
                Be the first to review
              </Button>
            </Card>
          )}
        </TabsContent>

        {/* Write Review Tab */}
        <TabsContent value="write" className="space-y-6">
          {user ? (
            <ProductReviewForm
              productId={productId}
              productName={productName}
              productType={productType}
              onSubmit={handleSubmitReview}
            />
          ) : (
            <Card className="p-8 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Please log in to write a review</p>
              <Button className="bg-primary hover:bg-primary/90">
                Log In
              </Button>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProductReviewsPage;
