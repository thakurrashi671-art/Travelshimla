import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { MapPin, Clock, Users, Star, ChevronLeft, Wifi, Utensils, Bed, Zap } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import SaveToFavoritesButton from "@/components/SaveToFavoritesButton";
import { SEO } from "@/components/SEO";
import { BookNowButton } from "@/components/BookNowButton";
import { BookNowWithHotelButton } from "@/components/BookNowWithHotelButton";
import { BookingModalWithHotel } from "@/components/BookingModalWithHotel";

export default function ItineraryDetails() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedHotel, setSelectedHotel] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedHotelForBooking, setSelectedHotelForBooking] = useState<any>(null);
  let loadingToastId: string | number | undefined;

  const addHotelBooking = trpc.hotelBookings.addBooking.useMutation({
    onSuccess: (data, variables) => {
      if (loadingToastId) toast.dismiss(loadingToastId);
      toast.success(`${variables.hotelName} added to cart!`);
      setSelectedHotel(null);
      setLocation("/cart");
    },
    onError: (error) => {
      if (loadingToastId) toast.dismiss(loadingToastId);
      toast.error(`Error: ${error.message}`);
      setSelectedHotel(null);
    },
  });

  const itinerary = {
    title: "3-Day Classic Shimla",
    duration: "3 Days / 2 Nights",
    description: "Experience the best of Shimla with iconic landmarks, colonial heritage, and mountain views.",
    price: "Starting from ₹8,999 per person",
    highlights: [
      "Visit iconic Christ Church",
      "Trek to Jakhoo Temple at sunset",
      "Explore The Ridge and Mall Road",
      "Scenic views of the Himalayas",
      "Colonial architecture tour",
      "Local cuisine experience"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival & City Orientation",
        description: "Arrive in Shimla and check into your hotel. Spend the afternoon exploring The Ridge, the heart of Shimla's social life.",
        activities: [
          "Hotel check-in",
          "Visit The Ridge",
          "Explore Mall Road",
          "Dinner at local restaurant"
        ],
        meals: "Dinner"
      },
      {
        day: "Day 2",
        title: "Heritage & Adventure",
        description: "Visit Christ Church, trek to Jakhoo Temple, and enjoy panoramic views of the Himalayas.",
        activities: [
          "Breakfast at hotel",
          "Visit Christ Church",
          "Trek to Jakhoo Temple",
          "Sunset views from temple",
          "Dinner with mountain views"
        ],
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: "Day 3",
        title: "Departure",
        description: "Enjoy a leisurely breakfast and depart from Shimla with unforgettable memories.",
        activities: [
          "Breakfast at hotel",
          "Last-minute shopping",
          "Hotel checkout",
          "Departure"
        ],
        meals: "Breakfast"
      }
    ],
    hotels: [
      {
        name: "Budget Comfort Stay",
        stars: 3,
        pricePerNight: 3000,
        description: "Cozy rooms with essential amenities in a prime location",
        amenities: ["WiFi", "Restaurant", "Room Service", "24/7 Front Desk"],
        image: "🏨"
      },
      {
        name: "Premium Mountain View",
        stars: 4,
        pricePerNight: 5500,
        description: "Comfortable rooms with stunning mountain views and excellent service",
        amenities: ["WiFi", "Multi-cuisine Restaurant", "Spa", "Room Service", "Conference Hall"],
        image: "🏰"
      },
      {
        name: "Luxury Heritage Hotel",
        stars: 5,
        pricePerNight: 8500,
        description: "Luxurious colonial-style rooms with premium amenities and personalized service",
        amenities: ["WiFi", "Fine Dining", "Spa & Wellness", "Concierge", "Room Service", "Bar & Lounge"],
        image: "👑"
      }
    ],
    includes: [
      "2 nights accommodation",
      "Daily breakfast",
      "2 lunches",
      "2 dinners",
      "All sightseeing as per itinerary",
      "Hotel transfers",
      "Experienced tour guide"
    ],
    excludes: [
      "Airfare/Train tickets",
      "Personal expenses",
      "Travel insurance",
      "Activities not mentioned",
      "Alcoholic beverages"
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Shimla Itineraries - Curated Travel Plans"
        description="Browse curated Shimla travel itineraries with hotel options, daily activities, and expert recommendations for the perfect hill station vacation."
        keywords="Shimla itinerary, Shimla travel plan, Shimla vacation package, hill station trip, Shimla tour guide"
        canonicalPath="/itinerary/3-day-classic"
      />
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm">
        <div className="container flex min-h-16 items-center justify-between gap-3 py-3 sm:py-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <button
              onClick={() => setLocation("/")}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <h1 className="truncate text-base font-bold text-foreground sm:text-xl" style={{ fontFamily: "Georgia, serif" }}>
              {itinerary.title}
            </h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pb-10 pt-20 sm:pb-12 sm:pt-24">
        {/* Header Section */}
        <section className="bg-gradient-to-b from-primary/10 to-transparent py-8 sm:py-12">
          <div className="container">
            <div className="max-w-3xl">
              <h1 className="mb-3 text-3xl font-bold text-foreground sm:mb-4 sm:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
                {itinerary.title}
              </h1>
              <p className="mb-5 text-base text-muted-foreground sm:mb-6 sm:text-lg">
                {itinerary.description}
              </p>
              <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:flex-wrap sm:gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-semibold">{itinerary.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-semibold">{itinerary.price}</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <BookNowWithHotelButton
                  itineraryType="3-day-classic"
                  itineraryName="3-Day Classic Shimla"
                  hotels={itinerary.hotels.map((h) => ({
                    id: h.name,
                    name: h.name,
                    stars: h.stars,
                    roomType: 'Standard Room',
                    pricePerNight: h.pricePerNight,
                    description: h.description,
                    amenities: h.amenities,
                  }))}
                  numberOfNights={2}
                  className="min-h-11 w-full sm:flex-1"
                />
                <SaveToFavoritesButton
                  type="itinerary"
                  id={1}
                  title={itinerary.title}
                  description={itinerary.description}
                  price={8999}
                  duration={itinerary.duration}
                  imageUrl="/shimla-hero.jpg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="border-b border-border py-8 sm:py-12">
          <div className="container">
            <h2 className="mb-5 text-2xl font-bold text-foreground sm:mb-8 sm:text-3xl" style={{ fontFamily: "Georgia, serif" }}>
              Highlights
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {itinerary.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Day-by-Day Itinerary */}
        <section className="border-b border-border py-8 sm:py-12">
          <div className="container">
            <h2 className="mb-5 text-2xl font-bold text-foreground sm:mb-8 sm:text-3xl" style={{ fontFamily: "Georgia, serif" }}>
              Day-by-Day Itinerary
            </h2>
            <div className="space-y-4 sm:space-y-6">
              {itinerary.itinerary.map((day, idx) => (
                <Card key={idx} className="border-border p-4 transition-shadow hover:shadow-md sm:p-6">
                  <div className="mb-3 sm:mb-4">
                    <h3 className="mb-2 text-xl font-bold text-primary sm:text-2xl" style={{ fontFamily: "Georgia, serif" }}>
                      {day.day}: {day.title}
                    </h3>
                    <p className="text-muted-foreground">{day.description}</p>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Activities</h4>
                      <ul className="space-y-2">
                        {day.activities.map((activity, actIdx) => (
                          <li key={actIdx} className="flex items-start gap-2 text-foreground">
                            <span className="text-primary mt-1">•</span>
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Meals Included</h4>
                      <div className="flex items-center gap-2 text-foreground">
                        <Utensils className="w-5 h-5 text-primary" />
                        <span>{day.meals}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Hotel Options */}
        <section className="border-b border-border py-8 sm:py-12">
          <div className="container">
            <h2 className="mb-5 text-2xl font-bold text-foreground sm:mb-8 sm:text-3xl" style={{ fontFamily: "Georgia, serif" }}>
              Hotel Options
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
              {itinerary.hotels.map((hotel, idx) => (
                <Card key={idx} className="overflow-hidden border-border p-4 transition-shadow hover:shadow-lg sm:p-6">
                  <div className="text-4xl mb-4">{hotel.image}</div>
                  <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    {hotel.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(hotel.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {hotel.description}
                  </p>
                  <div className="mb-4 p-3 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      ₹{hotel.pricePerNight.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">per night</div>
                  </div>
                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold text-foreground text-sm">Amenities</h4>
                    {hotel.amenities.map((amenity, amenIdx) => (
                      <div key={amenIdx} className="flex items-center gap-2 text-sm text-foreground">
                        <Wifi className="w-4 h-4 text-primary" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    className="min-h-11 w-full bg-primary hover:bg-primary/90"
                    onClick={() => {
                      if (!isAuthenticated) {
                        toast.error("Please log in to book");
                        setLocation("/");
                        return;
                      }
                      setSelectedHotelForBooking(hotel);
                      setShowBookingModal(true);
                    }}
                  >
                    Book Now
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-8 sm:py-12">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <h3 className="mb-4 text-xl font-bold text-foreground sm:mb-6 sm:text-2xl" style={{ fontFamily: "Georgia, serif" }}>
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {itinerary.includes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-4 text-xl font-bold text-foreground sm:mb-6 sm:text-2xl" style={{ fontFamily: "Georgia, serif" }}>
                  What's Not Included
                </h3>
                <ul className="space-y-3">
                  {itinerary.excludes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-muted-foreground mt-0.5">✗</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-8 bg-primary py-8 text-white sm:mt-12 sm:py-12">
          <div className="container text-center">
            <h2 className="mb-3 text-2xl font-bold sm:mb-4 sm:text-3xl" style={{ fontFamily: "Georgia, serif" }}>
              Ready to Book Your Shimla Adventure?
            </h2>
            <p className="mx-auto mb-6 max-w-2xl text-base text-white/90 sm:mb-8 sm:text-lg">
              Choose your preferred hotel and start your unforgettable journey to the Queen of the Hills.
            </p>
            <Button 
              size="lg" 
              variant="secondary" 
              className="min-h-11 w-full bg-white text-primary hover:bg-white/90 sm:w-auto"
              onClick={() => {
                if (!isAuthenticated) {
                  toast.error("Please log in to book an itinerary");
                  setLocation("/");
                  return;
                }
                setLocation("/cart");
                toast.info("Select a hotel to complete your booking");
              }}
            >
              Book This Itinerary
            </Button>
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      {showBookingModal && selectedHotelForBooking && (
        <BookingModalWithHotel
          isOpen={showBookingModal}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedHotelForBooking(null);
          }}
          itineraryType="3-day"
          itineraryName={itinerary.title}
          hotels={itinerary.hotels.map((h: any) => ({
            id: h.name,
            name: h.name,
            stars: h.stars,
            roomType: "Standard",
            pricePerNight: h.pricePerNight,
            description: h.description,
            amenities: h.amenities
          }))}
          numberOfNights={2}
        />
      )}

      {/* Footer */}
      <footer className="bg-foreground text-white py-8">
        <div className="container text-center text-sm text-white/70">
          <p>&copy; 2026 Travel Shimla. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
