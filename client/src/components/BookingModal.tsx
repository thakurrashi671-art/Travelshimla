import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { BookingCalendar } from './BookingCalendar';
import { TimeSlotSelector } from './TimeSlotSelector';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLocation } from 'wouter';

interface TimeSlot {
  id: number;
  startTime: string;
  endTime: string;
  maxCapacity: number;
  currentBookings: number;
  price: number;
  isAvailable: boolean;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  itineraryType: string;
  itineraryName: string;
}

type Step = 'calendar' | 'timeSlot' | 'review';

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  itineraryType,
  itineraryName,
}) => {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<Step>('calendar');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setStep('timeSlot');
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setStep('review');
  };

  const handleProceedToCheckout = () => {
    // Store booking details in session/context
    const bookingData = {
      itineraryType,
      itineraryName,
      selectedDate,
      selectedSlot,
    };
    sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));
    
    onClose();
    navigate('/booking-confirmation');
  };

  const handleBack = () => {
    if (step === 'timeSlot') {
      setStep('calendar');
      setSelectedDate(null);
    } else if (step === 'review') {
      setStep('timeSlot');
      setSelectedSlot(null);
    }
  };

  const getStepTitle = () => {
    switch (step) {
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
      case 'calendar':
        return 'Choose your preferred date for the tour';
      case 'timeSlot':
        return 'Select a time slot that works best for you';
      case 'review':
        return 'Review your booking details before confirming';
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
          {/* Calendar Step */}
          {step === 'calendar' && (
            <BookingCalendar
              onDateSelect={handleDateSelect}
              minDate={new Date()}
              maxDate={new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)} // 90 days from now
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
          {step === 'review' && selectedDate && selectedSlot && (
            <div className="space-y-6">
              {/* Booking Summary */}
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
                  <h3 className="font-semibold text-foreground mb-3">Time & Price</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-muted-foreground">Time</p>
                      <p className="font-semibold text-foreground">
                        {selectedSlot.startTime} - {selectedSlot.endTime}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Price per Person</p>
                      <p className="font-bold text-green-600">₹{selectedSlot.price}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-900">
                  <span className="font-semibold">✓ Available:</span> {selectedSlot.maxCapacity - selectedSlot.currentBookings} spots remaining
                </p>
              </div>

              {/* Terms */}
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-xs text-amber-900">
                  By proceeding, you agree to our booking terms and conditions. Cancellations must be made 7 days before the tour date.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex gap-3 justify-between pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={step === 'calendar' ? onClose : handleBack}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            {step === 'calendar' ? 'Cancel' : 'Back'}
          </Button>

          {step !== 'review' && (
            <Button
              disabled={
                (step === 'calendar' && !selectedDate) ||
                (step === 'timeSlot' && !selectedSlot)
              }
              onClick={() => {
                if (step === 'calendar' && selectedDate) {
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
