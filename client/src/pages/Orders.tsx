import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Package, ChevronRight } from "lucide-react";

export default function OrdersPage() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // Fetch user's orders
  const { data: orders = [], isLoading } = trpc.orders.getOrders.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">My Orders</h1>
            <p className="text-muted-foreground mb-6">
              Please log in to view your orders
            </p>
            <Button onClick={() => setLocation("/")}>Back to Home</Button>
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
          My Orders
        </h1>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading your orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-6">You haven't placed any orders yet</p>
            <Button onClick={() => setLocation("/products")}>
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card
                key={order.id}
                className="cursor-pointer border-border p-4 transition-shadow hover:shadow-md sm:p-6"
                onClick={() => setLocation(`/order/${order.id}`)}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <div>
                        <h3 className="font-bold text-foreground">
                          Order #{order.id}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                      <div>
                        <p className="text-muted-foreground">Total Amount</p>
                        <p className="font-bold text-foreground">
                          ₹{((order.totalAmount || 0) / 100).toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Status</p>
                        <p className="font-bold text-foreground capitalize">
                          {order.status || "Pending"}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Items</p>
                        <p className="font-bold text-foreground">
                          {order.itemCount || 0} item(s)
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end text-sm font-medium text-primary sm:self-auto">
                    <span>View order</span>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
