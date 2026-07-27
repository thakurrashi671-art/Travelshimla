import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ShoppingCart, X } from "lucide-react";
import { useBookingCart } from "@/contexts/BookingCartContext";
import BookingCartSidebar from "./BookingCartSidebar";

export default function BookingCartButton() {
  const { cartCount } = useBookingCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      {/* Cart Button with Badge */}
      <div className="relative">
        <Button
          onClick={() => setIsCartOpen(true)}
          className="relative bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-lg"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          <span>Book Now</span>
          
          {/* Badge */}
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </Button>
      </div>

      {/* Cart Sidebar */}
      <BookingCartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
