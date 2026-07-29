import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { BookingModal } from './BookingModal';
import { Calendar } from 'lucide-react';

interface BookNowButtonProps {
  itineraryType: string;
  itineraryName: string;
  className?: string;
}

export const BookNowButton: React.FC<BookNowButtonProps> = ({
  itineraryType,
  itineraryName,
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

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        itineraryType={itineraryType}
        itineraryName={itineraryName}
      />
    </>
  );
};
