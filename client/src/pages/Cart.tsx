import { ShoppingCart } from "@/components/ShoppingCart";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function CartPage() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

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
          className="text-4xl font-bold text-foreground mb-12"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Shopping Cart
        </h1>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <ShoppingCart />
          </div>

          {/* Sidebar - Additional Info */}
          <div className="md:col-span-1">
            <div className="sticky top-24 space-y-6">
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
