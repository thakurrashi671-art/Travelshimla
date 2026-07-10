import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Trash2, MapPin, DollarSign, Clock } from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function Favorites() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  const favoriteItinerariesQuery = trpc.favorites.itinerary.list.useQuery(undefined, {
    enabled: isAuthenticated && !loading,
  });

  const favoriteHotelsQuery = trpc.favorites.hotel.list.useQuery(undefined, {
    enabled: isAuthenticated && !loading,
  });

  const removeItineraryMutation = trpc.favorites.itinerary.remove.useMutation({
    onSuccess: () => {
      toast.success("Removed from favorites");
      favoriteItinerariesQuery.refetch();
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const removeHotelMutation = trpc.favorites.hotel.remove.useMutation({
    onSuccess: () => {
      toast.success("Removed from favorites");
      favoriteHotelsQuery.refetch();
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  if (loading) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">My Favorites</h1>
          <p className="text-muted-foreground mb-6">Please log in to view your saved favorites.</p>
          <Button onClick={() => setLocation("/")} className="bg-primary hover:bg-primary/90">
            Go to Home
          </Button>
        </div>
      </div>
    );
  }

  const itineraries = favoriteItinerariesQuery.data || [];
  const hotels = favoriteHotelsQuery.data || [];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <h1 className="text-4xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
          My Favorites
        </h1>
        <p className="text-muted-foreground mb-12">
          Your saved itineraries and hotels for easy access and planning
        </p>

        {/* Favorite Itineraries */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Saved Itineraries</h2>
          {itineraries.length === 0 ? (
            <Card className="p-8 text-center border-border">
              <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No saved itineraries yet</p>
              <Button
                variant="outline"
                onClick={() => setLocation("/")}
                className="mt-4"
              >
                Explore Itineraries
              </Button>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {itineraries.map((itinerary) => (
                <Card key={itinerary.id} className="overflow-hidden border-border hover:shadow-lg transition-shadow">
                  {itinerary.imageUrl && (
                    <div className="h-40 bg-muted overflow-hidden">
                      <img
                        src={itinerary.imageUrl}
                        alt={itinerary.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-foreground mb-2">{itinerary.title}</h3>
                    {itinerary.description && (
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {itinerary.description}
                      </p>
                    )}
                    <div className="space-y-2 mb-4">
                      {itinerary.duration && (
                        <div className="flex items-center gap-2 text-sm text-foreground">
                          <Clock className="w-4 h-4 text-primary" />
                          {itinerary.duration}
                        </div>
                      )}
                      {itinerary.price && (
                        <div className="flex items-center gap-2 text-sm text-foreground">
                          <DollarSign className="w-4 h-4 text-primary" />
                          ₹{itinerary.price}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setLocation("/")}
                      >
                        View
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          removeItineraryMutation.mutate({ itineraryId: itinerary.itineraryId })
                        }
                        disabled={removeItineraryMutation.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Favorite Hotels */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Saved Hotels</h2>
          {hotels.length === 0 ? (
            <Card className="p-8 text-center border-border">
              <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No saved hotels yet</p>
              <Button
                variant="outline"
                onClick={() => setLocation("/")}
                className="mt-4"
              >
                Explore Hotels
              </Button>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.map((hotel) => (
                <Card key={hotel.id} className="overflow-hidden border-border hover:shadow-lg transition-shadow">
                  {hotel.imageUrl && (
                    <div className="h-40 bg-muted overflow-hidden">
                      <img
                        src={hotel.imageUrl}
                        alt={hotel.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-foreground mb-2">{hotel.name}</h3>
                    {hotel.location && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <MapPin className="w-4 h-4 text-primary" />
                        {hotel.location}
                      </div>
                    )}
                    <div className="space-y-2 mb-4">
                      {hotel.pricePerNight && (
                        <div className="flex items-center gap-2 text-sm text-foreground">
                          <DollarSign className="w-4 h-4 text-primary" />
                          ₹{hotel.pricePerNight} per night
                        </div>
                      )}
                      {hotel.rating && (
                        <div className="text-sm text-foreground">
                          ⭐ {hotel.rating} rating
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setLocation("/")}
                      >
                        View
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          removeHotelMutation.mutate({ hotelId: hotel.hotelId })
                        }
                        disabled={removeHotelMutation.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
