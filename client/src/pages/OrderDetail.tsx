import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation, useRoute } from "wouter";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function OrderDetailPage() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/order/:id");
  const orderId = params?.id ? parseInt(params.id) : null;

  // Fetch order details
  const { data: orderData, isLoading } = trpc.orders.getOrderDetails.useQuery(
    { orderId: orderId || 0 },
    { enabled: isAuthenticated && !!orderId }
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">Order Details</h1>
            <p className="text-muted-foreground mb-6">
              Please log in to view order details
            </p>
            <Button onClick={() => setLocation("/")}>Back to Home</Button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading order details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-6">Order not found</p>
            <Button onClick={() => setLocation("/orders")}>Back to Orders</Button>
          </div>
        </div>
      </div>
    );
  }

  const { order, items } = orderData;
  const subtotal = items.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-white pt-20 pb-12">
      <div className="container">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/orders")}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Button>
        </div>

        <h1
          className="mb-8 text-3xl font-bold text-foreground sm:mb-12 sm:text-4xl"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Order #{order.id}
        </h1>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Order Items */}
          <div className="md:col-span-2 space-y-6">
            {/* Order Status */}
            <Card className="border-border bg-blue-50 p-4 sm:p-6">
              <h2 className="text-lg font-bold text-blue-900 mb-4">Order Status</h2>
              <div className="grid gap-4 sm:grid-cols-2 sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-blue-800">Current Status</p>
                  <p className="font-bold text-blue-900 capitalize">
                    {order.status || "Pending"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-blue-800">Order Date</p>
                  <p className="font-bold text-blue-900">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </Card>

            {/* Order Items */}
            <Card className="border-border p-4 sm:p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">Items</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 border-b border-border pb-4 last:border-b-0 sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-foreground">
                        {item.productName || "Product"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">
                        ₹{(((item.price || 0) * item.quantity) / 100).toFixed(2)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ₹{((item.price || 0) / 100).toFixed(2)} each
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Shipping Address */}
            {order.shippingAddress && (
            <Card className="border-border p-4 sm:p-6">
                <h2 className="text-lg font-bold text-foreground mb-4">
                  Shipping Address
                </h2>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {order.shippingAddress}
                </p>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div className="md:col-span-1">
            <Card className="border-border p-4 sm:p-6 md:sticky md:top-24">
              <h2 className="text-lg font-bold text-foreground mb-6">
                Order Summary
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
                <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">₹{(total / 100).toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Status */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-900">
                  ✓ Payment received and confirmed
                </p>
              </div>

              <Button
                size="lg"
                className="w-full mt-6"
                onClick={() => setLocation("/products")}
              >
                Continue Shopping
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
