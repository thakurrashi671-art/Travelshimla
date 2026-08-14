import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Star, Send, Loader } from 'lucide-react';

interface ProductReviewFormProps {
  productId: string;
  productName: string;
  productType: 'hotel' | 'tour' | 'restaurant' | 'guide' | 'transport' | 'activity';
  onSubmit: (review: {
    rating: number;
    title: string;
    description: string;
  }) => Promise<void>;
}

export const ProductReviewForm: React.FC<ProductReviewFormProps> = ({
  productId,
  productName,
  productType,
  onSubmit,
}) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    if (!title.trim()) {
      setError('Please enter a review title');
      return;
    }

    if (!description.trim()) {
      setError('Please enter a review description');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        rating,
        title: title.trim(),
        description: description.trim(),
      });
      setSuccess(true);
      setRating(0);
      setTitle('');
      setDescription('');
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 dark:from-slate-900 dark:to-slate-800 sm:p-6">
      <h3 className="mb-2 text-lg font-bold text-foreground sm:mb-4 sm:text-xl">Share Your Experience</h3>
      <p className="mb-5 text-sm text-muted-foreground sm:mb-6">
        Help other travelers by sharing your review of {productName}
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
        {/* Rating Stars */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            How would you rate your experience?
          </label>
          <div className="flex flex-wrap gap-1.5 sm:gap-2" role="radiogroup" aria-label="Review rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`${star} star${star === 1 ? '' : 's'}`}
                aria-checked={rating === star}
                className="flex min-h-11 min-w-11 items-center justify-center rounded-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Star
                  className={`h-7 w-7 sm:h-8 sm:w-8 ${
                    star <= (hoverRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  } transition-colors`}
                />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-sm text-muted-foreground mt-2">
              {rating === 1 && 'Poor'}
              {rating === 2 && 'Fair'}
              {rating === 3 && 'Good'}
              {rating === 4 && 'Very Good'}
              {rating === 5 && 'Excellent'}
            </p>
          )}
        </div>

        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-foreground mb-2">
            Review Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Summarize your experience in a few words"
            className="min-h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary sm:px-4 sm:text-base"
            maxLength={255}
          />
          <p className="text-xs text-muted-foreground mt-1">{title.length}/255</p>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-foreground mb-2">
            Your Review
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Share details about your experience, what you liked, what could be improved, etc."
            className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary sm:px-4 sm:text-base"
            rows={5}
            maxLength={2000}
          />
          <p className="text-xs text-muted-foreground mt-1">{description.length}/2000</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="p-3 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-lg text-sm">
            ✓ Thank you! Your review has been submitted and will appear after moderation.
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary py-2 font-semibold text-white transition-all duration-200 hover:bg-primary/90"
        >
          {isSubmitting ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Submit Review
            </>
          )}
        </Button>
      </form>
    </Card>
  );
};

export default ProductReviewForm;
