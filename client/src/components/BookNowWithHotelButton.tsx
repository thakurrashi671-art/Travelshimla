import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { BookingModalWithHotel } from './BookingModalWithHotel';
import { Calendar } from 'lucide-react';

interface Hotel {
  id: string;
  name: string;
  stars: number;
  roomType: string;
  pricePerNight: number;
  description: string;
  amenities: string[];
}

interface BookNowWithHotelButtonProps {
  itineraryType: string;
  itineraryName: string;
  hotels: Hotel[];
  numberOfNights?: number;
  className?: string;
}

export const BookNowWithHotelButton: React.FC<BookNowWithHotelButtonProps> = ({
  itineraryType,
  itineraryName,
  hotels,
  numberOfNights = 3,
  className,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsModalOpen(true)}
        className={`flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white ${className}`}
      >
        <Calendar className="w-4 h-4" />
        Book Now
      </Button>

      <BookingModalWithHotel
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        itineraryType={itineraryType}
        itineraryName={itineraryName}
        hotels={hotels}
        numberOfNights={numberOfNights}
      />
    </>
  );
};
