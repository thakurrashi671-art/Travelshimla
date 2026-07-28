import React, { useState } from 'react';
import { useBookingCart } from '@/_core/hooks/useBookingCart';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { HotelSelectionModal } from './HotelSelectionModal';

interface Hotel {
  name: string;
  pricePerNight: number;
  rating?: number;
  description?: string;
}

interface BookingButtonProps {
  itineraryType: string;
  itineraryName: string;
  price: number;
  duration: string;
  description?: string;
  hotels: Hotel[];
  nights: number;
  className?: string;
}

export const BookingButton: React.FC<BookingButtonProps> = ({
  itineraryType,
  itineraryName,
  price,
  duration,
  description,
  hotels,
  nights,
  className = '',
}) => {
  const { user, isAuthenticated } = useAuth();
  const { addItinerary, isLoading } = useBookingCart();
  const [, navigate] = useLocation();
  const [isHotelModalOpen, setIsHotelModalOpen] = useState(false);
  const [isAddingItinerary, setIsAddingItinerary] = useState(false);

  const handleBooking = async () => {
    // Check authentication
    if (!isAuthenticated) {
      toast.error('Please log in to book');
      navigate('/auth');
      return;
    }

    try {
      setIsAddingItinerary(true);
      // Add itinerary to cart
      await addItinerary({
        itineraryType,
        itineraryName,
        price,
        duration,
        description,
      });

      toast.success('Itinerary added to cart!');

      // Show hotel selection modal if hotels are available
      if (hotels && hotels.length > 0) {
        setIsHotelModalOpen(true);
      } else {
        // Navigate to cart if no hotels
        navigate('/phonepe-checkout');
      }
    } catch (error) {
      toast.error('Failed to add itinerary to cart');
      console.error(error);
    } finally {
      setIsAddingItinerary(false);
    }
  };

  return (
    <>
      <Button
        onClick={handleBooking}
        disabled={isLoading || isAddingItinerary}
        className={`bg-teal-600 hover:bg-teal-700 ${className}`}
      >
        {isLoading || isAddingItinerary ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Booking...
          </>
        ) : (
          'Book Now'
        )}
      </Button>

      {/* Hotel Selection Modal */}
      <HotelSelectionModal
        isOpen={isHotelModalOpen}
        onClose={() => setIsHotelModalOpen(false)}
        hotels={hotels}
        itineraryType={itineraryType}
        nights={nights}
      />
    </>
  );
};
