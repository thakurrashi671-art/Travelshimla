import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, ChevronRight, AlertCircle, Camera, Landmark, Info } from "lucide-react";
import { MapView } from "@/components/Map";

const openGoogleMaps = (name: string, lat: number, lng: number) => {
  window.open(`https://www.google.com/maps/search/${name}/@${lat},${lng},14z`, '_blank');
};

export default function ChristChurchDetails() {
  const [, navigate] = useLocation();

  const highlights = [
    {
      icon: <Landmark className="w-6 h-6" />,
      title: "Neo-Gothic Architecture",
      description: "Marvel at the stunning neo-Gothic design with intricate details and craftsmanship from the Victorian era."
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Stained Glass Windows",
      description: "Admire beautiful stained glass windows depicting biblical scenes and historical moments."
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Panoramic Views",
      description: "Enjoy breathtaking views of Shimla valley and surrounding mountains from the church premises."
    },
    {
      icon: <Info className="w-6 h-6" />,
      title: "Historical Significance",
      description: "Learn about the rich history dating back to 1857 and its importance in Shimla's colonial heritage."
    }
  ];

  const visitingInfo = [
    {
      label: "Location",
      value: "The Ridge, Shimla"
    },
    {
      label: "Altitude",
      value: "2,159 meters"
    },
    {
      label: "Best Time to Visit",
      value: "October to May"
    },
    {
      label: "Entry Fee",
      value: "Free (donations welcome)"
    },
    {
      label: "Average Visit Duration",
      value: "1-2 hours"
    },
    {
      label: "Photography",
      value: "Allowed (respectfully)"
    }
  ];

  const howToReach = [
    {
      mode: "Walking",
      details: "15-20 minutes walk from Mall Road through scenic pathways",
      difficulty: "Easy to Moderate"
    },
    {
      mode: "Taxi/Auto",
      details: "Available from Mall Road or The Ridge, approximately ₹50-100",
      difficulty: "Convenient"
    },
    {
      mode: "Personal Vehicle",
      details: "Parking available near the church, though limited during peak season",
      difficulty: "Convenient"
    }
  ];

  const nearbyAttractions = [
    {
      name: "The Ridge",
      distance: "0.5 km",
      description: "Heart of Shimla with panoramic views and colonial architecture"
    },
    {
      name: "Jakhoo Temple",
      distance: "1.5 km",
      description: "Highest point in Shimla with stunning mountain vistas"
    },
    {
      name: "Mall Road",
      distance: "0.3 km",
      description: "Bustling shopping street with cafes, restaurants, and local shops"
    },
    {
      name: "Scandal Point",
      distance: "0.8 km",
      description: "Historic viewpoint with romantic sunset views"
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
            Christ Church
          </h1>
          <div className="w-24" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-attractions-banner-dMwj6irVuGAoEYXgyi82Fx.webp"
            alt="Christ Church"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Christ Church
            </h1>
            <p className="text-xl text-white/90 mb-6">
              A stunning neo-Gothic architectural masterpiece and one of Shimla's most iconic landmarks, built in 1857
            </p>
            <div className="flex gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <MapPin className="w-5 h-5 text-white" />
                <span className="text-white">City Center</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-white">1-2 Hours</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Users className="w-5 h-5 text-white" />
                <span className="text-white">Free Entry</span>
              </div>
              <Button
                onClick={() => openGoogleMaps('Christ+Church+Shimla', 31.7975, 77.1800)}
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
              <div className="text-2xl font-bold text-primary mb-1">1857</div>
              <p className="text-sm text-muted-foreground">Year Built</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">Neo-Gothic</div>
              <p className="text-sm text-muted-foreground">Architecture Style</p>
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
            About Christ Church
          </h2>
          <div className="max-w-3xl">
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              Christ Church is one of the oldest churches in North India and stands as a magnificent testament to Victorian architecture and craftsmanship. Built in 1857, this neo-Gothic structure showcases intricate architectural details including pointed arches, ribbed vaults, and stunning stained glass windows.
            </p>
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              Located on The Ridge, the church commands a prominent position in Shimla's skyline. The building features beautiful wooden interiors, ornate ceilings, and a grand organ that adds to its architectural splendor. The church remains an active place of worship and welcomes visitors from around the world.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              The church is surrounded by well-maintained gardens and offers panoramic views of the Shimla valley. It serves as a significant landmark in Shimla's colonial heritage and is a must-visit destination for history enthusiasts, architecture lovers, and spiritual seekers.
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
                      title: "Christ Church",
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
      <section className="py-16">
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

      {/* How to Reach */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            How to Reach
          </h2>

          <div className="space-y-6">
            {howToReach.map((route, idx) => (
              <Card key={idx} className="p-6 border-border">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary font-bold">
                      {idx + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                      {route.mode}
                    </h3>
                    <p className="text-foreground mb-2">{route.details}</p>
                    <p className="text-sm text-secondary font-semibold">Difficulty: {route.difficulty}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section className="py-16">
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
            Important Information
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 bg-white">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                Visitor Guidelines
              </h4>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Dress respectfully (covered shoulders and knees)</li>
                <li>• Remove shoes or wear shoe covers inside</li>
                <li>• Maintain silence and reverence</li>
                <li>• Photography allowed (check with staff)</li>
                <li>• Avoid visiting during prayer times</li>
                <li>• Donations are welcome</li>
              </ul>
            </Card>

            <Card className="p-6 bg-white">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Info className="w-5 h-5 text-primary" />
                Best Time to Visit
              </h4>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• October to May (pleasant weather)</li>
                <li>• Early morning (peaceful atmosphere)</li>
                <li>• Sunset time (beautiful lighting)</li>
                <li>• Avoid monsoon season (July-August)</li>
                <li>• Winter brings occasional snow</li>
                <li>• Spring (March-May) is ideal</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "Georgia, serif" }}>
            Plan Your Visit
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Christ Church is a must-visit destination in Shimla. Experience the beauty of Victorian architecture and immerse yourself in history.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Get Directions
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Learn More History
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
