import React, { createContext, useContext, useState, useEffect } from 'react';
import { trpc } from '@/lib/trpc';

export interface ItineraryCartItem {
  id: number;
  userId: number;
  itineraryType: string;
  itineraryName: string;
  price: number;
  duration: string;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface HotelCartItem {
  id: number;
  userId: number;
  hotelName: string;
  pricePerNight: number;
  nights: number;
  totalPrice: number;
  itineraryType: string;
  checkInDate?: Date | null;
  checkOutDate?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingCart {
  itineraries: ItineraryCartItem[];
  hotels: HotelCartItem[];
  totalPrice: number;
}

interface BookingCartContextType {
  cart: BookingCart;
  isLoading: boolean;
  addItinerary: (itinerary: Omit<ItineraryCartItem, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  removeItinerary: (itemId: number) => Promise<void>;
  addHotel: (hotel: Omit<HotelCartItem, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  removeHotel: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const BookingCartContext = createContext<BookingCartContextType | undefined>(undefined);

export const BookingCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<BookingCart>({
    itineraries: [],
    hotels: [],
    totalPrice: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  // tRPC queries and mutations
  const getCartQuery = trpc.bookingCart.getAll.useQuery(undefined, {
    enabled: false,
  });

  const addItineraryMutation = trpc.bookingCart.itinerary.add.useMutation();
  const removeItineraryMutation = trpc.bookingCart.itinerary.remove.useMutation();
  const addHotelMutation = trpc.bookingCart.hotel.add.useMutation();
  const removeHotelMutation = trpc.bookingCart.hotel.remove.useMutation();
  const clearAllMutation = trpc.bookingCart.clearAll.useMutation();

  // Load cart on mount
  useEffect(() => {
    refreshCart();
  }, []);

  // Calculate total price
  useEffect(() => {
    const itineraryTotal = cart.itineraries.reduce((sum, item) => sum + item.price, 0);
    const hotelTotal = cart.hotels.reduce((sum, item) => sum + item.totalPrice, 0);
    setCart(prev => ({
      ...prev,
      totalPrice: itineraryTotal + hotelTotal,
    }));
  }, [cart.itineraries, cart.hotels]);

  const refreshCart = async () => {
    try {
      setIsLoading(true);
      const data = await getCartQuery.refetch();
      if (data.data) {
        setCart({
          itineraries: data.data.itineraries || [],
          hotels: data.data.hotels || [],
          totalPrice: 0,
        });
      }
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addItinerary = async (itinerary: Omit<ItineraryCartItem, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    try {
      setIsLoading(true);
      const itineraryData = {
        ...itinerary,
        description: itinerary.description || undefined,
      };
      await addItineraryMutation.mutateAsync(itineraryData);
      await refreshCart();
    } catch (error) {
      console.error('Failed to add itinerary to cart:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const removeItinerary = async (itemId: number) => {
    try {
      setIsLoading(true);
      await removeItineraryMutation.mutateAsync({ itemId });
      await refreshCart();
    } catch (error) {
      console.error('Failed to remove itinerary from cart:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addHotel = async (hotel: Omit<HotelCartItem, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    try {
      setIsLoading(true);
      const hotelData = {
        ...hotel,
        checkInDate: hotel.checkInDate || undefined,
        checkOutDate: hotel.checkOutDate || undefined,
      };
      await addHotelMutation.mutateAsync(hotelData);
      await refreshCart();
    } catch (error) {
      console.error('Failed to add hotel to cart:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const removeHotel = async (itemId: number) => {
    try {
      setIsLoading(true);
      await removeHotelMutation.mutateAsync({ itemId });
      await refreshCart();
    } catch (error) {
      console.error('Failed to remove hotel from cart:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setIsLoading(true);
      await clearAllMutation.mutateAsync();
      setCart({
        itineraries: [],
        hotels: [],
        totalPrice: 0,
      });
    } catch (error) {
      console.error('Failed to clear cart:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <BookingCartContext.Provider
      value={{
        cart,
        isLoading,
        addItinerary,
        removeItinerary,
        addHotel,
        removeHotel,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </BookingCartContext.Provider>
  );
};

export const useBookingCart = () => {
  const context = useContext(BookingCartContext);
  if (!context) {
    throw new Error('useBookingCart must be used within BookingCartProvider');
  }
  return context;
};
