import React from 'react';
import { useBookingCart } from '@/_core/hooks/useBookingCart';
import { useLocation } from 'wouter';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CartButton: React.FC = () => {
  const { cart } = useBookingCart();
  const [, navigate] = useLocation();

  const totalItems = cart.itineraries.length + cart.hotels.length;

  return (
    <Button
      onClick={() => navigate('/booking-cart')}
      variant="outline"
      className="relative flex items-center gap-2 border-teal-200 hover:bg-teal-50"
    >
      <ShoppingCart className="w-5 h-5 text-teal-600" />
      <span className="text-sm font-medium text-teal-600">
        {totalItems > 0 ? `Cart (${totalItems})` : 'Cart'}
      </span>
      
      {/* Badge showing item count */}
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
      
      {/* Show total price on hover */}
      {cart.totalPrice > 0 && (
        <div className="hidden group-hover:block absolute top-full right-0 mt-2 bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap">
          ₹{cart.totalPrice.toLocaleString()}
        </div>
      )}
    </Button>
  );
};
