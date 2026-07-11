import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, ChevronRight, AlertCircle, Camera, Landmark, ShoppingBag, Utensils } from "lucide-react";
import { MapView } from "@/components/Map";

const openGoogleMaps = (name: string, lat: number, lng: number) => {
  window.open(`https://www.google.com/maps/search/${name}/@${lat},${lng},14z`, '_blank');
};

export default function TheRidgeDetails() {
  const [, navigate] = useLocation();

  const highlights = [
    {
      icon: <Landmark className="w-6 h-6" />,
      title: "Colonial Architecture",
      description: "Surrounded by stunning Victorian-era buildings including Christ Church and the Town Hall."
    },
    {
      icon: <ShoppingBag className="w-6 h-6" />,
      title: "Shopping Hub",
      description: "Browse local shops, boutiques, and markets offering traditional crafts and souvenirs."
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Panoramic Views",
      description: "Enjoy breathtaking 360-degree views of the surrounding mountains and valleys."
    },
    {
      icon: <Utensils className="w-6 h-6" />,
      title: "Dining & Cafes",
      description: "Multiple restaurants and cafes offering local and international cuisine."
    }
  ];

  const activities = [
    {
      name: "Leisurely Walks",
      description: "Stroll through the open plaza enjoying the fresh mountain air and scenic views",
      duration: "1-2 hours"
    },
    {
      name: "Photography",
      description: "Capture stunning views of the Himalayas and colonial architecture",
      duration: "1-2 hours"
    },
    {
      name: "Shopping",
      description: "Explore local shops and markets for handicrafts, woolens, and souvenirs",
      duration: "2-3 hours"
    },
    {
      name: "Dining Experience",
      description: "Enjoy meals at various restaurants with mountain views",
      duration: "1-2 hours"
    },
    {
      name: "People Watching",
      description: "Observe the vibrant local culture and interact with residents",
      duration: "1-2 hours"
    },
    {
      name: "Sunset Viewing",
      description: "Watch the sunset from the ridge for a magical experience",
      duration: "1-2 hours"
    }
  ];

  const nearbyAttractions = [
    {
      name: "Christ Church",
      distance: "0.3 km",
      description: "Beautiful neo-Gothic church built in 1857"
    },
    {
      name: "Town Hall",
      distance: "0.2 km",
      description: "Historic colonial building hosting cultural events"
    },
    {
      name: "Jakhoo Temple",
      distance: "1.5 km",
      description: "Highest point in Shimla with panoramic views"
    },
    {
      name: "Mall Road",
      distance: "0.5 km",
      description: "Main shopping street with cafes and restaurants"
    },
    {
      name: "Scandal Point",
      distance: "0.8 km",
      description: "Historic viewpoint with romantic sunset views"
    },
    {
      name: "State Museum",
      distance: "1 km",
      description: "Museum showcasing Himachali art and culture"
    }
  ];

  const bestTimeToVisit = [
    {
      season: "Spring (March-May)",
      weather: "Pleasant, 15-20°C",
      highlights: "Blooming flowers, clear skies, ideal for photography"
    },
    {
      season: "Summer (June-July)",
      weather: "Cool, 18-22°C",
      highlights: "Lush greenery, occasional rain, fewer crowds"
    },
    {
      season: "Autumn (September-October)",
      weather: "Crisp, 12-18°C",
      highlights: "Clear views, comfortable weather, vibrant colors"
    },
    {
      season: "Winter (November-February)",
      weather: "Cold, 5-10°C, occasional snow",
      highlights: "Snow-covered landscape, festive atmosphere"
    }
  ];

  const visitingInfo = [
    {
      label: "Location",
      value: "Heart of Shimla city center"
    },
    {
      label: "Altitude",
      value: "2,200 meters"
    },
    {
      label: "Entry Fee",
      value: "Free"
    },
    {
      label: "Best Time",
      value: "October to May"
    },
    {
      label: "Average Visit Duration",
      value: "2-4 hours"
    },
    {
      label: "Accessibility",
      value: "Fully accessible, well-maintained paths"
    }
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
            The Ridge
          </h1>
          <div className="w-24" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-nature-section-QQkrWUxKfq4PMusz7BQVSF.webp"
            alt="The Ridge Shimla"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              The Ridge
            </h1>
            <p className="text-xl text-white/90 mb-6">
              The heart and soul of Shimla - a historic open plaza offering stunning views, colonial charm, and vibrant local culture
            </p>
            <div className="flex gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <MapPin className="w-5 h-5 text-white" />
                <span className="text-white">City Center</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-white">2-4 Hours</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Users className="w-5 h-5 text-white" />
                <span className="text-white">Free Entry</span>
              </div>
              <Button
                onClick={() => window.open('https://www.google.com/maps/search/The+Ridge+Shimla/@31.7975,77.1800,14z', '_blank')}
                className="bg-white text-primary hover:bg-white/90"
              >
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-8 bg-secondary/10 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">2,200m</div>
              <p className="text-sm text-muted-foreground">Altitude</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">Historic</div>
              <p className="text-sm text-muted-foreground">Colonial Era</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">Free</div>
              <p className="text-sm text-muted-foreground">Entry Fee</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-8" style={{ fontFamily: "Georgia, serif" }}>
            About The Ridge
          </h2>
          <div className="max-w-3xl">
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              The Ridge is the iconic heart of Shimla and one of the most important landmarks in the city. This expansive open plaza sits at the center of Shimla's social, cultural, and commercial life, offering stunning panoramic views of the surrounding Himalayan mountains and valleys.
            </p>
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              Surrounded by magnificent colonial-era architecture, including the iconic Christ Church and the historic Town Hall, The Ridge represents the best of Shimla's Victorian heritage. The plaza has been a gathering place for locals and tourists alike for over a century, maintaining its charm and significance through the ages.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              Today, The Ridge continues to be the vibrant center of Shimla's life. Whether you're shopping at the nearby boutiques, dining at one of the many restaurants, enjoying the panoramic views, or simply soaking in the local atmosphere, The Ridge offers an authentic Shimla experience that captures the essence of this enchanting hill station.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Key Highlights
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {highlights.map((highlight, idx) => (
              <Card key={idx} className="p-6 border-border hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 text-primary">
                    {highlight.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Things to Do
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {activities.map((activity, idx) => (
              <Card key={idx} className="p-6 border-border hover:border-primary transition-colors">
                <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                  {activity.name}
                </h3>
                <p className="text-foreground mb-3">{activity.description}</p>
                <p className="text-sm text-secondary font-semibold">Duration: {activity.duration}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-8" style={{ fontFamily: "Georgia, serif" }}>
            Location on Map
          </h2>
          <div className="h-96 rounded-lg overflow-hidden border border-border shadow-lg">
            <MapView
              initialCenter={{ lat: 31.7975, lng: 77.1800 }}
              initialZoom={14}
              onMapReady={(map) => {
                try {
                  if (window.google?.maps?.Marker) {
                    new window.google.maps.Marker({
                      map,
                      position: { lat: 31.7975, lng: 77.1800 },
                      title: "The Ridge",
                    });
                  }
                } catch (error) {
                  console.error("Error creating marker:", error);
                }
              }}
            />
          </div>
        </div>
      </section>

      {/* Visiting Information */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Visiting Information
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {visitingInfo.map((info, idx) => (
              <Card key={idx} className="p-6 border-border">
                <p className="text-sm font-semibold text-muted-foreground mb-2">{info.label}</p>
                <p className="text-lg font-bold text-foreground">{info.value}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Best Time to Visit */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Best Time to Visit
          </h2>

          <div className="space-y-6">
            {bestTimeToVisit.map((time, idx) => (
              <Card key={idx} className="p-6 border-border">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary font-bold">
                      {idx + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                      {time.season}
                    </h3>
                    <p className="text-foreground mb-2"><strong>Weather:</strong> {time.weather}</p>
                    <p className="text-foreground"><strong>Highlights:</strong> {time.highlights}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Nearby Attractions
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {nearbyAttractions.map((attraction, idx) => (
              <Card key={idx} className="p-6 border-border hover:border-primary transition-colors">
                <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                  {attraction.name}
                </h3>
                <p className="text-sm text-secondary font-semibold mb-2">Distance: {attraction.distance}</p>
                <p className="text-foreground">{attraction.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="py-16 bg-secondary/5 border-t border-b border-border">
        <div className="container">
          <h3 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Visitor Tips
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 bg-white">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                What to Bring
              </h4>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Comfortable walking shoes</li>
                <li>• Camera for photography</li>
                <li>• Sunscreen and sunglasses</li>
                <li>• Light jacket (weather can be cool)</li>
                <li>• Water bottle</li>
                <li>• Cash for shopping and dining</li>
              </ul>
            </Card>

            <Card className="p-6 bg-white">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                Shopping Tips
              </h4>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Local woolens and shawls are popular</li>
                <li>• Handicrafts and souvenirs available</li>
                <li>• Bargaining is common in local shops</li>
                <li>• Best shopping hours: 10 AM - 6 PM</li>
                <li>• Many shops closed on Mondays</li>
                <li>• Credit cards accepted in most places</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "Georgia, serif" }}>
            Experience The Ridge
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            The Ridge is an essential Shimla experience. Spend a day exploring this iconic landmark and immerse yourself in the vibrant culture of the city.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Plan Your Visit
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              View Nearby Hotels
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
