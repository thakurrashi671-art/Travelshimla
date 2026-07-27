import React, { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle, Phone, Mail, MapPin, Copy, Check } from "lucide-react";
import { useBookingCart } from "@/contexts/BookingCartContext";

export default function CartCheckout() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const { cart, cartTotal, clearCart } = useBookingCart();
  const [step, setStep] = useState<"details" | "hotels" | "payment" | "confirmation">("details");
  const [copied, setCopied] = useState(false);
  const [selectedHotels, setSelectedHotels] = useState<string[]>([]);
  const [hotelSearch, setHotelSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    specialRequests: "",
  });

  const totalWithGST = Math.round(cartTotal * 1.18);
  const gstAmount = totalWithGST - cartTotal;

  // PhonePe QR Code (mock - in real app, generate from PhonePe API)
  const phonepeQRCode = "https://via.placeholder.com/300x300?text=PhonePe+QR+Code";
  const phonepeUPI = "rashi.thakur@phonepe";

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Cart is Empty</CardTitle>
            <CardDescription>Add tours to your cart to proceed with booking</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/tours")} className="w-full bg-green-600 hover:bg-green-700">
              Browse Tours
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleProceedToHotels = () => {
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in all required fields");
      return;
    }
    setStep("hotels");
  };

  const handleProceedToPayment = () => {
    setStep("payment");
  };

  const handlePaymentComplete = () => {
    setStep("confirmation");
    // In real app, create booking in database
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Booking Checkout</h1>
          <p className="text-gray-600 mt-2">Complete your tour booking</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === "details" && (
              <Card>
                <CardHeader>
                  <CardTitle>Booking Details</CardTitle>
                  <CardDescription>Enter your information to complete the booking</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                      <Input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                      <Input
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Your address"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Special Requests</label>
                    <Textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      placeholder="Any special requests or dietary requirements?"
                      rows={4}
                    />
                  </div>

                  <Button
                    onClick={handleProceedToHotels}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3"
                  >
                    Select Hotels (Optional)
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === "hotels" && (
              <Card>
                <CardHeader>
                  <CardTitle>Select Hotels</CardTitle>
                  <CardDescription>Choose hotels for your stay (optional)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Search and Filter */}
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Search hotels by name..."
                        value={hotelSearch}
                        onChange={(e) => setHotelSearch(e.target.value)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-900">Price Range: ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}</label>
                      <div className="flex gap-4">
                        <input
                          type="range"
                          min="0"
                          max="10000"
                          step="500"
                          value={priceRange[0]}
                          onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                          className="flex-1"
                        />
                        <input
                          type="range"
                          min="0"
                          max="10000"
                          step="500"
                          value={priceRange[1]}
                          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Mock Hotels */}
                  <div className="space-y-4">
                    {[
                      { id: "1", name: "Shimla Palace Hotel", price: 5000, rating: 4.8 },
                      { id: "2", name: "Mountain View Resort", price: 7500, rating: 4.6 },
                      { id: "3", name: "Heritage Inn", price: 3500, rating: 4.5 },
                      { id: "4", name: "Luxury Shimla Retreat", price: 8500, rating: 4.9 },
                      { id: "5", name: "Budget Stay Inn", price: 2500, rating: 4.2 },
                    ]
                      .filter((hotel) =>
                        hotel.name.toLowerCase().includes(hotelSearch.toLowerCase()) &&
                        hotel.price >= priceRange[0] &&
                        hotel.price <= priceRange[1]
                      )
                      .map((hotel) => (
                      <div
                        key={hotel.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() =>
                          setSelectedHotels((prev) =>
                            prev.includes(hotel.id)
                              ? prev.filter((id) => id !== hotel.id)
                              : [...prev, hotel.id]
                          )
                        }
                      >
                        <div className="flex items-center gap-4">
                          <input
                            type="checkbox"
                            checked={selectedHotels.includes(hotel.id)}
                            readOnly
                            className="w-5 h-5 cursor-pointer"
                          />
                          <div>
                            <p className="font-semibold text-gray-900">{hotel.name}</p>
                            <p className="text-sm text-gray-600">₹{hotel.price.toLocaleString()} per night</p>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-gray-900">⭐ {hotel.rating}</p>
                      </div>
                    ))}
                    {[
                      { id: "1", name: "Shimla Palace Hotel", price: 5000, rating: 4.8 },
                      { id: "2", name: "Mountain View Resort", price: 7500, rating: 4.6 },
                      { id: "3", name: "Heritage Inn", price: 3500, rating: 4.5 },
                      { id: "4", name: "Luxury Shimla Retreat", price: 8500, rating: 4.9 },
                      { id: "5", name: "Budget Stay Inn", price: 2500, rating: 4.2 },
                    ].filter((hotel) =>
                      hotel.name.toLowerCase().includes(hotelSearch.toLowerCase()) &&
                      hotel.price >= priceRange[0] &&
                      hotel.price <= priceRange[1]
                    ).length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <p className="font-semibold">No hotels found</p>
                        <p className="text-sm">Try adjusting your search or price range</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Button
                      onClick={handleProceedToPayment}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3"
                    >
                      Proceed to Payment
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setStep("details")}
                      className="w-full"
                    >
                      Back to Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === "payment" && (
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <CardDescription>Scan the QR code or use UPI to complete payment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* PhonePe QR Code */}
                  <div className="flex flex-col items-center">
                    <div className="mb-4">
                      <img src={phonepeQRCode} alt="PhonePe QR Code" className="w-64 h-64 border-2 border-gray-200 rounded-lg" />
                    </div>
                    <p className="text-center text-gray-600 mb-4">Scan this QR code with PhonePe app to pay</p>
                  </div>

                  {/* UPI Option */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Or use UPI:</p>
                    <div className="flex items-center justify-between bg-white p-3 rounded border border-gray-200">
                      <code className="text-sm font-mono text-gray-700">{phonepeUPI}</code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(phonepeUPI)}
                      >
                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  {/* Payment Amount */}
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-sm font-semibold text-gray-900">Amount to Pay:</p>
                    <p className="text-3xl font-bold text-green-600">₹{totalWithGST.toLocaleString()}</p>
                  </div>

                  {/* Instructions */}
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-yellow-800">
                      <p className="font-semibold mb-1">Payment Instructions:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Scan the QR code with your PhonePe app</li>
                        <li>Enter the amount shown above</li>
                        <li>Complete the payment</li>
                        <li>You'll receive a confirmation email</li>
                      </ul>
                    </div>
                  </div>

                  <Button
                    onClick={handlePaymentComplete}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3"
                  >
                    I've Completed the Payment
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setStep("details")}
                    className="w-full"
                  >
                    Back to Details
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === "confirmation" && (
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                    <CardTitle>Booking Confirmed!</CardTitle>
                  </div>
                  <CardDescription>Your tour booking has been confirmed</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-sm text-gray-600 mb-1">Booking Reference Number</p>
                    <p className="text-2xl font-bold text-green-600">BOOK-{Date.now().toString().slice(-8)}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-gray-700">
                      <strong>Confirmation email sent to:</strong> {formData.email}
                    </p>
                    <p className="text-gray-700">
                      <strong>Booking Details:</strong> Check your email for complete itinerary and payment receipt
                    </p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm font-semibold text-gray-900 mb-2">What's Next?</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>✓ You'll receive a confirmation email shortly</li>
                      <li>✓ Check your booking details in "My Bookings"</li>
                      <li>✓ Contact us for any changes or special requests</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <Button
                      onClick={() => {
                        clearCart();
                        navigate("/my-bookings");
                      }}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3"
                    >
                      View My Bookings
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate("/")}
                      className="w-full"
                    >
                      Back to Home
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="pb-4 border-b last:border-b-0 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{item.tourName}</p>
                        <p className="text-xs text-gray-600">{item.groupSize} people × {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-gray-900">₹{item.totalPrice.toLocaleString()}</p>
                    </div>
                    <p className="text-xs text-gray-600">
                      {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
                    </p>
                  </div>
                ))}

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">GST (18%)</span>
                    <span className="font-semibold">₹{gstAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-green-600">₹{totalWithGST.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-base">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-xs text-gray-600">Call us</p>
                    <p className="font-semibold text-gray-900">+91 7018636578</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-xs text-gray-600">Email</p>
                    <p className="font-semibold text-gray-900">info@shimlaguide.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
