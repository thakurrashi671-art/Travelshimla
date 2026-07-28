import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { CheckCircle, Home, FileText } from 'lucide-react';

export const PhonePeSuccess: React.FC = () => {
  const [, navigate] = useLocation();

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card className="border-green-200 bg-green-50">
        <CardContent className="pt-12 pb-12 text-center">
          <CheckCircle className="w-24 h-24 text-green-600 mx-auto mb-6" />
          
          <h1 className="text-4xl font-bold text-green-600 mb-2">Payment Successful!</h1>
          <p className="text-xl text-gray-700 mb-8">
            Your booking has been confirmed and payment received.
          </p>

          <div className="bg-white p-6 rounded-lg mb-8 text-left">
            <h2 className="text-lg font-semibold mb-4">What's Next?</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-3">✓</span>
                <span>You will receive a confirmation email with your booking details</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-3">✓</span>
                <span>Your itinerary and hotel reservations are now confirmed</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-3">✓</span>
                <span>Check your account for booking details and travel information</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => navigate('/orders')}
              className="w-full bg-teal-600 hover:bg-teal-700"
            >
              <FileText className="w-4 h-4 mr-2" />
              View My Bookings
            </Button>
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="w-full"
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>

          <p className="text-sm text-gray-600 mt-8">
            Thank you for booking with Travel Shimla!<br />
            We look forward to your visit to the Queen of the Hills.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
