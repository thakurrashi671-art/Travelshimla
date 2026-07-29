import React, { useRef } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  CheckCircle,
  Home,
  Printer,
  Download,
  Mail,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { toast } from 'sonner';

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

export default function PaymentSuccessPage() {
  const [, navigate] = useLocation();
  const receiptRef = useRef<HTMLDivElement>(null);
  const [bookingData, setBookingData] = React.useState<BookingData | null>(null);
  const [orderNumber, setOrderNumber] = React.useState('');
  const [transactionId, setTransactionId] = React.useState('');
  const [totalPrice, setTotalPrice] = React.useState(0);

  React.useEffect(() => {
    // Retrieve booking data from session storage
    const pendingBooking = sessionStorage.getItem('pendingBooking');
    const savedOrderNumber = sessionStorage.getItem('orderNumber');
    const savedTransactionId = sessionStorage.getItem('transactionId');

    if (pendingBooking && savedOrderNumber && savedTransactionId) {
      try {
        const data = JSON.parse(pendingBooking);
        setBookingData(data);
        setOrderNumber(savedOrderNumber);
        setTransactionId(savedTransactionId);

        const hotelPrice = data.selectedHotel.pricePerNight * data.numberOfNights;
        const slotPrice = data.selectedSlot.price;
        setTotalPrice(hotelPrice + slotPrice);
      } catch (error) {
        console.error('Error parsing booking data:', error);
        navigate('/');
      }
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handlePrint = () => {
    if (receiptRef.current) {
      const printWindow = window.open('', '', 'height=600,width=800');
      if (printWindow) {
        printWindow.document.write(receiptRef.current.innerHTML);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  const handleDownloadPDF = () => {
    toast.info('PDF download feature coming soon!');
  };

  const handleBackToHome = () => {
    sessionStorage.removeItem('pendingBooking');
    sessionStorage.removeItem('orderNumber');
    sessionStorage.removeItem('transactionId');
    navigate('/');
  };

  const handleExploreMore = () => {
    sessionStorage.removeItem('pendingBooking');
    sessionStorage.removeItem('orderNumber');
    sessionStorage.removeItem('transactionId');
    navigate('/');
  };

  if (!bookingData) {
    return null;
  }

  const bookingDate = new Date(bookingData.selectedDate);
  const formattedDate = bookingDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
          <p className="text-lg text-muted-foreground">Your payment has been successfully processed</p>
        </div>

        {/* Main Success Card */}
        <Card className="p-8 bg-white shadow-xl border-0 mb-6">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Left Column - Booking Details */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Booking Details
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <span className="text-muted-foreground">Order Number</span>
                    <span className="font-bold text-foreground">{orderNumber}</span>
                  </div>
                  <div className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <span className="text-muted-foreground">Transaction ID</span>
                    <code className="text-xs font-mono text-foreground bg-gray-100 px-2 py-1 rounded">
                      {transactionId}
                    </code>
                  </div>
                  <div className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <span className="text-muted-foreground">Booking Date</span>
                    <span className="font-semibold text-foreground">
                      {new Date().toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-muted-foreground">Status</span>
                    <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                      Confirmed
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Tour Details */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-teal-600" />
                  Tour Details
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="pb-3 border-b border-gray-200">
                    <p className="text-muted-foreground mb-1">Tour Package</p>
                    <p className="font-semibold text-foreground">{bookingData.itineraryName}</p>
                  </div>
                  <div className="pb-3 border-b border-gray-200">
                    <p className="text-muted-foreground mb-1">Hotel</p>
                    <p className="font-semibold text-foreground">{bookingData.selectedHotel.name}</p>
                  </div>
                  <div className="pb-3 border-b border-gray-200">
                    <p className="text-muted-foreground mb-1">Duration</p>
                    <p className="font-semibold text-foreground">{bookingData.numberOfNights} nights</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Travel Date</p>
                    <p className="font-semibold text-foreground">{formattedDate}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-lg border border-green-200 mb-8">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              Price Breakdown
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Hotel ({bookingData.numberOfNights} nights @ ₹{bookingData.selectedHotel.pricePerNight.toLocaleString()}/night)
                </span>
                <span className="font-semibold">₹{(bookingData.selectedHotel.pricePerNight * bookingData.numberOfNights).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tour Package</span>
                <span className="font-semibold">₹{bookingData.selectedSlot.price.toLocaleString()}</span>
              </div>
              <div className="border-t border-green-200 pt-3 flex justify-between text-base font-bold">
                <span>Total Amount Paid</span>
                <span className="text-green-600">₹{totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Confirmation Details */}
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200 mb-8">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600" />
              Confirmation Email
            </h3>
            <p className="text-sm text-blue-900 mb-3">
              A confirmation email with your booking details and receipt has been sent to your registered email address.
            </p>
            <p className="text-xs text-blue-700">
              Please check your spam folder if you don't see the email in your inbox.
            </p>
          </div>

          {/* Next Steps */}
          <div className="bg-amber-50 p-6 rounded-lg border border-amber-200 mb-8">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-600" />
              Next Steps
            </h3>
            <ol className="text-sm text-amber-900 space-y-2 list-decimal list-inside">
              <li>Review your booking confirmation email</li>
              <li>Prepare your travel documents and ID proof</li>
              <li>Pack according to the weather and season recommendations</li>
              <li>Our team will contact you 24 hours before your tour</li>
              <li>Arrive 15 minutes early at the meeting point</li>
            </ol>
          </div>
        </Card>

        {/* Receipt for Printing */}
        <div ref={receiptRef} style={{ display: 'none' }}>
          <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '800px' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #000', paddingBottom: '20px' }}>
              <h1 style={{ margin: '0 0 10px 0', fontSize: '24px' }}>Travel Shimla</h1>
              <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>Your Ultimate Guide to the Queen of Hills</p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', marginBottom: '10px' }}>BOOKING CONFIRMATION RECEIPT</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', fontSize: '12px' }}>
                <div>
                  <p style={{ margin: '5px 0' }}>
                    <strong>Order Number:</strong> {orderNumber}
                  </p>
                  <p style={{ margin: '5px 0' }}>
                    <strong>Transaction ID:</strong> {transactionId}
                  </p>
                  <p style={{ margin: '5px 0' }}>
                    <strong>Booking Date:</strong> {new Date().toLocaleDateString('en-US')}
                  </p>
                </div>
                <div>
                  <p style={{ margin: '5px 0' }}>
                    <strong>Status:</strong> CONFIRMED
                  </p>
                  <p style={{ margin: '5px 0' }}>
                    <strong>Travel Date:</strong> {formattedDate}
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '20px', fontSize: '12px' }}>
              <h3 style={{ fontSize: '14px', marginBottom: '10px' }}>TOUR DETAILS</h3>
              <p style={{ margin: '5px 0' }}>
                <strong>Package:</strong> {bookingData.itineraryName}
              </p>
              <p style={{ margin: '5px 0' }}>
                <strong>Hotel:</strong> {bookingData.selectedHotel.name}
              </p>
              <p style={{ margin: '5px 0' }}>
                <strong>Duration:</strong> {bookingData.numberOfNights} nights
              </p>
              <p style={{ margin: '5px 0' }}>
                <strong>Time Slot:</strong> {bookingData.selectedSlot.startTime} - {bookingData.selectedSlot.endTime}
              </p>
            </div>

            <div style={{ marginBottom: '20px', fontSize: '12px', borderTop: '1px solid #ddd', borderBottom: '1px solid #ddd', padding: '15px 0' }}>
              <h3 style={{ fontSize: '14px', marginBottom: '10px' }}>PRICE BREAKDOWN</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span>Hotel ({bookingData.numberOfNights} nights)</span>
                <span>₹{(bookingData.selectedHotel.pricePerNight * bookingData.numberOfNights).toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Tour Package</span>
                <span>₹{bookingData.selectedSlot.price.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 'bold' }}>
                <span>TOTAL AMOUNT PAID</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <div style={{ fontSize: '11px', color: '#666', marginTop: '20px', textAlign: 'center', borderTop: '1px solid #ddd', paddingTop: '15px' }}>
              <p style={{ margin: '5px 0' }}>Thank you for booking with Travel Shimla!</p>
              <p style={{ margin: '5px 0' }}>For any queries, contact us at support@travelshimla.com</p>
              <p style={{ margin: '5px 0' }}>Printed on: {new Date().toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <Button
              onClick={handlePrint}
              className="bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold flex items-center justify-center gap-2"
            >
              <Printer className="w-5 h-5" />
              Print Receipt
            </Button>
            <Button
              onClick={handleDownloadPDF}
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 py-6 text-lg font-semibold flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download PDF
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <Button
              onClick={handleExploreMore}
              className="bg-teal-600 hover:bg-teal-700 text-white py-6 text-lg font-semibold flex items-center justify-center gap-2"
            >
              Explore More Tours
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              onClick={handleBackToHome}
              variant="outline"
              className="border-teal-600 text-teal-600 hover:bg-teal-50 py-6 text-lg font-semibold"
            >
              <Home className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>

        {/* Support Information */}
        <Card className="mt-8 p-6 bg-gradient-to-r from-teal-50 to-blue-50 border-0">
          <h3 className="font-bold text-foreground mb-3">Need Help?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            If you have any questions about your booking or need assistance, our support team is here to help.
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-foreground">Email</p>
              <p className="text-muted-foreground">support@travelshimla.com</p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Phone</p>
              <p className="text-muted-foreground">+91 98765 43210</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
