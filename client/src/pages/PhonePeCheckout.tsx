import React, { useState, useEffect } from 'react';
import { useBookingCart } from '@/_core/hooks/useBookingCart';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export const PhonePeCheckout: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { cart, clearCart } = useBookingCart();
  const [, navigate] = useLocation();
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'completed' | 'failed'>('pending');
  const [verificationCode, setVerificationCode] = useState('');
  const [paymentId, setPaymentId] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // tRPC mutations
  const createPaymentMutation = trpc.phonePePayment.createPayment.useMutation();
  const verifyPaymentMutation = trpc.phonePePayment.verifyPayment.useMutation();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.totalPrice === 0) {
      navigate('/cart');
    }
  }, [cart.totalPrice, navigate]);

  const handleInitiatePayment = async () => {
    try {
      setIsProcessing(true);
      const result = await createPaymentMutation.mutateAsync({
        amount: cart.totalPrice,
        itineraryCartIds: cart.itineraries.map(i => i.id),
        hotelCartIds: cart.hotels.map(h => h.id),
      });

      if (result.paymentId) {
        setPaymentId(result.paymentId);
        setPaymentStatus('pending');
      }
    } catch (error) {
      console.error('Failed to create payment:', error);
      setPaymentStatus('failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleVerifyPayment = async () => {
    if (!paymentId || !verificationCode.trim()) {
      alert('Please enter the verification code');
      return;
    }

    try {
      setIsProcessing(true);
      await verifyPaymentMutation.mutateAsync({
        paymentId,
        verificationCode: verificationCode.trim(),
      });

      setPaymentStatus('completed');
      // Clear cart after successful payment
      await clearCart();
      // Redirect to success page after 2 seconds
      setTimeout(() => {
        navigate('/phonepe-success', { state: { paymentId } });
      }, 2000);
    } catch (error) {
      console.error('Failed to verify payment:', error);
      setPaymentStatus('failed');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-gray-500">Please log in to proceed with checkout</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">PhonePe Payment Checkout</h1>

      {/* Order Summary */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {cart.itineraries.map(item => (
              <div key={item.id} className="flex justify-between">
                <span>{item.itineraryName}</span>
                <span className="font-semibold">₹{item.price.toLocaleString()}</span>
              </div>
            ))}
            {cart.hotels.map(item => (
              <div key={item.id} className="flex justify-between">
                <span>{item.hotelName} ({item.nights} nights)</span>
                <span className="font-semibold">₹{item.totalPrice.toLocaleString()}</span>
              </div>
            ))}
            <div className="border-t pt-2 flex justify-between text-lg font-bold">
              <span>Total Amount:</span>
              <span className="text-teal-600">₹{cart.totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Instructions */}
      {paymentStatus === 'pending' && !paymentId && (
        <Card className="mb-6 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg">Payment Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Click "Initiate Payment" to generate your PhonePe QR code</li>
              <li>Scan the QR code with your PhonePe app</li>
              <li>Complete the payment in PhonePe</li>
              <li>Enter the verification code shown after payment</li>
            </ol>
            <Button
              onClick={handleInitiatePayment}
              disabled={isProcessing}
              className="w-full mt-4 bg-purple-600 hover:bg-purple-700"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Initiating...
                </>
              ) : (
                'Initiate Payment'
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* QR Code Display */}
      {paymentId && paymentStatus === 'pending' && (
        <Card className="mb-6 border-purple-200 bg-purple-50">
          <CardHeader>
            <CardTitle className="text-lg">Scan to Pay</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="bg-white p-4 rounded-lg inline-block mb-4">
              <div className="w-64 h-64 bg-gray-100 rounded flex items-center justify-center">
                {/* QR Code Placeholder - In production, display actual QR code image */}
                <div className="text-center">
                  <p className="text-gray-600 mb-2">PhonePe QR Code</p>
                  <p className="text-sm text-gray-500">Payment ID: {paymentId}</p>
                  <p className="text-sm text-gray-500 mt-2">Amount: ₹{cart.totalPrice.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Scan this QR code with your PhonePe app to complete the payment
            </p>

            {/* Verification Code Input */}
            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">
                Enter Verification Code
              </label>
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="Enter the code shown in PhonePe"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                disabled={isProcessing}
              />
              <Button
                onClick={handleVerifyPayment}
                disabled={isProcessing || !verificationCode.trim()}
                className="w-full mt-4 bg-green-600 hover:bg-green-700"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  'Verify & Complete Payment'
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Success Status */}
      {paymentStatus === 'completed' && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h2>
              <p className="text-gray-600">Your booking has been confirmed. Redirecting...</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error Status */}
      {paymentStatus === 'failed' && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-red-600 mb-2">Payment Failed</h2>
              <p className="text-gray-600 mb-4">Please try again or contact support</p>
              <Button
                onClick={() => {
                  setPaymentStatus('pending');
                  setPaymentId(null);
                  setVerificationCode('');
                }}
                className="w-full"
              >
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Back to Cart Button */}
      {paymentStatus === 'pending' && !paymentId && (
        <Button
          variant="outline"
          onClick={() => navigate('/cart')}
          className="w-full mt-4"
        >
          Back to Cart
        </Button>
      )}
    </div>
  );
};
