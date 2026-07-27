import React, { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, CheckCircle, Clock, MapPin, Users, Calendar, DollarSign, Download, X } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface BookingDetails {
  id: string;
  bookingCode: string;
  tourId: string;
  tourName: string;
  groupSize: number;
  totalPrice: string;
  bookingDate: Date;
  bookingStatus: string;
  paymentStatus: string;
  participants: Array<{
    id: string;
    fullName: string;
    email: string;
    phone: string;
    age: number;
  }>;
  itinerary: string;
  startDate: Date;
  endDate: Date;
}

export default function MyBookings() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [selectedBooking, setSelectedBooking] = useState<BookingDetails | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  // Fetch user's bookings
  const { data: bookings, isLoading } = trpc.tours.getMyBookings.useQuery();

  // Cancel booking mutation
  const cancelBooking = trpc.tours.cancelBooking.useMutation({
    onSuccess: () => {
      // Refresh bookings
      window.location.reload();
    },
  });

  if (loading || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading your bookings...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Sign In Required</CardTitle>
            <CardDescription>Please sign in to view your bookings.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/auth")} className="w-full">
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Filter bookings based on status
  const filteredBookings = bookings
    ? bookings.filter((booking: any) => {
        if (filterStatus === "all") return true;
        return booking.bookingStatus === filterStatus;
      })
    : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case "cancelled":
        return <X className="w-5 h-5 text-red-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">My Tour Bookings</h1>
          <p className="text-gray-600 mt-2">View and manage your tour reservations</p>
        </div>

        {/* Filter Tabs */}
        <Tabs defaultValue="all" className="mb-8" onValueChange={setFilterStatus}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Bookings ({bookings?.length || 0})</TabsTrigger>
            <TabsTrigger value="confirmed">Confirmed ({bookings?.filter((b: any) => b.bookingStatus === "confirmed").length || 0})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({bookings?.filter((b: any) => b.bookingStatus === "pending").length || 0})</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled ({bookings?.filter((b: any) => b.bookingStatus === "cancelled").length || 0})</TabsTrigger>
          </TabsList>

          <TabsContent value={filterStatus} className="mt-6">
            {filteredBookings.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {filteredBookings.map((booking: any) => (
                  <Card key={booking.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{booking.tourName}</h3>
                            <Badge className={getStatusColor(booking.bookingStatus)}>
                              {booking.bookingStatus}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">Booking Code: {booking.bookingCode}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">₹{parseFloat(booking.totalPrice || 0).toLocaleString()}</div>
                          <Badge className={getPaymentStatusColor(booking.paymentStatus)}>
                            {booking.paymentStatus}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-6">
                      {/* Booking Details Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {/* Group Size */}
                        <div className="flex items-start gap-3">
                          <Users className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-xs text-gray-600 font-semibold">GROUP SIZE</p>
                            <p className="text-lg font-bold text-gray-900">{booking.groupSize} People</p>
                          </div>
                        </div>

                        {/* Booking Date */}
                        <div className="flex items-start gap-3">
                          <Calendar className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-xs text-gray-600 font-semibold">BOOKED ON</p>
                            <p className="text-lg font-bold text-gray-900">
                              {new Date(booking.bookingDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        {/* Tour Dates */}
                        <div className="flex items-start gap-3">
                          <Calendar className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-xs text-gray-600 font-semibold">TOUR DATES</p>
                            <p className="text-sm font-bold text-gray-900">
                              {new Date(booking.startDate).toLocaleDateString()} -{" "}
                              {new Date(booking.endDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        {/* Status */}
                        <div className="flex items-start gap-3">
                          {getStatusIcon(booking.bookingStatus)}
                          <div>
                            <p className="text-xs text-gray-600 font-semibold">STATUS</p>
                            <p className="text-lg font-bold text-gray-900 capitalize">{booking.bookingStatus}</p>
                          </div>
                        </div>
                      </div>

                      {/* Participants */}
                      <div className="mb-6 pb-6 border-b">
                        <h4 className="font-semibold text-gray-900 mb-3">Participants ({booking.participants?.length || 0})</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {booking.participants?.map((participant: any, idx: number) => (
                            <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                              <p className="font-semibold text-gray-900">{participant.fullName}</p>
                              <p className="text-sm text-gray-600">{participant.email}</p>
                              <p className="text-sm text-gray-600">{participant.phone}</p>
                              <p className="text-xs text-gray-500">Age: {participant.age}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Itinerary */}
                      {booking.itinerary && (
                        <div className="mb-6 pb-6 border-b">
                          <h4 className="font-semibold text-gray-900 mb-2">Itinerary</h4>
                          <p className="text-gray-700 text-sm whitespace-pre-wrap">{booking.itinerary}</p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          onClick={() => setSelectedBooking(booking)}
                          className="flex-1"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download Itinerary
                        </Button>

                        {booking.bookingStatus === "pending" && booking.paymentStatus === "pending" && (
                          <Button
                            variant="default"
                            className="flex-1 bg-green-600 hover:bg-green-700"
                          >
                            Complete Payment
                          </Button>
                        )}

                        {booking.bookingStatus === "confirmed" && (
                          <Button
                            variant="destructive"
                            onClick={() => {
                              if (confirm("Are you sure you want to cancel this booking?")) {
                                cancelBooking.mutate({ bookingId: parseInt(booking.id), reason: "User requested cancellation" });
                              }
                            }}
                            className="flex-1"
                          >
                            Cancel Booking
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Bookings Found</h3>
                  <p className="text-gray-600 mb-6">
                    {filterStatus === "all"
                      ? "You haven't made any tour bookings yet."
                      : `You don't have any ${filterStatus} bookings.`}
                  </p>
                  <Button onClick={() => navigate("/")}>Explore Tours</Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Booking Details Modal */}
        {selectedBooking && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-96 overflow-y-auto">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Booking Details</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedBooking(null)}
                >
                  ✕
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Tour Information</h4>
                    <p className="text-gray-700">
                      <strong>Tour:</strong> {selectedBooking.tourName}
                    </p>
                    <p className="text-gray-700">
                      <strong>Booking Code:</strong> {selectedBooking.bookingCode}
                    </p>
                    <p className="text-gray-700">
                      <strong>Total Price:</strong> ₹{parseFloat(String(selectedBooking.totalPrice) || "0").toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Itinerary</h4>
                    <div className="bg-gray-50 p-4 rounded-lg max-h-48 overflow-y-auto">
                      <p className="text-gray-700 text-sm whitespace-pre-wrap">{selectedBooking.itinerary}</p>
                    </div>
                  </div>

                  <Button className="w-full" onClick={() => {
                    const printWindow = window.open("", "", "height=600,width=800");
                    if (printWindow) {
                      const price = String(selectedBooking.totalPrice || "0");
                      printWindow.document.write(`
                        <html><head><title>Booking Details</title></head><body>
                        <h2>${selectedBooking.tourName}</h2>
                        <p><strong>Booking Code:</strong> ${selectedBooking.bookingCode}</p>
                        <p><strong>Total Price:</strong> ₹${parseFloat(price).toLocaleString()}</p>
                        <h3>Itinerary</h3>
                        <pre>${selectedBooking.itinerary}</pre>
                        </body></html>
                      `);
                      printWindow.document.close();
                      printWindow.print();
                    }
                  }}>
                    <Download className="w-4 h-4 mr-2" />
                    Print Booking Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
