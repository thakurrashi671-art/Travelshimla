import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Trash2, MapPin, DollarSign, Clock, Filter, ArrowUpDown } from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { useState, useMemo } from "react";

type SortOption = "newest" | "oldest" | "price-low" | "price-high" | "duration" | "rating";
type FilterType = "all" | "itineraries" | "hotels";

export default function Favorites() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: 0, max: 50000 });
  const [durationFilter, setDurationFilter] = useState<string>("");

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

  // Filter and sort itineraries
  const filteredAndSortedItineraries = useMemo(() => {
    let filtered = (favoriteItinerariesQuery.data || []).filter((item) => {
      const price = item.price ? parseFloat(item.price) : 0;
      if (price < priceRange.min || price > priceRange.max) return false;
      if (durationFilter && !item.duration?.includes(durationFilter)) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "price-low":
          return (parseFloat(a.price || "0") || 0) - (parseFloat(b.price || "0") || 0);
        case "price-high":
          return (parseFloat(b.price || "0") || 0) - (parseFloat(a.price || "0") || 0);
        default:
          return 0;
      }
    });
  }, [favoriteItinerariesQuery.data, sortBy, priceRange, durationFilter]);

  // Filter and sort hotels
  const filteredAndSortedHotels = useMemo(() => {
    let filtered = (favoriteHotelsQuery.data || []).filter((item) => {
      const price = item.pricePerNight ? parseFloat(item.pricePerNight) : 0;
      if (price < priceRange.min || price > priceRange.max) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "price-low":
          return (parseFloat(a.pricePerNight || "0") || 0) - (parseFloat(b.pricePerNight || "0") || 0);
        case "price-high":
          return (parseFloat(b.pricePerNight || "0") || 0) - (parseFloat(a.pricePerNight || "0") || 0);
        case "rating":
          return (parseFloat(b.rating || "0") || 0) - (parseFloat(a.rating || "0") || 0);
        default:
          return 0;
      }
    });
  }, [favoriteHotelsQuery.data, sortBy, priceRange]);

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
  const showItineraries = filterType === "all" || filterType === "itineraries";
  const showHotels = filterType === "all" || filterType === "hotels";

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <h1 className="text-4xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
          My Favorites
        </h1>
        <p className="text-muted-foreground mb-8">
          Your saved itineraries and hotels for easy access and planning
        </p>

        {/* Filter and Sort Controls */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <ArrowUpDown className="w-4 h-4 inline mr-2" />
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="duration">Duration</option>
                <option value="rating">Rating</option>
              </select>
            </div>

            {/* Filter Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <Filter className="w-4 h-4 inline mr-2" />
                Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as FilterType)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option value="all">All Items</option>
                <option value="itineraries">Itineraries Only</option>
                <option value="hotels">Hotels Only</option>
              </select>
            </div>

            {/* Price Range Min */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <DollarSign className="w-4 h-4 inline mr-2" />
                Min Price: ₹{priceRange.min}
              </label>
              <input
                type="range"
                min="0"
                max="50000"
                step="1000"
                value={priceRange.min}
                onChange={(e) =>
                  setPriceRange({
                    ...priceRange,
                    min: Math.min(parseInt(e.target.value), priceRange.max),
                  })
                }
                className="w-full"
              />
            </div>

            {/* Price Range Max */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Max Price: ₹{priceRange.max}
              </label>
              <input
                type="range"
                min="0"
                max="50000"
                step="1000"
                value={priceRange.max}
                onChange={(e) =>
                  setPriceRange({
                    ...priceRange,
                    max: Math.max(parseInt(e.target.value), priceRange.min),
                  })
                }
                className="w-full"
              />
            </div>

            {/* Duration Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <Clock className="w-4 h-4 inline mr-2" />
                Duration
              </label>
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option value="">All Durations</option>
                <option value="1">1 Day</option>
                <option value="2">2 Days</option>
                <option value="3">3 Days</option>
                <option value="5">5 Days</option>
                <option value="7">7 Days</option>
              </select>
            </div>

            {/* Reset Filters */}
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSortBy("newest");
                  setFilterType("all");
                  setPriceRange({ min: 0, max: 50000 });
                  setDurationFilter("");
                }}
                className="w-full"
              >
                Reset Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Favorite Itineraries */}
        {showItineraries && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Saved Itineraries {filteredAndSortedItineraries.length > 0 && `(${filteredAndSortedItineraries.length})`}
            </h2>
            {filteredAndSortedItineraries.length === 0 ? (
              <Card className="p-8 text-center border-border">
                <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  {itineraries.length === 0 ? "No saved itineraries yet" : "No itineraries match your filters"}
                </p>
                {itineraries.length === 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setLocation("/")}
                    className="mt-4"
                  >
                    Explore Itineraries
                  </Button>
                )}
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedItineraries.map((itinerary) => (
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
        )}

        {/* Favorite Hotels */}
        {showHotels && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Saved Hotels {filteredAndSortedHotels.length > 0 && `(${filteredAndSortedHotels.length})`}
            </h2>
            {filteredAndSortedHotels.length === 0 ? (
              <Card className="p-8 text-center border-border">
                <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  {hotels.length === 0 ? "No saved hotels yet" : "No hotels match your filters"}
                </p>
                {hotels.length === 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setLocation("/")}
                    className="mt-4"
                  >
                    Explore Hotels
                  </Button>
                )}
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedHotels.map((hotel) => (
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
        )}
      </div>
    </div>
  );
}
