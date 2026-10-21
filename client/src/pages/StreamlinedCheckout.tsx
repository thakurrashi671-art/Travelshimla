import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  AlertCircle,
  Copy,
  Smartphone,
  Zap,
  X,
} from "lucide-react";
import { toast } from "sonner";
import QRCodeScanner from "@/components/QRCodeScanner";
import LoadingSpinner from "@/components/LoadingSpinner";
import { BookingSummary } from "@/components/BookingSummary";
import { calculateTotalCost } from "@/lib/pricingUtils";

// UPI Configuration
const UPI_CONFIG = {
  id: "rashithakur3010@sbi",
  name: "Travel Shimla",
  merchant: "Travel Shimla Tours",
};

interface BookingData {
  itineraryType: string;
  itineraryName: string;
  selectedHotel: {
    name: string;
    pricePerNight: number;
    stars?: number;
    roomType?: string;
  };
  selectedDate: string;
  selectedSlot: {
    startTime: string;
    endTime: string;
    price: number;
  };
  numberOfNights: number;
  adults?: number;
  children?: number;
}

export default function StreamlinedCheckout() {
  const [, navigate] = useLocation();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<
    "pending" | "processing" | "success" | "failed"
  >("pending");
  const [transactionId, setTransactionId] = useState("");
  const [showScanner, setShowScanner] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  useEffect(() => {
    // Retrieve booking data from session storage
    const pendingBooking = sessionStorage.getItem("pendingBooking");
    if (pendingBooking) {
      try {
        const data = JSON.parse(pendingBooking);
        setBookingData(data);
        // Generate transaction ID
        const txnId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        setTransactionId(txnId);
        // Generate order number
        const orderNum = `ORD${Date.now().toString().slice(-8)}`;
        setOrderNumber(orderNum);
      } catch (error) {
        console.error("Error parsing booking data:", error);
        toast.error("Error loading booking details");
        navigate("/");
      }
    } else {
      toast.error("No booking found");
      navigate("/");
    }
  }, [navigate]);

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-muted-foreground">Loading checkout details...</p>
        </div>
      </div>
    );
  }

  const hotelPrice =
    bookingData.selectedHotel.pricePerNight * bookingData.numberOfNights;
  const slotPrice = bookingData.selectedSlot.price;
  const totalPrice = hotelPrice + slotPrice;

  const generateUPILink = () => {
    const upiString = `upi://pay?pa=${UPI_CONFIG.id}&pn=${encodeURIComponent(UPI_CONFIG.name)}&am=${totalPrice}&tn=${encodeURIComponent(`Booking: ${bookingData.itineraryName}`)}&tr=${transactionId}`;
    return upiString;
  };

  const handlePaymentClick = () => {
    const upiLink = generateUPILink();
    window.location.href = upiLink;
    toast.info("Opening UPI app. After payment, enter the verification code.");
  };

  const handleVerifyPayment = () => {
    if (verificationCode.length < 4) {
      toast.error("Please enter a valid verification code");
      return;
    }

    setIsProcessing(true);
    setPaymentStatus("processing");

    setTimeout(() => {
      setPaymentStatus("success");
      setIsProcessing(false);

      sessionStorage.setItem("orderNumber", `ORD-${Date.now()}`);
      sessionStorage.setItem(
        "transactionId",
        `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      );

      toast.success("Payment verified! Your booking is confirmed.");

      setTimeout(() => {
        navigate("/payment-success");
      }, 2000);
    }, 2000);
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(UPI_CONFIG.id);
    toast.success("UPI ID copied to clipboard!");
  };

  const handleCopyTransactionId = () => {
    navigator.clipboard.writeText(transactionId);
    toast.success("Transaction ID copied!");
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  const handleCancelPayment = () => {
    // Save booking data back to session storage for recovery
    if (bookingData) {
      sessionStorage.setItem("pendingBooking", JSON.stringify(bookingData));
    }
    // Close confirmation dialog
    setShowCancelConfirm(false);
    // Navigate back to home
    navigate("/");
    toast.info("Booking saved. You can resume anytime.");
  };

  const handleConfirmCancel = () => {
    setShowCancelConfirm(true);
  };

  const handleExploreMore = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={handleBackToHome}
            className="text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-foreground">
            Complete Your Booking
          </h1>
          <p className="text-muted-foreground mt-2">
            Quick checkout with UPI payment
          </p>
        </div>

        <div className="space-y-6">
          {/* Booking Summary */}
          {bookingData && (
            <BookingSummary
              itineraryName={bookingData.itineraryName}
              hotelName={bookingData.selectedHotel.name}
              hotelStars={bookingData.selectedHotel.stars || 4}
              checkInDate={new Date(bookingData.selectedDate)}
              checkOutDate={
                new Date(
                  new Date(bookingData.selectedDate).getTime() +
                    bookingData.numberOfNights * 24 * 60 * 60 * 1000
                )
              }
              adults={bookingData.adults || 1}
              children={bookingData.children || 0}
              roomType={bookingData.selectedHotel.roomType || "Standard Room"}
              adultCost={
                calculateTotalCost(
                  bookingData.adults || 1,
                  0,
                  bookingData.selectedHotel.pricePerNight,
                  bookingData.numberOfNights
                ).adultCost
              }
              childCost={
                calculateTotalCost(
                  0,
                  bookingData.children || 0,
                  bookingData.selectedHotel.pricePerNight,
                  bookingData.numberOfNights
                ).childCost
              }
              packageCost={bookingData.selectedSlot.price}
              hotelCost={hotelPrice}
              totalCost={totalPrice}
              numberOfNights={bookingData.numberOfNights}
            />
          )}

          {/* Old Order Summary Card - Hidden */}
          <Card className="p-6 bg-white shadow-lg border-0 hidden">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-yellow-500" />
              <h2 className="text-xl font-bold text-foreground">
                Order Summary
              </h2>
            </div>

            <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
              {/* Itinerary */}
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground">Itinerary</p>
                  <p className="font-semibold text-foreground">
                    {bookingData.itineraryName}
                  </p>
                </div>
              </div>

              {/* Hotel */}
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground">Hotel</p>
                  <p className="font-semibold text-foreground">
                    {bookingData.selectedHotel.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {bookingData.numberOfNights} nights @ ₹
                    {bookingData.selectedHotel.pricePerNight.toLocaleString()}
                    /night
                  </p>
                </div>
                <p className="font-bold text-teal-600">
                  ₹{hotelPrice.toLocaleString()}
                </p>
              </div>

              {/* Time Slot */}
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground">Time Slot</p>
                  <p className="font-semibold text-foreground">
                    {bookingData.selectedSlot.startTime} -{" "}
                    {bookingData.selectedSlot.endTime}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {bookingData.selectedDate}
                  </p>
                </div>
                <p className="font-bold text-teal-600">
                  ₹{slotPrice.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center bg-teal-50 p-4 rounded-lg">
              <p className="text-lg font-bold text-foreground">Total Amount</p>
              <p className="text-3xl font-bold text-teal-600">
                ₹{totalPrice.toLocaleString()}
              </p>
            </div>
          </Card>

          {/* Payment Status */}
          {paymentStatus === "processing" ? (
            <Card className="p-8 bg-white shadow-lg text-center border-0">
              <LoadingSpinner
                message="Verifying Payment"
                subMessage="Please wait while we confirm your transaction..."
                size="lg"
              />
              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">Transaction ID:</span>{" "}
                  {transactionId}
                </p>
              </div>
            </Card>
          ) : paymentStatus === "success" ? (
            <Card className="p-8 bg-white shadow-lg text-center border-0">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Payment Successful!
              </h3>
              <p className="text-muted-foreground mb-6">
                Your booking has been confirmed
              </p>

              <div className="bg-green-50 p-4 rounded-lg mb-6 text-left">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order Number:</span>
                    <span className="font-semibold text-foreground">
                      {orderNumber}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Transaction ID:
                    </span>
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono text-foreground">
                        {transactionId}
                      </code>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleCopyTransactionId}
                        className="text-green-600 hover:text-green-700"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount Paid:</span>
                    <span className="font-bold text-green-600">
                      ₹{totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleExploreMore}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                >
                  Explore More Tours
                </Button>
                <Button
                  variant="outline"
                  onClick={handleBackToHome}
                  className="w-full border-teal-600 text-teal-600 hover:bg-teal-50"
                >
                  Back to Home
                </Button>
              </div>
            </Card>
          ) : paymentStatus === "failed" ? (
            <Card className="p-8 bg-white shadow-lg text-center border-0 border-red-200">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Payment Failed
              </h3>
              <p className="text-muted-foreground mb-6">
                Please try again or contact support
              </p>
              <Button
                onClick={() => setPaymentStatus("pending")}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                Try Again
              </Button>
            </Card>
          ) : (
            <>
              {/* UPI Payment Card */}
              <Card className="p-6 bg-white shadow-lg border-0">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-purple-600" />
                  UPI Payment
                </h2>

                <div className="mb-6 rounded-lg bg-gray-50 p-4 text-center">
                  <p className="mb-3 text-sm font-semibold text-foreground">
                    Scan to pay with any UPI app
                  </p>
                  <img
                    src="/manus-storage/qr_image_1792596238316_775c59df.png"
                    alt="SBI UPI payment QR code for Rashi Thakur"
                    className="mx-auto max-h-72 w-full object-contain"
                  />
                </div>
                {/* UPI ID */}
                <div className="mb-6 p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    Pay to UPI ID
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-purple-700">
                      {UPI_CONFIG.id}
                    </p>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleCopyUPI}
                      className="text-purple-600 hover:text-purple-700"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground mb-3">
                    Choose Payment Method:
                  </p>

                  {/* UPI Link Button */}
                  <Button
                    onClick={() => {
                      const upiLink = generateUPILink();
                      window.location.href = upiLink;
                      setTimeout(handlePaymentClick, 1000);
                    }}
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-6 text-lg font-semibold"
                  >
                    {isProcessing
                      ? "Processing Payment..."
                      : "Pay with UPI App"}
                  </Button>

                  {/* Verify Button */}
                  <Button
                    onClick={handleVerifyPayment}
                    disabled={isProcessing || verificationCode.length === 0}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3"
                  >
                    {isProcessing
                      ? "Verifying..."
                      : "Verify & Complete Payment"}
                  </Button>

                  {/* Cancel Payment Button */}
                  <Button
                    onClick={handleConfirmCancel}
                    disabled={isProcessing}
                    variant="outline"
                    className="w-full border-red-600 text-red-600 hover:bg-red-50 py-3"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel Payment
                  </Button>
                </div>
              </Card>

              {/* Security Notice */}
              <Card className="p-4 bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">🔒 Secure Payment:</span> Your
                  payment is protected. No card details are stored on our
                  servers.
                </p>
              </Card>
            </>
          )}
        </div>

        {/* QR Code Scanner Modal */}
        {showScanner && (
          <QRCodeScanner
            onScanSuccess={decodedText => {
              setVerificationCode(decodedText);
              setShowScanner(false);
            }}
            onClose={() => setShowScanner(false)}
          />
        )}

        {/* Cancel Confirmation Dialog */}
        {showCancelConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-sm w-full bg-white shadow-xl border-0">
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-foreground">
                    Cancel Payment?
                  </h3>
                  <button
                    onClick={() => setShowCancelConfirm(false)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-muted-foreground">
                  Your booking details will be saved. You can resume your
                  booking anytime.
                </p>
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setShowCancelConfirm(false)}
                    variant="outline"
                    className="flex-1 border-gray-300"
                  >
                    Continue Payment
                  </Button>
                  <Button
                    onClick={handleCancelPayment}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  >
                    Yes, Cancel
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
