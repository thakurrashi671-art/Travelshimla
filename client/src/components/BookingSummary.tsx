import React from 'react';
import { Card } from '@/components/ui/card';
import { formatCurrency } from '@/lib/pricingUtils';
import { Calendar, Users, MapPin, DollarSign, Check } from 'lucide-react';

interface BookingSummaryProps {
  itineraryName: string;
  hotelName: string;
  hotelStars: number;
  checkInDate: Date;
  checkOutDate: Date;
  adults: number;
  children: number;
  roomType: string;
  adultCost: number;
  childCost: number;
  packageCost: number;
  hotelCost: number;
  totalCost: number;
  numberOfNights: number;
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  itineraryName,
  hotelName,
  hotelStars,
  checkInDate,
  checkOutDate,
  adults,
  children,
  roomType,
  adultCost,
  childCost,
  packageCost,
  hotelCost,
  totalCost,
  numberOfNights,
}) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const totalGuests = adults + children;

  return (
    <div className="space-y-4">
      {/* Itinerary & Hotel Card */}
      <Card className="p-6 border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm text-muted-foreground font-medium">Tour Package</h3>
            <p className="text-2xl font-bold text-teal-700">{itineraryName}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm text-muted-foreground font-medium mb-2">Hotel</h4>
              <div className="space-y-1">
                <p className="font-semibold text-foreground">{hotelName}</p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${
                        i < hotelStars ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">{roomType}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm text-muted-foreground font-medium mb-2">Duration</h4>
              <p className="font-semibold text-foreground">{numberOfNights} nights</p>
              <p className="text-xs text-muted-foreground">{numberOfNights + 1} days</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Travel Dates Card */}
      <Card className="p-4 border border-border">
        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-teal-600 mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-2">Travel Dates</h4>
            <div className="space-y-1 text-sm">
              <p>
                <span className="text-muted-foreground">Check-in:</span>{' '}
                <span className="font-medium">{formatDate(checkInDate)}</span>
              </p>
              <p>
                <span className="text-muted-foreground">Check-out:</span>{' '}
                <span className="font-medium">{formatDate(checkOutDate)}</span>
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Guest Breakdown Card */}
      <Card className="p-4 border border-border">
        <div className="flex items-start gap-3">
          <Users className="w-5 h-5 text-teal-600 mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-2">Guests</h4>
            <div className="space-y-1 text-sm">
              <p>
                <span className="text-muted-foreground">Adults:</span>{' '}
                <span className="font-medium">{adults}</span>
              </p>
              {children > 0 && (
                <p>
                  <span className="text-muted-foreground">Children:</span>{' '}
                  <span className="font-medium">{children}</span>
                </p>
              )}
              <p className="text-teal-600 font-semibold mt-2">Total: {totalGuests} guest{totalGuests !== 1 ? 's' : ''}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Pricing Breakdown Card */}
      <Card className="p-4 border border-border bg-amber-50">
        <div className="flex items-start gap-3">
          <DollarSign className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-semibold text-amber-900 mb-3">Price Breakdown</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-amber-900">
                <span>Hotel ({numberOfNights} nights)</span>
                <span className="font-medium">{formatCurrency(hotelCost)}</span>
              </div>
              <div className="flex justify-between text-amber-900">
                <span>Tour Package</span>
                <span className="font-medium">{formatCurrency(packageCost)}</span>
              </div>
              {adults > 0 && (
                <div className="flex justify-between text-amber-900 text-xs">
                  <span className="ml-4">Adults ({adults})</span>
                  <span>{formatCurrency(adultCost)}</span>
                </div>
              )}
              {children > 0 && (
                <div className="flex justify-between text-amber-900 text-xs">
                  <span className="ml-4">Children ({children}) - 50% off</span>
                  <span>{formatCurrency(childCost)}</span>
                </div>
              )}
              <div className="border-t border-amber-200 pt-2 flex justify-between font-bold text-amber-900">
                <span>Total Amount</span>
                <span className="text-lg">{formatCurrency(totalCost)}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Confirmation Badge */}
      <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
        <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
        <div>
          <p className="font-semibold text-green-900">Booking Details Confirmed</p>
          <p className="text-sm text-green-800 mt-1">
            Please proceed with payment to complete your reservation.
          </p>
        </div>
      </div>
    </div>
  );
};
