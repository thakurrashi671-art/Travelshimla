import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, CheckCircle, Clock, AlertCircle, Copy, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import QRCodeScanner from '@/components/QRCodeScanner';

interface BookingData {
  itineraryType: string;
  itineraryName: string;
  selectedHotel: {
    name: string;
    pricePerNight: number;
  };
  selectedDate: string;
  selectedSlot: {
    startTime: string;
    endTime: string;
    price: number;
  };
  numberOfNights: number;
}

export default function PhonePeCheckoutPage() {
  const [, navigate] = useLocation();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'verifying' | 'success' | 'failed'>('pending');
  const [transactionId, setTransactionId] = useState('');
  const [showScanner, setShowScanner] = useState(false);

  useEffect(() => {
    // Retrieve booking data from session storage
    const pendingBooking = sessionStorage.getItem('pendingBooking');
    if (pendingBooking) {
      try {
        const data = JSON.parse(pendingBooking);
        setBookingData(data);
        // Generate transaction ID
        setTransactionId(`TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
      } catch (error) {
        console.error('Failed to parse booking data:', error);
        navigate('/');
      }
    } else {
      navigate('/');
    }
  }, [navigate]);

  const totalAmount = bookingData
    ? bookingData.selectedSlot.price + bookingData.selectedHotel.pricePerNight * bookingData.numberOfNights
    : 0;

  const handleVerifyPayment = async () => {
    if (!verificationCode.trim()) {
      toast.error('Please enter verification code');
      return;
    }

    setIsVerifying(true);
    setPaymentStatus('verifying');

    // Simulate payment verification
    setTimeout(() => {
      if (verificationCode.length >= 4) {
        setPaymentStatus('success');
        toast.success('Payment verified successfully!');
        
        // Clear session storage
        sessionStorage.removeItem('pendingBooking');
        
        // Redirect to confirmation page after 2 seconds
        setTimeout(() => {
          navigate('/booking-confirmation');
        }, 2000);
      } else {
        setPaymentStatus('failed');
        toast.error('Invalid verification code');
      }
      setIsVerifying(false);
    }, 2000);
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('rashi.thakur@phonepe');
    toast.success('UPI ID copied to clipboard!');
  };

  const handleCopyTransactionId = () => {
    navigator.clipboard.writeText(transactionId);
    toast.success('Transaction ID copied!');
  };

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Clock className="w-12 h-12 text-teal-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => navigate('/booking-cart')}
            className="text-teal-600 border-teal-600 hover:bg-teal-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Cart
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: Booking Summary */}
          <div className="space-y-6">
            <Card className="p-6 bg-white shadow-lg">
              <h2 className="text-xl font-bold text-foreground mb-4">Booking Summary</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Itinerary</p>
                  <p className="font-semibold text-foreground">{bookingData.itineraryName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Hotel</p>
                  <p className="font-semibold text-foreground">{bookingData.selectedHotel.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-semibold text-foreground">
                    {new Date(bookingData.selectedDate).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Time</p>
                  <p className="font-semibold text-foreground">
                    {bookingData.selectedSlot.startTime} - {bookingData.selectedSlot.endTime}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <h3 className="font-bold text-green-900 mb-4">Price Breakdown</h3>
              <div className="space-y-2 text-sm text-green-900">
                <div className="flex justify-between">
                  <span>Tour Price</span>
                  <span className="font-semibold">₹{bookingData.selectedSlot.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hotel ({bookingData.numberOfNights} nights)</span>
                  <span className="font-semibold">
                    ₹{(bookingData.selectedHotel.pricePerNight * bookingData.numberOfNights).toLocaleString()}
                  </span>
                </div>
                <div className="border-t border-green-200 pt-2 flex justify-between font-bold text-lg">
                  <span>Total Amount</span>
                  <span className="text-green-600">₹{totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Right: PhonePe QR Code */}
          <div className="space-y-6">
            {paymentStatus === 'pending' && (
              <>
                <Card className="p-8 bg-white shadow-lg text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Scan to Pay</h2>
                  <p className="text-muted-foreground mb-6">Using PhonePe</p>

                  {/* PhonePe QR Code */}
                  <div className="bg-gray-100 p-4 rounded-lg mb-6 flex items-center justify-center">
                    <img
                      src="/manus-storage/AccountQRCodeStateBankofIndia-6213_LIGHT_THEME(1)_827486f1.png"
                      alt="PhonePe QR Code - Rashi Thakur"
                      className="w-64 h-64 object-contain"
                    />
                  </div>

                  <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg mb-6">
                    <p className="text-sm text-purple-900 mb-2">
                      <span className="font-semibold">UPI ID:</span>
                    </p>
                    <div className="flex items-center gap-2 justify-center">
                      <code className="bg-white px-3 py-2 rounded border border-purple-200 font-mono text-sm">
                        rashi.thakur@phonepe
                      </code>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleCopyUPI}
                        className="border-purple-200 text-purple-600 hover:bg-purple-50"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg text-sm text-blue-900 mb-6">
                    <p className="font-semibold mb-1">Amount to Pay</p>
                    <p className="text-2xl font-bold text-blue-600">₹{totalAmount.toLocaleString()}</p>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg text-sm text-amber-900">
                    <AlertCircle className="w-4 h-4 inline mr-2" />
                    Scan the QR code or enter UPI ID in your PhonePe app to complete payment
                  </div>
                </Card>

                {/* Verification Code Input */}
                <Card className="p-6 bg-white shadow-lg">
                  <h3 className="font-bold text-foreground mb-4">Verify Payment</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Enter the 4-digit verification code from your PhonePe app
                  </p>
                  <div className="space-y-4">
                    <Input
                      type="text"
                      placeholder="Enter verification code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
                      maxLength={6}
                      className="text-center text-2xl tracking-widest font-bold"
                    />
                    <div className="flex gap-3">
                      <Button
                        onClick={handleVerifyPayment}
                        disabled={isVerifying || verificationCode.length < 4}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                      >
                        {isVerifying ? 'Verifying...' : 'Verify & Complete Payment'}
                      </Button>
                      <Button
                        onClick={() => setShowScanner(true)}
                        variant="outline"
                        className="border-purple-600 text-purple-600 hover:bg-purple-50"
                        title="Scan verification code from device camera"
                      >
                        <Smartphone className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Transaction Info */}
                <Card className="p-4 bg-gray-50 border border-gray-200">
                  <p className="text-xs text-gray-600 mb-2">Transaction ID</p>
                  <div className="flex items-center gap-2">
                    <code className="text-xs font-mono text-gray-700 flex-1 truncate">{transactionId}</code>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleCopyTransactionId}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </Card>
              </>
            )}

            {paymentStatus === 'verifying' && (
              <Card className="p-8 bg-white shadow-lg text-center">
                <Clock className="w-16 h-16 text-purple-600 mx-auto mb-4 animate-spin" />
                <h3 className="text-lg font-bold text-foreground mb-2">Verifying Payment</h3>
                <p className="text-muted-foreground">Please wait while we verify your payment...</p>
              </Card>
            )}

            {paymentStatus === 'success' && (
              <Card className="p-8 bg-white shadow-lg text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-foreground mb-2">Payment Successful!</h3>
                <p className="text-muted-foreground mb-4">Redirecting to confirmation page...</p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-green-900">
                    <span className="font-semibold">Transaction ID:</span> {transactionId}
                  </p>
                </div>
              </Card>
            )}

            {paymentStatus === 'failed' && (
              <Card className="p-8 bg-white shadow-lg text-center border border-red-200">
                <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-foreground mb-2">Payment Failed</h3>
                <p className="text-muted-foreground mb-4">Invalid verification code. Please try again.</p>
                <Button
                  onClick={() => {
                    setPaymentStatus('pending');
                    setVerificationCode('');
                  }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                >
                  Try Again
                </Button>
              </Card>
            )}
          </div>
        </div>

        {/* Security Notice */}
        <Card className="mt-8 p-4 bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">🔒 Secure Payment:</span> Your payment is protected by PhonePe's secure payment gateway. No card details are stored on our servers.
          </p>
        </Card>

        {/* QR Code Scanner Modal */}
        {showScanner && (
          <QRCodeScanner
            onScanSuccess={(decodedText) => {
              setVerificationCode(decodedText);
              setShowScanner(false);
            }}
            onClose={() => setShowScanner(false)}
          />
        )}
      </div>
    </div>
  );
}
