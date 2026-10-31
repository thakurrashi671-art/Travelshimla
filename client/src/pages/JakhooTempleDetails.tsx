import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Users,
  Mountain,
  Camera,
  AlertCircle,
  Utensils,
  Share2,
  Facebook,
  Twitter,
  Mail,
  Heart,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { OpenInGoogleMapsButton } from "@/components/OpenInGoogleMapsButton";
import { AttractionLocationMap } from "@/components/AttractionLocationMap";
import { TrailStats } from "@/components/TrailStats";

export default function JakhooTempleDetails() {
  const [, setLocation] = useLocation();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    if (!isFavorite) {
      if (!favorites.includes("jakhoo")) {
        favorites.push("jakhoo");
      }
    } else {
      const index = favorites.indexOf("jakhoo");
      if (index > -1) {
        favorites.splice(index, 1);
      }
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
  };

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setIsFavorite(favorites.includes("jakhoo"));
  }, []);

  const galleryImages = [
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/jakhoo-temple-shimla-WACzNV3oXqdxSJzirPxrUb.webp",
      alt: "Winter - Snow-covered temple",
      season: "Winter",
      description:
        "December to February - Snow-covered temple with pristine white landscape",
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/jakhoo-spring-GSNe2uVKrQ7TjGbyHUyxQK.webp",
      alt: "Spring - Blooming flowers",
      season: "Spring",
      description:
        "April to May - Temple surrounded by blooming rhododendron flowers",
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/jakhoo-autumn-VdMheN4TZYaMRwLEEmmanA.webp",
      alt: "Autumn - Golden foliage",
      season: "Autumn",
      description:
        "September to October - Golden colors with clear Shimla city views",
    },
  ];

  const handlePrevious = () => {
    setSelectedImageIndex(prev =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedImageIndex(prev =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Jakhoo Temple - Highest Point in Shimla"
        description="Visit Jakhoo Temple, the highest point in Shimla at 2,455m. Famous for its 108-foot Hanuman statue, panoramic views, and spiritual significance."
        keywords="Jakhoo Temple Shimla, Hanuman statue Shimla, highest point Shimla, Shimla temples, spiritual tourism Shimla"
        canonicalPath="/attraction/jakhoo-temple"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "HinduTemple",
          name: "Jakhoo Temple",
          description:
            "Ancient temple dedicated to Lord Hanuman at the highest point in Shimla",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Shimla",
            addressRegion: "Himachal Pradesh",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 31.8061,
            longitude: 77.1675,
          },
        }}
      />
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm animate-fade-in-down">
        <div className="container py-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <button
              onClick={() => setLocation("/")}
              className="hover:text-foreground transition-colors"
            >
              Home
            </button>
            <ChevronRight className="w-4 h-4" />
            <button
              onClick={() => setLocation("/#attractions")}
              className="hover:text-foreground transition-colors"
            >
              Attractions
            </button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-semibold">Jakhoo Temple</span>
          </div>
          {/* Title */}
          <div className="flex items-center justify-between">
            <h1
              className="text-2xl font-bold text-primary"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Jakhoo Temple
            </h1>
            <button
              onClick={() => setLocation("/#attractions")}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
              Back to Attractions
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0 animate-fade-in">
          <img
            src="/manus-storage/jakhoo-temple-ai-hero_b63f642a.jpg"
            alt="Jakhoo Temple Shimla - ancient Hindu temple with 108-foot Hanuman statue at the highest point in Shimla"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="container relative z-10 flex flex-col items-start justify-center min-h-[400px]">
          <div className="max-w-2xl animate-fade-in-up">
            <h1
              className="text-5xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Jakhoo Temple
            </h1>
            <p className="text-xl text-white/90 mb-2">
              The Highest Point in Shimla
            </p>
            <p className="text-lg text-white/80 mb-8 max-w-xl">
              Experience spiritual tranquility at the highest temple in Shimla,
              dedicated to Lord Hanuman, with breathtaking panoramic views of
              the Himalayas.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-12 bg-secondary/10 border-b border-border animate-fade-in">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 [&>*]:animate-fade-in-up">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">2,438m</div>
              <p className="text-sm text-muted-foreground">Altitude</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                2-3 hrs
              </div>
              <p className="text-sm text-muted-foreground">Visit Duration</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                Year-round
              </div>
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
      <section className="py-20 animate-fade-in">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2
                className="text-4xl font-bold text-foreground mb-6 animate-fade-in-left"
                style={{ fontFamily: "Georgia, serif" }}
              >
                About Jakhoo Temple
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Jakhoo Temple is the highest point in Shimla, standing at an
                elevation of 2,438 meters above sea level. This ancient temple
                is dedicated to Lord Hanuman and is one of the most visited
                religious sites in the region.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                The temple offers stunning panoramic views of the snow-capped
                Himalayan peaks, especially during the winter months. On clear
                days, you can see the distant mountains stretching across the
                horizon, creating a truly magical experience.
              </p>
              <p className="text-lg text-muted-foreground">
                The journey to the temple is as rewarding as the destination
                itself, with scenic trails offering opportunities for trekking
                and nature photography.
              </p>
            </div>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/jakhoo-spring-GSNe2uVKrQ7TjGbyHUyxQK.webp"
                alt="Panoramic view from Jakhoo Temple showing Shimla city and surrounding Himalayan mountains"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <TrailStats
        trailName="Ridge to Jakhoo Temple uphill walk"
        distance="2 km"
        elevationGain="Not published"
        estimatedTime="30–45 min"
        routeType="Uphill walk"
        difficulty="Moderate uphill walk"
        notes="2,438 m hill"
        sourceLabel="District Administration Shimla"
        sourceUrl="https://hpshimla.nic.in/tourist-place/jakhoo-temple/"
        trailId="jakhoo"
      />

      {/* Image Gallery */}
      <section className="py-20">
        <div className="container">
          <h2
            className="text-4xl font-bold text-foreground mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Jakhoo Through the Seasons
          </h2>
          <div className="space-y-6">
            {/* Main Image Display */}
            <div className="relative bg-gray-100 rounded-lg overflow-hidden h-96 md:h-[500px]">
              <img
                src={galleryImages[selectedImageIndex].src}
                alt={galleryImages[selectedImageIndex].alt}
                className="w-full h-full object-cover"
              />

              {/* Navigation Buttons */}
              <button
                onClick={handlePrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 text-primary" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 text-primary" />
              </button>

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="text-2xl font-semibold text-white mb-1">
                  {galleryImages[selectedImageIndex].season}
                </h3>
                <p className="text-white/90">
                  {galleryImages[selectedImageIndex].description}
                </p>
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex gap-4 justify-center">
              {galleryImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden transition-all ${
                    index === selectedImageIndex
                      ? "ring-2 ring-primary scale-110"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="text-white text-xs font-semibold">
                      {image.season}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best Time to Visit */}
      <section className="py-20">
        <div className="container">
          <h2
            className="text-4xl font-bold text-foreground mb-12"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Best Time to Visit
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 border-border">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Spring
                </h3>
                <p className="text-sm text-muted-foreground">March - May</p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Temperature
                  </p>
                  <p className="text-sm text-muted-foreground">10-18°C</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Highlights
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Blooming flowers, clear views, pleasant weather
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Summer
                </h3>
                <p className="text-sm text-muted-foreground">June - August</p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Temperature
                  </p>
                  <p className="text-sm text-muted-foreground">12-20°C</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Highlights
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Lush greenery, trekking season, occasional rain
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Autumn
                </h3>
                <p className="text-sm text-muted-foreground">
                  September - October
                </p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Temperature
                  </p>
                  <p className="text-sm text-muted-foreground">8-16°C</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Highlights
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Crystal clear views, golden foliage, best photography
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Winter
                </h3>
                <p className="text-sm text-muted-foreground">
                  November - February
                </p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Temperature
                  </p>
                  <p className="text-sm text-muted-foreground">
                    0-8°C, occasional snow
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Highlights
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Snow-covered peaks, spiritual atmosphere, fewer visitors
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2
            className="text-4xl font-bold text-foreground mb-12"
            style={{ fontFamily: "Georgia, serif" }}
          >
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
                  <h3
                    className="text-lg font-bold text-foreground mb-2"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Panoramic Views
                  </h3>
                  <p className="text-muted-foreground">
                    Breathtaking 360-degree views of the Himalayan mountain
                    range and the surrounding valleys.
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
                  <h3
                    className="text-lg font-bold text-foreground mb-2"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Photography Paradise
                  </h3>
                  <p className="text-muted-foreground">
                    Perfect spot for capturing stunning landscape and sunset
                    photographs.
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
                  <h3
                    className="text-lg font-bold text-foreground mb-2"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Spiritual Experience
                  </h3>
                  <p className="text-muted-foreground">
                    Ancient temple dedicated to Lord Hanuman with peaceful
                    spiritual atmosphere.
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
                  <h3
                    className="text-lg font-bold text-foreground mb-2"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Trekking Routes
                  </h3>
                  <p className="text-muted-foreground">
                    Multiple scenic trekking paths through pine forests and
                    meadows.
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
          <h2
            className="text-4xl font-bold text-foreground mb-12"
            style={{ fontFamily: "Georgia, serif" }}
          >
            How to Reach
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-border">
              <h3
                className="text-xl font-bold text-foreground mb-4"
                style={{ fontFamily: "Georgia, serif" }}
              >
                By Trek
              </h3>
              <p className="text-muted-foreground mb-4">
                The most popular way to reach Jakhoo Temple is by trekking. The
                trek from the main bazaar takes about 2-3 hours through scenic
                pine forests.
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Distance: 3-4 km from Mall Road</li>
                <li>• Difficulty: Moderate</li>
                <li>• Duration: 2-3 hours</li>
              </ul>
            </Card>

            <Card className="p-6 border-border">
              <h3
                className="text-xl font-bold text-foreground mb-4"
                style={{ fontFamily: "Georgia, serif" }}
              >
                By Vehicle
              </h3>
              <p className="text-muted-foreground mb-4">
                You can drive up to the temple parking area, though the final
                stretch requires a short walk.
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Taxi available from Mall Road</li>
                <li>• Parking fee: ₹50-100</li>
                <li>• Final walk: 15-20 minutes</li>
              </ul>
            </Card>

            <Card className="p-6 border-border">
              <h3
                className="text-xl font-bold text-foreground mb-4"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Best Time
              </h3>
              <p className="text-muted-foreground mb-4">
                Visit during clear weather for the best views. Early morning or
                sunset offers magical lighting.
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

      {/* Visitor Information */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2
            className="text-4xl font-bold text-foreground mb-12"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Visitor Information
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3
                className="text-2xl font-bold text-foreground mb-6"
                style={{ fontFamily: "Georgia, serif" }}
              >
                What to Know
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Weather Conditions
                    </p>
                    <p className="text-muted-foreground">
                      Weather can change rapidly. Carry warm clothes and rain
                      gear.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Monkeys</p>
                    <p className="text-muted-foreground">
                      Monkeys are common in the area. Keep your belongings
                      secure.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Physical Fitness
                    </p>
                    <p className="text-muted-foreground">
                      The trek is moderately challenging. Good fitness level
                      recommended.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3
                className="text-2xl font-bold text-foreground mb-6"
                style={{ fontFamily: "Georgia, serif" }}
              >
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
          <h2
            className="text-4xl font-bold text-foreground mb-12"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Nearby Attractions
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <h3
                className="text-lg font-bold text-foreground mb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
                The Ridge
              </h3>
              <p className="text-muted-foreground mb-3">
                The heart of Shimla with stunning views and colonial
                architecture.
              </p>
              <p className="text-sm text-secondary">Distance: 2 km away</p>
            </Card>

            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <h3
                className="text-lg font-bold text-foreground mb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Christ Church
              </h3>
              <p className="text-muted-foreground mb-3">
                Beautiful neo-Gothic church with stunning architecture and
                views.
              </p>
              <p className="text-sm text-secondary">Distance: 2.5 km away</p>
            </Card>

            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <h3
                className="text-lg font-bold text-foreground mb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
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

      {/* Share Section */}
      <section className="py-12 bg-muted/50 border-t border-border">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Share This Attraction
              </h3>
              <p className="text-sm text-muted-foreground">
                Help others discover Jakhoo Temple
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleFavorite}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isFavorite
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-gray-400 text-white hover:bg-gray-500"
                }`}
                title={
                  isFavorite ? "Remove from favorites" : "Add to favorites"
                }
              >
                <Heart
                  className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`}
                />
                <span className="hidden sm:inline">
                  {isFavorite ? "Saved" : "Save"}
                </span>
              </button>
              <button
                onClick={() => {
                  const url = window.location.href;
                  window.open(
                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
                    "_blank",
                    "width=600,height=400"
                  );
                }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                title="Share on Facebook"
              >
                <Facebook className="w-5 h-5" />
                <span className="hidden sm:inline">Facebook</span>
              </button>
              <button
                onClick={() => {
                  const url = window.location.href;
                  const text =
                    "Check out Jakhoo Temple - Highest Point in Shimla! #Shimla #Travel";
                  window.open(
                    `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
                    "_blank",
                    "width=600,height=400"
                  );
                }}
                className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
                title="Share on Twitter"
              >
                <Twitter className="w-5 h-5" />
                <span className="hidden sm:inline">Twitter</span>
              </button>
              <button
                onClick={() => {
                  const url = window.location.href;
                  const subject =
                    "Check out Jakhoo Temple - Highest Point in Shimla";
                  const body = `I found this amazing attraction: ${url}`;
                  window.open(
                    `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
                  );
                }}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                title="Share via Email"
              >
                <Mail className="w-5 h-5" />
                <span className="hidden sm:inline">Email</span>
              </button>
              <button
                onClick={() => {
                  const url = window.location.href;
                  if (navigator.share) {
                    navigator.share({
                      title: "Jakhoo Temple - Highest Point in Shimla",
                      text: "Check out this amazing attraction!",
                      url: url,
                    });
                  } else {
                    navigator.clipboard.writeText(url);
                    alert("Link copied to clipboard!");
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                title="Share or Copy Link"
              >
                <Share2 className="w-5 h-5" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <AttractionLocationMap
          destination="Jakhoo Temple"
          latitude={31.8061}
          longitude={77.1675}
          zoom={15}
        />
      </div>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2
            className="text-4xl font-bold mb-4"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Ready to Visit Jakhoo Temple?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Plan your visit to experience the spiritual and natural beauty of
            Shimla's highest point.
          </p>
          <div className="flex justify-center">
            <OpenInGoogleMapsButton
              destination="Jakhoo Temple"
              latitude={31.8061}
              longitude={77.1675}
            />
          </div>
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
                <li>
                  <a href="/" className="hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/#attractions" className="hover:text-white">
                    Attractions
                  </a>
                </li>
                <li>
                  <a href="/#itineraries" className="hover:text-white">
                    Itineraries
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-sm text-white/70">
                Email: thakurrashi671@gmail.com
                <br />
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
