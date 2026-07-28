import React from 'react';
import { useBookingCart } from '@/_core/hooks/useBookingCart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2 } from 'lucide-react';
import { useLocation } from 'wouter';

export const BookingCartSummary: React.FC = () => {
  const { cart, isLoading, removeItinerary, removeHotel } = useBookingCart();
  const [, navigate] = useLocation();

  if (cart.itineraries.length === 0 && cart.hotels.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-gray-500">Your booking cart is empty</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Itineraries */}
      {cart.itineraries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Itineraries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {cart.itineraries.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b pb-3 last:border-b-0">
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.itineraryName}</h4>
                    <p className="text-sm text-gray-600">{item.duration}</p>
                    <p className="text-sm font-semibold text-teal-600">₹{item.price.toLocaleString()}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItinerary(item.id)}
                    disabled={isLoading}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Hotels */}
      {cart.hotels.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Hotels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {cart.hotels.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b pb-3 last:border-b-0">
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.hotelName}</h4>
                    <p className="text-sm text-gray-600">
                      ₹{item.pricePerNight.toLocaleString()} × {item.nights} night{item.nights > 1 ? 's' : ''}
                    </p>
                    <p className="text-sm font-semibold text-teal-600">₹{item.totalPrice.toLocaleString()}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeHotel(item.id)}
                    disabled={isLoading}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Total and Checkout */}
      <Card className="border-2 border-teal-200 bg-teal-50">
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-lg font-semibold">
              <span>Total Amount:</span>
              <span className="text-teal-600">₹{cart.totalPrice.toLocaleString()}</span>
            </div>
            <Button
              onClick={() => navigate('/phonepe-checkout')}
              className="w-full bg-teal-600 hover:bg-teal-700"
              disabled={isLoading || (cart.itineraries.length === 0 && cart.hotels.length === 0)}
            >
              Proceed to Checkout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
