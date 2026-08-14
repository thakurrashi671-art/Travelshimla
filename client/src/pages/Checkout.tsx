import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function Checkout() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [shippingAddress, setShippingAddress] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // Fetch cart items
  const { data: cartItems = [] } = trpc.cart.getItems.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Fetch hotel bookings
  const { data: hotelBookings = [] } = trpc.hotelBookings.getBookings.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Fetch itinerary bookings
  const { data: itineraryBookings = [] } = trpc.itineraryBookings.getBookings.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  let loadingToastId: string | number | undefined;

  // Create checkout session mutation
  const createSessionMutation = trpc.checkout.createSession.useMutation({
    onSuccess: (data) => {
      if (loadingToastId) toast.dismiss(loadingToastId);
      toast.success("Checkout session created! Redirecting to payment...");
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error) => {
      if (loadingToastId) toast.dismiss(loadingToastId);
      toast.error(`Checkout failed: ${error.message}`);
    },
  });

  // Calculate totals
  const productSubtotal = cartItems.reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);

  const hotelSubtotal = hotelBookings.reduce((sum, booking) => {
    return sum + booking.totalPrice;
  }, 0);

  const itinerarySubtotal = itineraryBookings.reduce((sum, booking) => {
    return sum + booking.price;
  }, 0);

  const subtotal = productSubtotal + hotelSubtotal + itinerarySubtotal;
  const tax = Math.round(subtotal * 0.05);
  const shipping = productSubtotal > 500000 ? 0 : 10000; // Free shipping over ₹5000
  const total = subtotal + tax + shipping;

  const handleCheckout = async () => {
    if (!agreeToTerms) {
      toast.error("Please agree to the terms and conditions");
      return;
    }

    if (!shippingAddress.trim()) {
      toast.error("Please enter a shipping address");
      return;
    }

    loadingToastId = toast.loading("Processing checkout...");
    createSessionMutation.mutate({
      cartItems: cartItems.map((item) => ({
        productId: item.productId,
        productName: item.product?.name || "Product",
        price: item.product?.price || 0,
        quantity: item.quantity,
      })),
      hotelBookingIds: hotelBookings.map((booking) => booking.id),
      itineraryBookingIds: itineraryBookings.map((booking) => booking.id),
      shippingAddress,
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">Checkout</h1>
            <p className="text-muted-foreground mb-6">
              Please log in to proceed with checkout
            </p>
            <Button onClick={() => setLocation("/")}>Back to Home</Button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0 && hotelBookings.length === 0 && itineraryBookings.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">Checkout</h1>
            <p className="text-muted-foreground mb-6">Your cart is empty</p>
            <Button onClick={() => {
              toast.info("Redirecting to products...");
              setLocation("/products");
            }}>
              Continue Shopping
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
          Checkout
        </h1>

        <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
          {/* Checkout Form */}
          <div className="md:col-span-2 space-y-6">
            {/* Shipping Address */}
            <Card className="p-6 border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">
                Shipping Address
              </h2>
              <textarea
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="Enter your complete shipping address"
                className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                rows={4}
              />
            </Card>

            {/* Order Summary */}
            <Card className="p-6 border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">
                Order Summary
              </h2>
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-1 border-b border-border pb-3 text-sm text-muted-foreground min-[420px]:flex-row min-[420px]:items-start min-[420px]:justify-between"
                  >
                    <span className="min-w-0 break-words">
                      {item.product?.name} x {item.quantity}
                    </span>
                    <span className="shrink-0 font-medium">
                      ₹
                      {(
                        ((item.product?.price || 0) * item.quantity) /
                        100
                      ).toFixed(2)}
                    </span>
                  </div>
                ))}
                {hotelBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex flex-col gap-1 border-b border-border pb-3 text-sm text-muted-foreground min-[420px]:flex-row min-[420px]:items-start min-[420px]:justify-between"
                  >
                    <span className="min-w-0 break-words">
                      {booking.hotelName} ({booking.nights} night(s))
                    </span>
                    <span className="shrink-0 font-medium">
                      ₹{(booking.totalPrice / 100).toFixed(2)}
                    </span>
                  </div>
                ))}
                {itineraryBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex flex-col gap-1 border-b border-border pb-3 text-sm text-muted-foreground min-[420px]:flex-row min-[420px]:items-start min-[420px]:justify-between"
                  >
                    <span className="min-w-0 break-words">
                      {booking.itineraryName} ({booking.duration})
                    </span>
                    <span className="shrink-0 font-medium">
                      ₹{(booking.price / 100).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Terms and Conditions */}
            <Card className="p-6 border-border">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  className="mt-1"
                />
                <span className="text-sm text-muted-foreground">
                  I agree to the terms and conditions and privacy policy. I
                  understand that my order will be processed and shipped
                  according to the policies.
                </span>
              </label>
            </Card>
          </div>

          {/* Order Total */}
          <div className="md:col-span-1">
            <Card className="border-border p-4 lg:sticky lg:top-24 sm:p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">
                Order Total
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{(subtotal / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (5%)</span>
                  <span>₹{(tax / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `₹${(shipping / 100).toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">
                    ₹{((total) / 100).toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full"
                disabled={
                  !agreeToTerms ||
                  !shippingAddress.trim() ||
                  createSessionMutation.isPending
                }
                onClick={handleCheckout}
              >
                {createSessionMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Proceed to Payment"
                )}
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full mt-3"
                onClick={() => setLocation("/cart")}
                disabled={createSessionMutation.isPending}
              >
                Back to Cart
              </Button>

              {/* Security Info */}
              <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-900">
                  🔒 Your payment is secure and encrypted. We use Stripe for
                  secure payment processing.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
