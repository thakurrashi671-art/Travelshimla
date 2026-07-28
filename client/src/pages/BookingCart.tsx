import React from 'react';
import { useBookingCart } from '@/_core/hooks/useBookingCart';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, ArrowLeft, ShoppingCart } from 'lucide-react';
import { BookingCartSummary } from '@/components/BookingCartSummary';

export const BookingCartPage: React.FC = () => {
  const { cart, removeItinerary, removeHotel, isLoading } = useBookingCart();
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <h1 className="text-2xl font-bold mb-4">Please Log In</h1>
        <p className="text-gray-600 mb-6">You need to be logged in to view your booking cart</p>
        <Button onClick={() => navigate('/auth')} className="bg-teal-600 hover:bg-teal-700">
          Go to Login
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 mt-20">
      <div className="mb-6 flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>
      </div>

      <h1 className="text-4xl font-bold mb-8">Your Booking Cart</h1>

      {cart.itineraries.length === 0 && cart.hotels.length === 0 ? (
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Start by selecting an itinerary and hotel to book your trip</p>
            <Button
              onClick={() => navigate('/#itineraries')}
              className="bg-teal-600 hover:bg-teal-700"
            >
              Browse Itineraries
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {/* Itineraries */}
            {cart.itineraries.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Selected Itineraries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cart.itineraries.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between border-b pb-4 last:border-b-0"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{item.itineraryName}</h3>
                          <p className="text-sm text-gray-600">{item.duration}</p>
                          {item.description && (
                            <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                          )}
                          <p className="text-lg font-bold text-teal-600 mt-2">
                            ₹{item.price.toLocaleString()}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItinerary(item.id)}
                          disabled={isLoading}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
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
                  <CardTitle>Selected Hotels</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cart.hotels.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between border-b pb-4 last:border-b-0"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{item.hotelName}</h3>
                          <p className="text-sm text-gray-600">
                            ₹{item.pricePerNight.toLocaleString()} × {item.nights} night
                            {item.nights > 1 ? 's' : ''}
                          </p>
                          <p className="text-lg font-bold text-teal-600 mt-2">
                            ₹{item.totalPrice.toLocaleString()}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeHotel(item.id)}
                          disabled={isLoading}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingCartSummary />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
