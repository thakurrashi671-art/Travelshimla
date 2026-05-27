import { useEffect, useState } from "react";
import { useLocation, useSearch } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Loader2 } from "lucide-react";

export default function CheckoutSuccess() {
  const [, setLocation] = useLocation();
  const searchParams = useSearch();
  const sessionId = new URLSearchParams(searchParams).get("session_id");
  const [orderDetails, setOrderDetails] = useState<any>(null);

  // Get session details
  const { data: sessionData, isLoading } = trpc.checkout.getSession.useQuery(
    { sessionId: sessionId || "" },
    { enabled: !!sessionId }
  );

  // Clear cart on successful payment
  const clearCartMutation = trpc.cart.clear.useMutation();

  useEffect(() => {
    if (sessionData?.status === "paid") {
      clearCartMutation.mutate();
      setOrderDetails(sessionData);
    }
  }, [sessionData]);

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Invalid session</p>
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
            <p className="text-muted-foreground">Processing your order...</p>
          </div>
        </div>
      </div>
    );
  }

  if (sessionData?.status !== "paid") {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              Payment status: {sessionData?.status}
            </p>
            <Button onClick={() => setLocation("/cart")}>Back to Cart</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20 pb-12">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-12">
            <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
            <h1
              className="text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Payment Successful!
            </h1>
            <p className="text-lg text-muted-foreground mb-2">
              Thank you for your order
            </p>
            <p className="text-muted-foreground">
              A confirmation email has been sent to your registered email address.
            </p>
          </div>

          {/* Order Details */}
          <Card className="p-8 border-border mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Order Details
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between pb-4 border-b border-border">
                <span className="text-muted-foreground">Order Amount</span>
                <span className="font-bold text-foreground">
                  ₹{((sessionData?.amountTotal || 0) / 100).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between pb-4 border-b border-border">
                <span className="text-muted-foreground">Payment Status</span>
                <span className="font-bold text-green-600">Paid</span>
              </div>

              <div className="flex justify-between pb-4 border-b border-border">
                <span className="text-muted-foreground">Session ID</span>
                <span className="font-mono text-sm text-muted-foreground">
                  {sessionId.slice(0, 20)}...
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Order Date</span>
                <span className="font-semibold text-foreground">
                  {new Date().toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-bold text-blue-900 mb-2">What's Next?</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>✓ Your order has been confirmed</li>
                <li>✓ You will receive tracking information via email</li>
                <li>✓ Expected delivery within 5-7 business days</li>
              </ul>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => setLocation("/products")}>
              Continue Shopping
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setLocation("/")}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
