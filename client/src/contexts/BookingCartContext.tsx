import React, { createContext, useContext, useState, useCallback } from "react";

export interface CartItem {
  id: string;
  tourId: string;
  tourName: string;
  tourImage: string;
  price: number;
  groupSize: number;
  startDate: Date;
  endDate: Date;
  quantity: number;
  totalPrice: number;
}

interface BookingCartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "id" | "totalPrice">) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const BookingCartContext = createContext<BookingCartContextType | undefined>(undefined);

export function BookingCartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = useCallback((item: Omit<CartItem, "id" | "totalPrice">) => {
    setCart((prevCart) => {
      // Check if item already exists
      const existingItem = prevCart.find(
        (cartItem) =>
          cartItem.tourId === item.tourId &&
          cartItem.startDate === item.startDate &&
          cartItem.groupSize === item.groupSize
      );

      if (existingItem) {
        // Update quantity if item exists
        return prevCart.map((cartItem) =>
          cartItem.id === existingItem.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + item.quantity,
                totalPrice: (cartItem.quantity + item.quantity) * cartItem.price,
              }
            : cartItem
        );
      }

      // Add new item
      const newItem: CartItem = {
        id: `${item.tourId}-${Date.now()}`,
        ...item,
        totalPrice: item.price * item.quantity,
      };

      return [...prevCart, newItem];
    });
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity,
              totalPrice: quantity * item.price,
            }
          : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartTotal = cart.reduce((total, item) => total + item.totalPrice, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <BookingCartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </BookingCartContext.Provider>
  );
}

export function useBookingCart() {
  const context = useContext(BookingCartContext);
  if (!context) {
    throw new Error("useBookingCart must be used within BookingCartProvider");
  }
  return context;
}
