import React, { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Users, Calendar, Star, ShoppingCart, Info } from "lucide-react";
import { useBookingCart } from "@/contexts/BookingCartContext";
import { trpc } from "@/lib/trpc";

interface Tour {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  groupSizeMin: number;
  groupSizeMax: number;
  duration: number;
  rating: number;
  image: string;
  startDate: Date;
  endDate: Date;
  itinerary: string;
}

export default function ToursListing() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const { addToCart } = useBookingCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [groupSize, setGroupSize] = useState("2");
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  // Mock tours data (in real app, fetch from API)
  const tours: Tour[] = [
    {
      id: "1",
      name: "Shimla Heritage Walk",
      description: "Explore the colonial charm of Shimla with guided heritage tour",
      category: "heritage",
      price: 2500,
      groupSizeMin: 2,
      groupSizeMax: 10,
      duration: 2,
      rating: 4.8,
      image: "https://via.placeholder.com/400x300?text=Shimla+Heritage",
      startDate: new Date("2026-08-01"),
      endDate: new Date("2026-08-02"),
      itinerary: "Day 1: Arrival and heritage walk\nDay 2: Temple visit and departure",
    },
    {
      id: "2",
      name: "Kufri Adventure Package",
      description: "Adventure activities including horse riding and paragliding",
      category: "adventure",
      price: 3500,
      groupSizeMin: 2,
      groupSizeMax: 8,
      duration: 1,
      rating: 4.6,
      image: "https://via.placeholder.com/400x300?text=Kufri+Adventure",
      startDate: new Date("2026-08-05"),
      endDate: new Date("2026-08-06"),
      itinerary: "Day 1: Horse riding and paragliding\nDay 2: Return",
    },
    {
      id: "3",
      name: "Lahaul Spiti Trek",
      description: "High altitude trekking in the Himalayas",
      category: "trekking",
      price: 5500,
      groupSizeMin: 4,
      groupSizeMax: 12,
      duration: 5,
      rating: 4.9,
      image: "https://via.placeholder.com/400x300?text=Lahaul+Spiti",
      startDate: new Date("2026-08-10"),
      endDate: new Date("2026-08-15"),
      itinerary: "5-day high altitude trekking adventure",
    },
    {
      id: "4",
      name: "Narkanda Skiing",
      description: "Winter sports and skiing experience",
      category: "sports",
      price: 4000,
      groupSizeMin: 2,
      groupSizeMax: 6,
      duration: 2,
      rating: 4.7,
      image: "https://via.placeholder.com/400x300?text=Narkanda+Skiing",
      startDate: new Date("2026-12-01"),
      endDate: new Date("2026-12-03"),
      itinerary: "2-day skiing and winter sports",
    },
  ];

  // Filter and sort tours
  let filteredTours = tours.filter((tour) => {
    const matchesSearch = tour.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || tour.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortBy === "price-low") {
    filteredTours.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredTours.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredTours.sort((a, b) => b.rating - a.rating);
  }

  const handleAddToCart = (tour: Tour) => {
    if (!user) {
      navigate("/auth");
      return;
    }

    addToCart({
      tourId: tour.id,
      tourName: tour.name,
      tourImage: tour.image,
      price: tour.price,
      groupSize: parseInt(groupSize),
      startDate: tour.startDate,
      endDate: tour.endDate,
      quantity: 1,
    });

    // Show success toast
    alert(`${tour.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Explore Tours</h1>
          <p className="text-gray-600 mt-2">Discover amazing tour packages in Shimla and nearby regions</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Search Tours</label>
              <Input
                placeholder="Search tour name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="heritage">Heritage</SelectItem>
                  <SelectItem value="adventure">Adventure</SelectItem>
                  <SelectItem value="trekking">Trekking</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Group Size */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Group Size</label>
              <Select value={groupSize} onValueChange={setGroupSize}>
                <SelectTrigger>
                  <SelectValue placeholder="Select group size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Person</SelectItem>
                  <SelectItem value="2">2 People</SelectItem>
                  <SelectItem value="4">4 People</SelectItem>
                  <SelectItem value="6">6 People</SelectItem>
                  <SelectItem value="8">8+ People</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {/* Image */}
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
                <Badge className="absolute top-4 right-4 bg-green-600">{tour.category}</Badge>
              </div>

              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{tour.name}</h3>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-semibold text-gray-900">{tour.rating}</span>
                  </div>
                </div>
                <CardDescription className="text-sm">{tour.description}</CardDescription>
              </CardHeader>

              <CardContent>
                {/* Tour Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{tour.duration} days</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{tour.groupSizeMin}-{tour.groupSizeMax} people</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>Shimla Region</span>
                  </div>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-xs text-gray-600">Price per person</p>
                    <p className="text-2xl font-bold text-green-600">₹{tour.price.toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedTour(tour)}
                    >
                      <Info className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleAddToCart(tour)}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTours.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-600">No tours found matching your criteria.</p>
            </CardContent>
          </Card>
        )}

        {/* Tour Details Modal */}
        {selectedTour && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-96 overflow-y-auto">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{selectedTour.name}</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedTour(null)}
                >
                  ✕
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-700">{selectedTour.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Itinerary</h4>
                    <p className="text-gray-700 whitespace-pre-wrap">{selectedTour.itinerary}</p>
                  </div>
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => {
                      handleAddToCart(selectedTour);
                      setSelectedTour(null);
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
