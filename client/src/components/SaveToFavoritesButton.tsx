import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

interface SaveToFavoritesButtonProps {
  type: "itinerary" | "hotel";
  id: number;
  title: string;
  description?: string;
  price?: number;
  duration?: string;
  location?: string;
  pricePerNight?: number;
  rating?: number;
  imageUrl?: string;
  className?: string;
}

export default function SaveToFavoritesButton({
  type,
  id,
  title,
  description,
  price,
  duration,
  location,
  pricePerNight,
  rating,
  imageUrl,
  className = "",
}: SaveToFavoritesButtonProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isFavoriteQuery = type === "itinerary"
    ? trpc.favorites.itinerary.isFavorite.useQuery({ itineraryId: id })
    : trpc.favorites.hotel.isFavorite.useQuery({ hotelId: id });

  const addItineraryMutation = trpc.favorites.itinerary.add.useMutation();
  const removeItineraryMutation = trpc.favorites.itinerary.remove.useMutation();
  const addHotelMutation = trpc.favorites.hotel.add.useMutation();
  const removeHotelMutation = trpc.favorites.hotel.remove.useMutation();

  useEffect(() => {
    if (isFavoriteQuery.data !== undefined) {
      setIsFavorited(isFavoriteQuery.data);
    }
  }, [isFavoriteQuery.data]);

  const handleToggleFavorite = async () => {
    setIsLoading(true);
    try {
      if (isFavorited) {
        if (type === "itinerary") {
          await removeItineraryMutation.mutateAsync({ itineraryId: id });
        } else {
          await removeHotelMutation.mutateAsync({ hotelId: id });
        }
        setIsFavorited(false);
        toast.success("Removed from favorites");
      } else {
        if (type === "itinerary") {
          await addItineraryMutation.mutateAsync({
            itineraryId: id,
            title,
            description,
            price,
            duration,
            imageUrl,
          });
        } else {
          await addHotelMutation.mutateAsync({
            hotelId: id,
            name: title,
            location,
            pricePerNight,
            rating,
            imageUrl,
          });
        }
        setIsFavorited(true);
        toast.success("Added to favorites");
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to update favorites";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleToggleFavorite}
      disabled={isLoading}
      className={`gap-2 ${className}`}
      title={isFavorited ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart
        className={`w-4 h-4 ${isFavorited ? "fill-red-500 text-red-500" : ""}`}
      />
      {isFavorited ? "Favorited" : "Save"}
    </Button>
  );
}
