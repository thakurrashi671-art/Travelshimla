import React, { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

export function ShoppingCart() {
  const { user, isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Fetch cart items
  const { data: cartItems = [], isLoading, refetch } = trpc.cart.getItems.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Mutations
  const updateItemMutation = trpc.cart.updateItem.useMutation({
    onSuccess: () => refetch(),
  });

  const removeItemMutation = trpc.cart.removeItem.useMutation({
    onSuccess: () => refetch(),
  });

  const clearCartMutation = trpc.cart.clear.useMutation({
    onSuccess: () => refetch(),
  });

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);

  const tax = Math.round(subtotal * 0.05); // 5% tax
  const total = subtotal + tax;

  const handleUpdateQuantity = (cartItemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(cartItemId);
    } else {
      updateItemMutation.mutate({ cartItemId, quantity: newQuantity });
    }
  };

  const handleRemoveItem = (cartItemId: number) => {
    removeItemMutation.mutate({ cartItemId });
  };

  const handleClearCart = () => {
    if (confirm("Are you sure you want to clear your cart?")) {
      clearCartMutation.mutate();
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground mb-4">Please log in to view your cart</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cart Items */}
      {isLoading ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Loading cart...</p>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground mb-4">Your cart is empty</p>
          <Button variant="outline">Continue Shopping</Button>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="border-border p-4">
                <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-4">
                  {/* Product Image */}
                  {item.product?.image && (
                    <div className="h-24 bg-muted rounded overflow-hidden">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Product Info */}
                  <div className="min-w-0">
                    <h3 className="font-bold text-foreground mb-1">
                      {item.product?.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      ₹{((item.product?.price || 0) / 100).toFixed(2)} each
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="min-h-10 min-w-10"
                      onClick={() =>
                        handleUpdateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={updateItemMutation.isPending}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-8 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="min-h-10 min-w-10"
                      onClick={() =>
                        handleUpdateQuantity(item.id, item.quantity + 1)
                      }
                      disabled={updateItemMutation.isPending}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Price and Remove */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">
                        ₹{(((item.product?.price || 0) * item.quantity) / 100).toFixed(2)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveItem(item.id)}
                      disabled={removeItemMutation.isPending}
                      className="min-h-10 min-w-10 text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Cart Summary */}
          <Card className="border-border bg-muted/30 p-4 sm:p-6">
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

            {/* Actions */}
            <div className="space-y-2">
              <Button
                size="lg"
                className="w-full"
                onClick={() => window.location.href = "/checkout"}
              >
                Proceed to Checkout
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={handleClearCart}
                disabled={clearCartMutation.isPending}
              >
                Clear Cart
              </Button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
