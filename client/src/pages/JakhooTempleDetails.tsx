import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ChevronLeft, MapPin, Clock, Users, Mountain, Camera, AlertCircle, Utensils } from "lucide-react";
import { MapView } from "@/components/Map";

const openGoogleMaps = (name: string, lat: number, lng: number) => {
  window.open(`https://www.google.com/maps/search/${name}/@${lat},${lng},14z`, '_blank');
};

export default function JakhooTempleDetails() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/")}
              className="hover:bg-secondary/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <span className="text-xl font-bold text-primary" style={{ fontFamily: "Georgia, serif" }}>
              Jakhoo Temple
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/manus-storage/jakhoo-temple-video-frame_988bee94.jpg"
            alt="Jakhoo Temple"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="container relative z-10 flex flex-col items-start justify-center min-h-[400px]">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Jakhoo Temple
            </h1>
            <p className="text-xl text-white/90 mb-2">The Highest Point in Shimla</p>
            <p className="text-lg text-white/80 mb-8 max-w-xl">
              Experience spiritual tranquility at the highest temple in Shimla, dedicated to Lord Hanuman, with breathtaking panoramic views of the Himalayas.
            </p>
            <Button
              onClick={() => openGoogleMaps('Jakhoo+Temple+Shimla', 31.8061, 77.1675)}
              className="bg-white text-primary hover:bg-white/90"
            >
              Get Directions
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-12 bg-secondary/10 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">2,438m</div>
              <p className="text-sm text-muted-foreground">Altitude</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">2-3 hrs</div>
              <p className="text-sm text-muted-foreground">Visit Duration</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Year-round</div>
              <p className="text-sm text-muted-foreground">Best Time</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">Free</div>
              <p className="text-sm text-muted-foreground">Entry Fee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
                About Jakhoo Temple
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Jakhoo Temple is the highest point in Shimla, standing at an elevation of 2,438 meters above sea level. This ancient temple is dedicated to Lord Hanuman and is one of the most visited religious sites in the region.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                The temple offers stunning panoramic views of the snow-capped Himalayan peaks, especially during the winter months. On clear days, you can see the distant mountains stretching across the horizon, creating a truly magical experience.
              </p>
              <p className="text-lg text-muted-foreground">
                The journey to the temple is as rewarding as the destination itself, with scenic trails offering opportunities for trekking and nature photography.
              </p>
            </div>
            <div>
              <img
                src="/manus-storage/jakhoo-temple-video-frame_988bee94.jpg"
                alt="Jakhoo Temple view"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Key Highlights
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary/10 text-secondary">
                    <Mountain className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    Panoramic Views
                  </h3>
                  <p className="text-muted-foreground">
                    Breathtaking 360-degree views of the Himalayan mountain range and the surrounding valleys.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary/10 text-secondary">
                    <Camera className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    Photography Paradise
                  </h3>
                  <p className="text-muted-foreground">
                    Perfect spot for capturing stunning landscape and sunset photographs.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary/10 text-secondary">
                    <Users className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    Spiritual Experience
                  </h3>
                  <p className="text-muted-foreground">
                    Ancient temple dedicated to Lord Hanuman with peaceful spiritual atmosphere.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary/10 text-secondary">
                    <Mountain className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    Trekking Routes
                  </h3>
                  <p className="text-muted-foreground">
                    Multiple scenic trekking paths through pine forests and meadows.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Reach */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            How to Reach
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-border">
              <h3 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "Georgia, serif" }}>
                By Trek
              </h3>
              <p className="text-muted-foreground mb-4">
                The most popular way to reach Jakhoo Temple is by trekking. The trek from the main bazaar takes about 2-3 hours through scenic pine forests.
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Distance: 3-4 km from Mall Road</li>
                <li>• Difficulty: Moderate</li>
                <li>• Duration: 2-3 hours</li>
              </ul>
            </Card>

            <Card className="p-6 border-border">
              <h3 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "Georgia, serif" }}>
                By Vehicle
              </h3>
              <p className="text-muted-foreground mb-4">
                You can drive up to the temple parking area, though the final stretch requires a short walk.
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Taxi available from Mall Road</li>
                <li>• Parking fee: ₹50-100</li>
                <li>• Final walk: 15-20 minutes</li>
              </ul>
            </Card>

            <Card className="p-6 border-border">
              <h3 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Best Time
              </h3>
              <p className="text-muted-foreground mb-4">
                Visit during clear weather for the best views. Early morning or sunset offers magical lighting.
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• January-December: Best season</li>
                <li>• Early morning: 6-8 AM</li>
                <li>• Sunset: 4-6 PM</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-8" style={{ fontFamily: "Georgia, serif" }}>
            Location on Map
          </h2>
          <div className="h-96 rounded-lg overflow-hidden border border-border shadow-lg">
            <MapView
              initialCenter={{ lat: 31.8061, lng: 77.1675 }}
              initialZoom={14}
              onMapReady={(map) => {
                try {
                  if (window.google?.maps?.Marker) {
                    new window.google.maps.Marker({
                      map,
                      position: { lat: 31.8061, lng: 77.1675 },
                      title: "Jakhoo Temple",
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

      {/* Visitor Information */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Visitor Information
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
                What to Know
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Weather Conditions</p>
                    <p className="text-muted-foreground">Weather can change rapidly. Carry warm clothes and rain gear.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Monkeys</p>
                    <p className="text-muted-foreground">Monkeys are common in the area. Keep your belongings secure.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Physical Fitness</p>
                    <p className="text-muted-foreground">The trek is moderately challenging. Good fitness level recommended.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
                What to Bring
              </h3>
              <div className="space-y-2 text-foreground">
                <p>✓ Comfortable trekking shoes</p>
                <p>✓ Warm jacket or sweater</p>
                <p>✓ Water bottle (1-2 liters)</p>
                <p>✓ Sunscreen and hat</p>
                <p>✓ Camera for photography</p>
                <p>✓ Light snacks and energy bars</p>
                <p>✓ First aid kit</p>
                <p>✓ Torch or headlamp (for early morning visits)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Nearby Attractions
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                The Ridge
              </h3>
              <p className="text-muted-foreground mb-3">
                The heart of Shimla with stunning views and colonial architecture.
              </p>
              <p className="text-sm text-secondary">Distance: 2 km away</p>
            </Card>

            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                Christ Church
              </h3>
              <p className="text-muted-foreground mb-3">
                Beautiful neo-Gothic church with stunning architecture and views.
              </p>
              <p className="text-sm text-secondary">Distance: 2.5 km away</p>
            </Card>

            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                Kufri
              </h3>
              <p className="text-muted-foreground mb-3">
                Adventure hub with activities and scenic mountain views.
              </p>
              <p className="text-sm text-secondary">Distance: 16 km away</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "Georgia, serif" }}>
            Ready to Visit Jakhoo Temple?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Plan your visit to experience the spiritual and natural beauty of Shimla's highest point.
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            Plan Your Trip Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">About Shimla</h4>
              <p className="text-sm text-white/70">
                Discover the charm and beauty of Shimla, the Queen of the Hills.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="/" className="hover:text-white">Home</a></li>
                <li><a href="/#attractions" className="hover:text-white">Attractions</a></li>
                <li><a href="/#itineraries" className="hover:text-white">Itineraries</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-sm text-white/70">
                Email: thakurrashi671@gmail.com<br />
                Phone: 7018636578
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <p className="text-sm text-white/70">
                Connect with us on social media for travel inspiration.
              </p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>&copy; 2026 Travel Shimla. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
