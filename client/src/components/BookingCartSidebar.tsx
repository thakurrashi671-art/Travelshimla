import React, { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ShoppingCart, X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useBookingCart } from "@/contexts/BookingCartContext";

interface BookingCartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingCartSidebar({ isOpen, onClose }: BookingCartSidebarProps) {
  const [, navigate] = useLocation();
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount } = useBookingCart();

  const handleCheckout = () => {
    navigate("/cart-checkout");
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-lg z-50 transition-transform duration-300 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-bold text-gray-900">Booking Cart</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingCart className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-gray-600 font-semibold mb-2">Your cart is empty</p>
                <p className="text-sm text-gray-500 mb-6">Add tours to get started</p>
                <Button
                  onClick={() => {
                    navigate("/tours");
                    onClose();
                  }}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Browse Tours
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      {/* Tour Info */}
                      <div className="mb-3">
                        <h4 className="font-semibold text-gray-900">{item.tourName}</h4>
                        <p className="text-xs text-gray-600 mt-1">
                          {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
                        </p>
                      </div>

                      {/* Price and Group Size */}
                      <div className="flex items-center justify-between mb-3 text-sm">
                        <div>
                          <p className="text-gray-600">₹{item.price.toLocaleString()} × {item.quantity}</p>
                          <p className="text-gray-600">{item.groupSize} people</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">₹{item.totalPrice.toLocaleString()}</p>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-7 w-7 p-0 hover:bg-gray-200"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-7 w-7 p-0 hover:bg-gray-200"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t p-6 space-y-4">
              {/* Summary */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Subtotal ({cartCount} items)</span>
                  <span className="font-semibold text-gray-900">₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">GST (18%)</span>
                  <span className="font-semibold text-gray-900">₹{Math.round(cartTotal * 0.18).toLocaleString()}</span>
                </div>
                <div className="border-t pt-2 flex items-center justify-between">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-green-600">
                    ₹{Math.round(cartTotal * 1.18).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Buttons */}
              <div className="space-y-2">
                <Button
                  onClick={handleCheckout}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    navigate("/tours");
                    onClose();
                  }}
                  className="w-full"
                >
                  Continue Shopping
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => clearCart()}
                  className="w-full text-red-600 hover:bg-red-50"
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
