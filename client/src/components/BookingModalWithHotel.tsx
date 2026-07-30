import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookingCalendar } from './BookingCalendar';
import { TimeSlotSelector } from './TimeSlotSelector';
import { GuestSelector } from './GuestSelector';
import { ChevronRight, ChevronLeft, Star, Check } from 'lucide-react';
import { useLocation } from 'wouter';
import { calculateTotalCost, formatCurrency, getPricingSummary } from '@/lib/pricingUtils';

interface TimeSlot {
  id: number;
  startTime: string;
  endTime: string;
  maxCapacity: number;
  currentBookings: number;
  price: number;
  isAvailable: boolean;
}

interface Hotel {
  id: string;
  name: string;
  stars: number;
  roomType: string;
  pricePerNight: number;
  description: string;
  amenities: string[];
}

interface BookingModalWithHotelProps {
  isOpen: boolean;
  onClose: () => void;
  itineraryType: string;
  itineraryName: string;
  hotels: Hotel[];
  numberOfNights?: number;
}

type Step = 'guests' | 'hotel' | 'calendar' | 'timeSlot' | 'review';

export const BookingModalWithHotel: React.FC<BookingModalWithHotelProps> = ({
  isOpen,
  onClose,
  itineraryType,
  itineraryName,
  hotels,
  numberOfNights = 3,
}) => {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<Step>('guests');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const handleHotelSelect = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setStep('calendar');
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setStep('timeSlot');
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setStep('review');
  };

  const handleProceedToCheckout = () => {
    const bookingData = {
      itineraryType,
      itineraryName,
      selectedHotel,
      selectedDate,
      selectedSlot,
      numberOfNights,
      adults,
      children,
    };
    sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));
    
    onClose();
    navigate('/streamlined-checkout');
  };

  const handleBack = () => {
    if (step === 'calendar') {
      setStep('hotel');
      setSelectedHotel(null);
    } else if (step === 'timeSlot') {
      setStep('calendar');
      setSelectedDate(null);
    } else if (step === 'review') {
      setStep('timeSlot');
      setSelectedSlot(null);
    }
  };

  const getStepTitle = () => {
    switch (step) {
      case 'guests':
        return 'Select Guests';
      case 'hotel':
        return 'Select Hotel';
      case 'calendar':
        return 'Select Date';
      case 'timeSlot':
        return 'Choose Time Slot';
      case 'review':
        return 'Review Booking';
      default:
        return 'Book Your Tour';
    }
  };

  const getStepDescription = () => {
    switch (step) {
      case 'guests':
        return 'How many people will be traveling?';
      case 'hotel':
        return 'Choose your preferred accommodation';
      case 'calendar':
        return 'Choose your preferred date for the tour';
      case 'timeSlot':
        return 'Select a time slot that works best for you';
      case 'review':
        return 'Review your complete booking details';
      default:
        return '';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{getStepTitle()}</DialogTitle>
          <DialogDescription>{getStepDescription()}</DialogDescription>
        </DialogHeader>

        <div className="py-6">
          {/* Guest Selection Step */}
          {step === 'guests' && (
            <GuestSelector
              adults={adults}
              children={children}
              onAdultsChange={setAdults}
              onChildrenChange={setChildren}
              onNext={() => setStep('hotel')}
            />
          )}

          {/* Hotel Selection Step */}
          {step === 'hotel' && (
            <div className="grid gap-4">
              {hotels.map((hotel) => (
                <Card
                  key={hotel.id}
                  className={`p-4 cursor-pointer transition-all border-2 ${
                    selectedHotel?.id === hotel.id
                      ? 'border-teal-600 bg-teal-50'
                      : 'border-border hover:border-teal-400'
                  }`}
                  onClick={() => handleHotelSelect(hotel)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{hotel.name}</h3>
                      <p className="text-sm text-muted-foreground">{hotel.roomType}</p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < hotel.stars
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-400'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">{hotel.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="text-lg font-bold text-teal-600">
                      ₹{hotel.pricePerNight.toLocaleString()}/night
                    </div>
                    {selectedHotel?.id === hotel.id && (
                      <Check className="w-5 h-5 text-teal-600" />
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Calendar Step */}
          {step === 'calendar' && selectedHotel && (
            <BookingCalendar
              onDateSelect={handleDateSelect}
              minDate={new Date()}
              maxDate={new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)}
            />
          )}

          {/* Time Slot Step */}
          {step === 'timeSlot' && selectedDate && (
            <TimeSlotSelector
              itineraryType={itineraryType}
              selectedDate={selectedDate}
              onSlotSelect={handleSlotSelect}
            />
          )}

          {/* Review Step */}
          {step === 'review' && selectedDate && selectedSlot && selectedHotel && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-teal-50 rounded-lg border border-teal-200">
                  <h3 className="font-semibold text-foreground mb-3">Tour Details</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-muted-foreground">Tour</p>
                      <p className="font-semibold text-foreground">{itineraryName}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="font-semibold text-foreground">
                        {selectedDate.toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-foreground mb-3">Hotel & Time</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-muted-foreground">Hotel</p>
                      <p className="font-semibold text-foreground">{selectedHotel.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Time</p>
                      <p className="font-semibold text-foreground">
                        {selectedSlot.startTime} - {selectedSlot.endTime}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-900">
                  <span className="font-semibold">✓ Available:</span> {selectedSlot.maxCapacity - selectedSlot.currentBookings} spots remaining
                </p>
              </div>

              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h3 className="font-semibold text-amber-900 mb-2">Pricing Breakdown</h3>
                <div className="space-y-2 text-sm text-amber-900">
                  <div className="flex justify-between">
                    <span>Adults ({adults})</span>
                    <span className="font-semibold">{formatCurrency(calculateTotalCost(adults, 0, selectedHotel.pricePerNight, numberOfNights).adultCost)}</span>
                  </div>
                  {children > 0 && (
                    <div className="flex justify-between">
                      <span>Children ({children}) - 50% off</span>
                      <span className="font-semibold">{formatCurrency(calculateTotalCost(0, children, selectedHotel.pricePerNight, numberOfNights).childCost)}</span>
                    </div>
                  )}
                  <div className="border-t border-amber-200 pt-2 flex justify-between font-bold">
                    <span>Total ({adults + children} guests)</span>
                    <span>{formatCurrency(calculateTotalCost(adults, children, selectedHotel.pricePerNight, numberOfNights).totalCost)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex gap-3 justify-between pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={step === 'hotel' ? onClose : handleBack}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            {step === 'hotel' ? 'Cancel' : 'Back'}
          </Button>

          {step !== 'review' && (
            <Button
              disabled={
                (step === 'hotel' && !selectedHotel) ||
                (step === 'calendar' && !selectedDate) ||
                (step === 'timeSlot' && !selectedSlot)
              }
              onClick={() => {
                if (step === 'hotel' && selectedHotel) {
                  setStep('calendar');
                } else if (step === 'calendar' && selectedDate) {
                  setStep('timeSlot');
                } else if (step === 'timeSlot' && selectedSlot) {
                  setStep('review');
                }
              }}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}

          {step === 'review' && (
            <Button
              onClick={handleProceedToCheckout}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white"
            >
              Proceed to Checkout
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
