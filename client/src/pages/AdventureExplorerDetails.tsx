import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, ChevronRight, AlertCircle, Backpack, Camera, Mountain } from "lucide-react";
import { BookNowButton } from "@/components/BookNowButton";
import { BookNowWithHotelButton } from "@/components/BookNowWithHotelButton";

export default function AdventureExplorerDetails() {
  const [, navigate] = useLocation();

  const itinerary = [
    {
      day: 1,
      title: "Arrival & Shimla City Exploration",
      description: "Arrive in Shimla and explore the main attractions",
      activities: [
        "Check-in at your hotel",
        "Visit The Ridge and Christ Church",
        "Evening walk on Mall Road",
        "Dinner at a local restaurant"
      ],
      meals: "Lunch, Dinner"
    },
    {
      day: 2,
      title: "Acclimatization & Adventure Prep",
      description: "Get accustomed to the altitude and prepare for trekking",
      activities: [
        "Light morning walk",
        "Visit Jakhoo Temple",
        "Adventure gear briefing",
        "Sunset at Scandal Point",
        "Evening adventure planning session"
      ],
      meals: "Breakfast, Lunch, Dinner"
    },
    {
      day: 3,
      title: "Chadwick Falls Trek",
      description: "Exciting trek to one of Shimla's most beautiful waterfalls",
      activities: [
        "Early morning departure (6:00 AM)",
        "Trek through pine forests (4-5 hours)",
        "Picnic lunch near the waterfall",
        "Photography session",
        "Return to hotel by evening"
      ],
      meals: "Breakfast, Packed Lunch, Dinner"
    },
    {
      day: 4,
      title: "Kufri Adventure Day",
      description: "Full day of adventure activities at Kufri",
      activities: [
        "Drive to Kufri (30 km)",
        "Horse riding or trekking",
        "Paragliding (optional)",
        "Visit Himalayan Wildlife Zoo",
        "Photography at scenic viewpoints",
        "Return to Shimla"
      ],
      meals: "Breakfast, Lunch, Dinner"
    },
    {
      day: 5,
      title: "Leisure & Departure",
      description: "Relax and prepare for departure",
      activities: [
        "Leisurely breakfast",
        "Last-minute shopping at local markets",
        "Visit local cafes",
        "Spa or wellness session (optional)",
        "Departure from Shimla"
      ],
      meals: "Breakfast, Lunch"
    }
  ];

  const hotels = [
    {
      name: "Adventure Base Camp Hotel",
      stars: 3,
      price: 3000,
      amenities: ["WiFi", "Restaurant", "Trek Support", "Equipment Storage", "Adventure Desk", "Shared Rooms", "Hot Water"],
      description: "Budget-friendly option perfect for adventure enthusiasts with trek support and equipment facilities. Shared rooms available.",
      roomType: "Shared Room",
      features: ["Basic but comfortable", "Adventure-focused", "Great for group tours", "Trek support included"]
    },
    {
      name: "Mountain Adventure Resort",
      stars: 4,
      price: 5500,
      amenities: ["WiFi", "Multi-cuisine Restaurant", "Spa", "Adventure Concierge", "Fitness Center", "Trek Guides", "Private Rooms", "Hot Shower"],
      description: "Comprehensive adventure resort with professional guides and excellent facilities. Private rooms with modern amenities.",
      roomType: "Private Room",
      features: ["Professional guides", "Excellent food", "Spa facilities", "Modern rooms"]
    },
    {
      name: "Himalayan Adventure Palace",
      stars: 5,
      price: 9000,
      amenities: ["WiFi", "Fine Dining", "Spa & Wellness", "Adventure Concierge", "Gym", "Professional Guides", "Equipment Rental", "Suite Rooms", "24/7 Service"],
      description: "Luxury adventure resort with premium services and expert guides. Spacious suites with premium amenities and personalized service.",
      roomType: "Luxury Suite",
      features: ["Luxury suites", "Expert guides", "Premium dining", "Full wellness center"]
    }
  ];

  const included = [
    "4 nights accommodation",
    "Daily breakfast, lunch, and dinner",
    "Chadwick Falls trek with guide",
    "Kufri adventure activities",
    "Hotel transfers",
    "Adventure equipment (basic)",
    "24/7 customer support"
  ];

  const excluded = [
    "Flights/Train tickets",
    "Personal travel insurance",
    "Optional activities (paragliding, etc.)",
    "Personal expenses",
    "Alcoholic beverages"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back to Home
          </button>
          <h1 className="text-xl font-bold text-primary" style={{ fontFamily: "Georgia, serif" }}>
            5-Day Adventure Explorer
          </h1>
          <div className="w-24" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-adventure-VvtM9Sj6PtuVT3o9Rrvs5M.webp"
            alt="Adventure in Shimla"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              5-Day Adventure Explorer
            </h1>
            <p className="text-xl text-white/90 mb-6">
              Experience the thrill of trekking, adventure activities, and nature exploration in the heart of the Himalayas
            </p>
            <div className="flex gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-white">5 Days</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Mountain className="w-5 h-5 text-white" />
                <span className="text-white">Adventure Level: High</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Users className="w-5 h-5 text-white" />
                <span className="text-white">Group Tours Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-8 bg-secondary/10 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">₹3,000</div>
              <p className="text-sm text-muted-foreground">Starting Price (per person)</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">5 Days</div>
              <p className="text-sm text-muted-foreground">Duration</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">4 Nights</div>
              <p className="text-sm text-muted-foreground">Accommodation</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">Year Round</div>
              <p className="text-sm text-muted-foreground">Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Day-by-Day Itinerary */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Day-by-Day Itinerary
          </h2>

          <div className="space-y-6">
            {itinerary.map((item, idx) => (
              <Card key={idx} className="p-6 border-primary/20 hover:border-primary transition-colors">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary font-bold">
                      Day {item.day}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mb-3">{item.description}</p>
                    <div className="mb-3">
                      <p className="text-sm font-semibold text-foreground mb-2">Activities:</p>
                      <ul className="space-y-1">
                        {item.activities.map((activity, actIdx) => (
                          <li key={actIdx} className="text-sm text-foreground flex gap-2">
                            <span className="text-secondary">•</span>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-secondary">
                      <Clock className="w-4 h-4" />
                      Meals: {item.meals}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Options */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Hotel Options
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {hotels.map((hotel, idx) => (
              <Card key={idx} className="p-6 border-border hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    {hotel.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(hotel.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{hotel.description}</p>
                </div>

                <div className="mb-4">
                  <p className="text-2xl font-bold text-primary mb-2">₹{hotel.price}/night</p>
                  <p className="text-xs text-muted-foreground">Per person (shared room)</p>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-secondary mb-2">Room Type: {hotel.roomType}</p>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-foreground mb-2">Amenities:</p>
                  <ul className="space-y-1">
                    {hotel.amenities.map((amenity, amenIdx) => (
                      <li key={amenIdx} className="text-sm text-foreground flex gap-2">
                        <span className="text-secondary">✓</span>
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-foreground mb-2">Why Choose:</p>
                  <ul className="space-y-1">
                    {hotel.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="text-sm text-foreground flex gap-2">
                        <span className="text-primary">★</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <BookNowWithHotelButton
                  itineraryType="5-day-adventure"
                  itineraryName="5-Day Adventure Explorer"
                  hotels={hotels.map((h) => ({
                    id: h.name,
                    name: h.name,
                    stars: h.stars,
                    roomType: h.roomType,
                    pricePerNight: h.price,
                    description: h.description,
                    amenities: h.amenities,
                  }))}
                  numberOfNights={4}
                  className="w-full"
                />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
                What's Included
              </h3>
              <ul className="space-y-3">
                {included.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10 text-primary">
                        <span className="text-sm">✓</span>
                      </div>
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
                What's Excluded
              </h3>
              <ul className="space-y-3">
                {excluded.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="flex-shrink-0 mt-1">
                      <AlertCircle className="w-6 h-6 text-secondary/60" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="py-16 bg-secondary/5 border-t border-b border-border">
        <div className="container">
          <h3 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Important Information
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 bg-white">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Backpack className="w-5 h-5 text-primary" />
                What to Bring
              </h4>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Comfortable trekking shoes</li>
                <li>• Warm clothing and layers</li>
                <li>• Rain jacket and umbrella</li>
                <li>• Sunscreen and sunglasses</li>
                <li>• Water bottle and snacks</li>
                <li>• Camera for photography</li>
              </ul>
            </Card>

            <Card className="p-6 bg-white">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                Health & Safety
              </h4>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Altitude: 2,000-2,600m</li>
                <li>• Acclimatization recommended</li>
                <li>• Travel insurance advised</li>
                <li>• Fitness level: Moderate</li>
                <li>• Medical support available</li>
                <li>• Guide assistance provided</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "Georgia, serif" }}>
            Ready for Your Adventure?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Book your 5-Day Adventure Explorer package today and create unforgettable memories in the Himalayas.
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            Book Your Adventure Now
          </Button>
        </div>
      </section>
    </div>
  );
}
