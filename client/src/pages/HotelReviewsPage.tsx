import React, { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader, MapPin, Phone, Mail, Globe } from 'lucide-react';
import { ProductReviewForm } from '@/components/ProductReviewForm';
import { ProductReviewsList } from '@/components/ProductReviewsList';

interface HotelReviewsPageProps {
  params?: { id: string };
}

export const HotelReviewsPage: React.FC<HotelReviewsPageProps> = ({
  params,
}) => {
  const hotelId = params?.id || 'unknown';
  const hotelName = 'Hotel';
  const hotelLocation = 'Shimla';
  const hotelPhone = '+91-1772-800-800';
  const hotelEmail = 'info@hotel.com';
  const hotelWebsite = 'https://hotel.com';
  const { user } = useAuth();

  // Fetch reviews
  const { data: reviews, isLoading, refetch } = trpc.productReviews.getProductReviews.useQuery({
    productId: hotelId,
    limit: 50,
    offset: 0,
  });

  // Fetch average rating
  const { data: ratingData } = trpc.productReviews.getAverageRating.useQuery({
    productId: hotelId,
  });

  // Fetch rating distribution
  const { data: distribution } = trpc.productReviews.getRatingDistribution.useQuery({
    productId: hotelId,
  });

  // Create review mutation
  const createReviewMutation = trpc.productReviews.createReview.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  // Mark helpful mutation
  const markHelpfulMutation = trpc.productReviews.markHelpful.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  // Mark unhelpful mutation
  const markUnhelpfulMutation = trpc.productReviews.markUnhelpful.useMutation({
    onSuccess: () => {
      refetch();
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
        productId: hotelId,
        productType: 'hotel',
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 animate-fadeIn sm:px-6">
      {/* Hotel Header */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <h1 className="break-words text-3xl font-bold text-foreground sm:text-4xl">{hotelName}</h1>
          {hotelLocation && (
            <div className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" />
              <span className="break-words">{hotelLocation}</span>
            </div>
          )}
          <p className="text-lg text-foreground">
            {ratingData?.averageRating?.toFixed(1) || 'N/A'} ★ · {ratingData?.totalReviews || 0} reviews
          </p>
        </div>

        {/* Contact Info */}
        <Card className="p-4 space-y-3">
          <h3 className="font-semibold text-foreground">Contact Information</h3>
          {hotelPhone && (
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-primary" />
              <a href={`tel:${hotelPhone}`} className="text-primary hover:underline">
                {hotelPhone}
              </a>
            </div>
          )}
          {hotelEmail && (
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-primary" />
              <a href={`mailto:${hotelEmail}`} className="text-primary hover:underline">
                {hotelEmail}
              </a>
            </div>
          )}
          {hotelWebsite && (
            <div className="flex items-center gap-2 text-sm">
              <Globe className="w-4 h-4 text-primary" />
              <a href={hotelWebsite} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Visit Website
              </a>
            </div>
          )}
        </Card>
      </div>

      {/* Reviews Section */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Reviews List */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-foreground mb-6">Guest Reviews</h2>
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
              <p className="text-muted-foreground mb-4">No reviews yet. Be the first to share your experience!</p>
              {user && (
                <Button className="bg-primary hover:bg-primary/90">
                  Write a Review
                </Button>
              )}
            </Card>
          )}
        </div>

        {/* Review Form Sidebar */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-4">
            {user ? (
              <ProductReviewForm
                productId={hotelId}
                productName={hotelName}
                productType="hotel"
                onSubmit={handleSubmitReview}
              />
            ) : (
              <Card className="p-6 text-center space-y-4">
                <h3 className="font-semibold text-foreground">Share Your Experience</h3>
                <p className="text-sm text-muted-foreground">
                  Log in to write a review and help other travelers
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Log In to Review
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelReviewsPage as any;
