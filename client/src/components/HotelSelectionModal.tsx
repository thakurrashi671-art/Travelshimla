import React, { useState } from 'react';
import { useBookingCart } from '@/_core/hooks/useBookingCart';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface Hotel {
  name: string;
  pricePerNight: number;
  rating?: number;
  description?: string;
}

interface HotelSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotels: Hotel[];
  itineraryType: string;
  nights: number;
}

export const HotelSelectionModal: React.FC<HotelSelectionModalProps> = ({
  isOpen,
  onClose,
  hotels,
  itineraryType,
  nights,
}) => {
  const { addHotel, isLoading } = useBookingCart();
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  const handleSelectHotel = async (hotel: Hotel) => {
    try {
      await addHotel({
        hotelName: hotel.name,
        pricePerNight: hotel.pricePerNight,
        nights: nights,
        itineraryType: itineraryType,
        totalPrice: hotel.pricePerNight * nights,
      });
      toast.success(`${hotel.name} added to cart!`);
      onClose();
      setSelectedHotel(null);
    } catch (error) {
      toast.error('Failed to add hotel to cart');
      console.error(error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Select Your Hotel</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
          {hotels.map((hotel, index) => (
            <Card
              key={index}
              className={`cursor-pointer transition-all ${
                selectedHotel?.name === hotel.name
                  ? 'border-teal-500 border-2 bg-teal-50'
                  : 'hover:border-teal-300'
              }`}
              onClick={() => setSelectedHotel(hotel)}
            >
              <CardContent className="pt-4">
                <h3 className="font-semibold text-lg mb-2">{hotel.name}</h3>
                {hotel.rating && (
                  <p className="text-sm text-yellow-600 mb-2">★ {hotel.rating}/5</p>
                )}
                {hotel.description && (
                  <p className="text-sm text-gray-600 mb-3">{hotel.description}</p>
                )}
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="text-gray-600">Price per night:</span>
                    <span className="font-semibold ml-2">₹{hotel.pricePerNight.toLocaleString()}</span>
                  </p>
                  <p className="text-sm">
                    <span className="text-gray-600">Total ({nights} nights):</span>
                    <span className="font-semibold ml-2 text-teal-600">
                      ₹{(hotel.pricePerNight * nights).toLocaleString()}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-3 justify-end mt-6">
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            onClick={() => selectedHotel && handleSelectHotel(selectedHotel)}
            disabled={!selectedHotel || isLoading}
            className="bg-teal-600 hover:bg-teal-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Adding...
              </>
            ) : (
              'Add to Cart'
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
