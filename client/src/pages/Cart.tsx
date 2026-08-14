import { ShoppingCart } from "@/components/ShoppingCart";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function CartPage() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: hotelBookings = [] } = trpc.hotelBookings.getBookings.useQuery(undefined, { enabled: isAuthenticated });
  const { data: itineraryBookings = [] } = trpc.itineraryBookings.getBookings.useQuery(undefined, { enabled: isAuthenticated });
  let loadingToastId: string | number | undefined;

  const deleteHotelBooking = trpc.hotelBookings.deleteBooking.useMutation({
    onSuccess: () => {
      if (loadingToastId) toast.dismiss(loadingToastId);
      toast.success("Hotel booking removed from cart");
    },
    onError: () => {
      if (loadingToastId) toast.dismiss(loadingToastId);
      toast.error("Failed to remove hotel booking");
    },
  });
  const deleteItineraryBooking = trpc.itineraryBookings.deleteBooking.useMutation({
    onSuccess: () => {
      if (loadingToastId) toast.dismiss(loadingToastId);
      toast.success("Itinerary booking removed from cart");
    },
    onError: () => {
      if (loadingToastId) toast.dismiss(loadingToastId);
      toast.error("Failed to remove itinerary booking");
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">Shopping Cart</h1>
            <p className="text-muted-foreground mb-6">
              Please log in to view your shopping cart
            </p>
            <Button onClick={() => setLocation("/")}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20 pb-12">
      <div className="container">
        <h1
          className="mb-8 text-3xl font-bold text-foreground sm:mb-12 sm:text-4xl"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Shopping Cart
        </h1>

        <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
          <div className="md:col-span-2">
            {/* Itinerary Bookings Section */}
            {itineraryBookings.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Itinerary Bookings</h2>
                <div className="space-y-4">
                  {itineraryBookings.map((booking) => (
                    <Card key={booking.id} className="border-border p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-foreground">{booking.itineraryName}</h3>
                          <p className="text-sm text-muted-foreground">{booking.itineraryType}</p>
                          <p className="text-sm text-muted-foreground">{booking.duration}</p>
                          {booking.description && <p className="text-sm text-muted-foreground mt-1">{booking.description}</p>}
                        </div>
                        <div className="flex items-center justify-between gap-3 sm:block sm:text-right">
                          <p className="font-bold text-foreground">₹{booking.price.toLocaleString()}</p>
                          <button
                            onClick={() => {
                              loadingToastId = toast.loading("Removing from cart...");
                              deleteItineraryBooking.mutate({ bookingId: booking.id });
                            }}
                            className="text-red-500 hover:text-red-700 mt-2"
                            title="Remove from cart"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Hotel Bookings Section */}
            {hotelBookings.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Hotel Bookings</h2>
                <div className="space-y-4">
                  {hotelBookings.map((booking) => (
                    <Card key={booking.id} className="border-border p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-foreground">{booking.hotelName}</h3>
                          <p className="text-sm text-muted-foreground">{booking.nights} night(s)</p>
                          <p className="text-sm text-muted-foreground">₹{booking.pricePerNight.toLocaleString()} per night</p>
                        </div>
                        <div className="flex items-center justify-between gap-3 sm:block sm:text-right">
                          <p className="font-bold text-foreground">₹{booking.totalPrice.toLocaleString()}</p>
                          <button
                            onClick={() => {
                              loadingToastId = toast.loading("Removing from cart...");
                              deleteHotelBooking.mutate({ bookingId: booking.id });
                            }}
                            className="text-red-500 hover:text-red-700 mt-2"
                            title="Remove from cart"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
            
            {/* Products Section */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Products</h2>
              <ShoppingCart />
            </div>
          </div>

          {/* Sidebar - Additional Info */}
          <div className="md:col-span-1">
            <div className="space-y-4 lg:sticky lg:top-24 lg:space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-bold text-blue-900 mb-2">Free Shipping</h3>
                <p className="text-sm text-blue-800">
                  Get free shipping on orders over ₹5,000!
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-bold text-green-900 mb-2">Secure Checkout</h3>
                <p className="text-sm text-green-800">
                  Your payment information is encrypted and secure.
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <h3 className="font-bold text-amber-900 mb-2">Easy Returns</h3>
                <p className="text-sm text-amber-800">
                  30-day money-back guarantee on all products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
