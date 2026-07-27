import React, { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";
import { trpc } from "@/lib/trpc";

interface BookingStats {
  totalBookings: number;
  totalRevenue: number;
  pendingPayments: number;
  completedPayments: number;
  averageGroupSize: number;
}

interface MonthlyData {
  month: string;
  bookings: number;
  revenue: number;
}

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const [stats, setStats] = useState<BookingStats>({
    totalBookings: 0,
    totalRevenue: 0,
    pendingPayments: 0,
    completedPayments: 0,
    averageGroupSize: 0,
  });
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  // Fetch all tours
  const { data: tours } = trpc.tours.getAllTours.useQuery();

  // Fetch user bookings (for now, using this as admin view)
  const { data: bookings } = trpc.tours.getMyBookings.useQuery();

  useEffect(() => {
    if (bookings && Array.isArray(bookings)) {
      // Calculate statistics
      const totalBookings = bookings.length;
      const totalRevenue = bookings.reduce((sum, b: any) => sum + (parseFloat(b.totalPrice) || 0), 0);
      const pendingPayments = bookings.filter((b: any) => b.paymentStatus === "pending").length;
      const completedPayments = bookings.filter((b: any) => b.paymentStatus === "completed").length;
      const averageGroupSize = bookings.length > 0 ? bookings.reduce((sum: number, b: any) => sum + b.groupSize, 0) / bookings.length : 0;

      setStats({
        totalBookings,
        totalRevenue,
        pendingPayments,
        completedPayments,
        averageGroupSize: Math.round(averageGroupSize),
      });

      // Generate monthly data
      const monthlyMap = new Map<string, { bookings: number; revenue: number }>();
      bookings.forEach((b: any) => {
        const date = new Date(b.bookingDate);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        const existing = monthlyMap.get(monthKey) || { bookings: 0, revenue: 0 };
        monthlyMap.set(monthKey, {
          bookings: existing.bookings + 1,
          revenue: existing.revenue + (parseFloat(b.totalPrice) || 0),
        });
      });

      const sorted = Array.from(monthlyMap.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([month, data]) => ({
          month,
          bookings: data.bookings,
          revenue: Math.round(data.revenue),
        }));

      setMonthlyData(sorted);
    }
  }, [bookings]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You need admin privileges to access this page.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Tour Booking Management & Analytics</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.totalBookings}</div>
              <p className="text-xs text-gray-500 mt-1">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">₹{stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-gray-500 mt-1">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingPayments}</div>
              <p className="text-xs text-gray-500 mt-1">Awaiting payment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Completed Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.completedPayments}</div>
              <p className="text-xs text-gray-500 mt-1">Verified</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Avg Group Size</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">{stats.averageGroupSize}</div>
              <p className="text-xs text-gray-500 mt-1">People per booking</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Bookings Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Bookings Over Time</CardTitle>
              <CardDescription>Monthly booking trends</CardDescription>
            </CardHeader>
            <CardContent>
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-300 flex items-center justify-center text-gray-500">No data available</div>
              )}
            </CardContent>
          </Card>

          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Over Time</CardTitle>
              <CardDescription>Monthly revenue trends</CardDescription>
            </CardHeader>
            <CardContent>
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-300 flex items-center justify-center text-gray-500">No data available</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Bookings Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
            <CardDescription>Latest tour bookings and payment status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Booking Code</th>
                    <th className="text-left py-3 px-4 font-semibold">Group Size</th>
                    <th className="text-left py-3 px-4 font-semibold">Total Price</th>
                    <th className="text-left py-3 px-4 font-semibold">Payment Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Booking Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Date</th>
                    <th className="text-left py-3 px-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings && Array.isArray(bookings) && bookings.length > 0 ? (
                    bookings.map((booking: any) => (
                      <tr key={booking.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono text-xs">{booking.bookingCode}</td>
                        <td className="py-3 px-4">{booking.groupSize}</td>
                        <td className="py-3 px-4 font-semibold">₹{parseFloat(booking.totalPrice || 0).toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <Badge
                            className={
                              booking.paymentStatus === "completed"
                                ? "bg-green-100 text-green-800"
                                : booking.paymentStatus === "pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                            }
                          >
                            {booking.paymentStatus}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge
                            className={
                              booking.bookingStatus === "confirmed"
                                ? "bg-blue-100 text-blue-800"
                                : booking.bookingStatus === "cancelled"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-gray-100 text-gray-800"
                            }
                          >
                            {booking.bookingStatus}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-xs">
                          {new Date(booking.bookingDate).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedBooking(booking)}
                          >
                            View
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-gray-500">
                        No bookings found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Tours Management */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Tours</CardTitle>
            <CardDescription>Available tours for booking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tours && Array.isArray(tours) && tours.length > 0 ? (
                tours.map((tour: any) => (
                  <Card key={tour.id} className="overflow-hidden">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{tour.name}</CardTitle>
                      <CardDescription className="line-clamp-2">{tour.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Price:</span>
                          <span className="font-semibold">₹{tour.basePrice}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Rating:</span>
                          <span className="font-semibold text-yellow-600">★ {tour.rating || "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Reviews:</span>
                          <span className="font-semibold">{tour.reviewCount || 0}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="col-span-full text-center py-8 text-gray-500">No tours available</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
