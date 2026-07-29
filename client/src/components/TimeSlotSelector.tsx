import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Users, IndianRupee } from 'lucide-react';
import { trpc } from '@/lib/trpc';

interface TimeSlot {
  id: number;
  startTime: string;
  endTime: string;
  maxCapacity: number;
  currentBookings: number;
  price: number;
  isAvailable: boolean;
}

interface TimeSlotSelectorProps {
  itineraryType: string;
  selectedDate: Date;
  onSlotSelect: (slot: TimeSlot) => void;
}

export const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({
  itineraryType,
  selectedDate,
  onSlotSelect,
}) => {
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock time slots - in production, fetch from backend
  useEffect(() => {
    setIsLoading(true);
    // Simulate API call
    const mockSlots: TimeSlot[] = [
      {
        id: 1,
        startTime: '06:00',
        endTime: '14:00',
        maxCapacity: 10,
        currentBookings: 3,
        price: 5000,
        isAvailable: true,
      },
      {
        id: 2,
        startTime: '09:00',
        endTime: '17:00',
        maxCapacity: 15,
        currentBookings: 8,
        price: 6000,
        isAvailable: true,
      },
      {
        id: 3,
        startTime: '14:00',
        endTime: '22:00',
        maxCapacity: 12,
        currentBookings: 12,
        price: 5500,
        isAvailable: false,
      },
    ];
    setTimeout(() => {
      setSlots(mockSlots);
      setIsLoading(false);
    }, 500);
  }, [selectedDate, itineraryType]);

  const handleSlotSelect = (slot: TimeSlot) => {
    if (slot.isAvailable) {
      setSelectedSlot(slot);
      onSlotSelect(slot);
    }
  };

  const getAvailabilityPercentage = (slot: TimeSlot) => {
    return Math.round(((slot.maxCapacity - slot.currentBookings) / slot.maxCapacity) * 100);
  };

  if (isLoading) {
    return (
      <Card className="p-6 bg-white">
        <div className="flex items-center justify-center h-40">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-2"></div>
            <p className="text-muted-foreground">Loading available slots...</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 bg-white shadow-lg">
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-foreground">Available Time Slots</h3>
        <p className="text-sm text-muted-foreground">
          {selectedDate.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </p>

        {slots.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No slots available for this date</p>
          </div>
        ) : (
          <div className="space-y-3">
            {slots.map((slot) => (
              <button
                key={slot.id}
                onClick={() => handleSlotSelect(slot)}
                disabled={!slot.isAvailable}
                className={`
                  w-full p-4 rounded-lg border-2 transition-all duration-200
                  ${
                    selectedSlot?.id === slot.id
                      ? 'border-teal-600 bg-teal-50'
                      : slot.isAvailable
                      ? 'border-border hover:border-teal-400 bg-background'
                      : 'border-muted bg-muted/50 cursor-not-allowed opacity-50'
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Time */}
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-teal-600" />
                      <div className="text-left">
                        <p className="font-semibold text-foreground">
                          {slot.startTime} - {slot.endTime}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {Math.abs(
                            parseInt(slot.endTime.split(':')[0]) -
                              parseInt(slot.startTime.split(':')[0])
                          )}{' '}
                          hours
                        </p>
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-600" />
                      <div className="text-left">
                        <p className="font-semibold text-foreground">
                          {slot.maxCapacity - slot.currentBookings} spots
                        </p>
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500"
                            style={{
                              width: `${getAvailabilityPercentage(slot)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 ml-auto">
                      <IndianRupee className="w-5 h-5 text-green-600" />
                      <div className="text-right">
                        <p className="font-bold text-foreground">₹{slot.price}</p>
                        <p className="text-xs text-muted-foreground">per person</p>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  {!slot.isAvailable && (
                    <div className="ml-4 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                      Full
                    </div>
                  )}
                  {slot.isAvailable && selectedSlot?.id === slot.id && (
                    <div className="ml-4 px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold">
                      Selected
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {selectedSlot && (
          <div className="mt-6 p-4 bg-teal-50 rounded-lg border border-teal-200">
            <p className="text-sm text-teal-900">
              <span className="font-semibold">Selected Slot:</span> {selectedSlot.startTime} -{' '}
              {selectedSlot.endTime} (₹{selectedSlot.price})
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};
