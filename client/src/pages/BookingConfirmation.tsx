import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, MapPin, Calendar, Clock, Users, IndianRupee, ArrowLeft, Home } from 'lucide-react';
import { toast } from 'sonner';

interface BookingDetails {
  itineraryName: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  hotelName?: string;
  numberOfGuests: number;
  totalPrice: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  confirmationCode: string;
}

export default function BookingConfirmation() {
  const [, navigate] = useLocation();
  const [bookingDetails] = useState<BookingDetails>({
    itineraryName: '7-Day Heritage & Nature',
    bookingDate: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '17:00',
    hotelName: 'The Oberoi Cecil',
    numberOfGuests: 2,
    totalPrice: 35000,
    guestName: 'John Doe',
    guestEmail: 'john@example.com',
    guestPhone: '+91 98765 43210',
    specialRequests: 'Early check-in preferred',
    confirmationCode: 'SHIMLA-1234567890-ABC123XYZ',
  });

  const handleDownloadConfirmation = () => {
    toast.success('Confirmation downloaded!');
  };

  const handleShareConfirmation = () => {
    const message = `My booking confirmation: ${bookingDetails.confirmationCode}`;
    if (navigator.share) {
      navigator.share({
        title: 'Travel Shimla Booking Confirmation',
        text: message,
      });
    } else {
      navigator.clipboard.writeText(message);
      toast.success('Confirmation code copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="text-teal-600 border-teal-600 hover:bg-teal-50"
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/itinerary/7-day-heritage')}
              className="text-teal-600 border-teal-600 hover:bg-teal-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Itinerary
            </Button>
          </div>
        </div>

        {/* Success Message */}
        <Card className="p-8 mb-6 bg-white shadow-xl">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Booking Confirmed!</h1>
            <p className="text-lg text-muted-foreground">
              Your booking has been successfully confirmed. Check your email for details.
            </p>
            <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
              <p className="text-sm text-teal-900">
                <span className="font-semibold">Confirmation Code:</span>
              </p>
              <p className="text-xl font-mono font-bold text-teal-700 mt-2">
                {bookingDetails.confirmationCode}
              </p>
            </div>
          </div>
        </Card>

        {/* Booking Details */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Itinerary Details */}
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-xl font-bold text-foreground mb-4">Itinerary Details</h2>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Destination</p>
                  <p className="font-semibold text-foreground">{bookingDetails.itineraryName}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Calendar className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-semibold text-foreground">
                    {new Date(bookingDetails.bookingDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-semibold text-foreground">
                    {bookingDetails.startTime} - {bookingDetails.endTime}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Guest & Hotel Details */}
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-xl font-bold text-foreground mb-4">Guest Information</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Guest Name</p>
                <p className="font-semibold text-foreground">{bookingDetails.guestName}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-semibold text-foreground">{bookingDetails.guestEmail}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-semibold text-foreground">{bookingDetails.guestPhone}</p>
              </div>

              {bookingDetails.hotelName && (
                <div>
                  <p className="text-sm text-muted-foreground">Hotel</p>
                  <p className="font-semibold text-foreground">{bookingDetails.hotelName}</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Pricing Summary */}
        <Card className="p-6 bg-white shadow-lg mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Pricing Summary</h2>
          <div className="space-y-3 border-b border-border pb-4 mb-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Itinerary ({bookingDetails.numberOfGuests} guests)</span>
              <span className="font-semibold">₹{bookingDetails.totalPrice}</span>
            </div>
            {bookingDetails.hotelName && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Hotel Accommodation</span>
                <span className="font-semibold">Included</span>
              </div>
            )}
          </div>
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-foreground">Total Amount</span>
            <div className="flex items-center gap-1">
              <IndianRupee className="w-6 h-6 text-green-600" />
              <span className="text-2xl font-bold text-green-600">{bookingDetails.totalPrice}</span>
            </div>
          </div>
        </Card>

        {/* Special Requests */}
        {bookingDetails.specialRequests && (
          <Card className="p-6 bg-blue-50 border border-blue-200 mb-6">
            <h3 className="font-semibold text-foreground mb-2">Special Requests</h3>
            <p className="text-foreground">{bookingDetails.specialRequests}</p>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 flex-col sm:flex-row">
          <Button
            onClick={handleDownloadConfirmation}
            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
          >
            Download Confirmation
          </Button>
          <Button
            onClick={handleShareConfirmation}
            variant="outline"
            className="flex-1 border-teal-600 text-teal-600 hover:bg-teal-50"
          >
            Share Confirmation
          </Button>
          <Button
            onClick={() => navigate('/attractions')}
            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
          >
            Explore More Tours
          </Button>
        </div>

        {/* Important Notes */}
        <Card className="p-6 bg-amber-50 border border-amber-200 mt-6">
          <h3 className="font-semibold text-amber-900 mb-3">Important Information</h3>
          <ul className="space-y-2 text-sm text-amber-900">
            <li>• A confirmation email has been sent to {bookingDetails.guestEmail}</li>
            <li>• Please arrive 15 minutes before the scheduled start time</li>
            <li>• Cancellations must be made 7 days before the booking date</li>
            <li>• For any queries, contact us at support@travelshimla.com</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
