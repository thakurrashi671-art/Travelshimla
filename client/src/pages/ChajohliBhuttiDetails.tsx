import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Clock, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { MapView } from "@/components/Map";
import SaveToFavoritesButton from "@/components/SaveToFavoritesButton";
import { SEO } from "@/components/SEO";
import { toast } from "sonner";

/**
 * Chajohli/Bhutti Attraction Detail Page
 * Features: Google Maps, interactive gallery, booking, favorites
 */
export function ChajohliBhuttiDetails() {
  const [, setLocation] = useLocation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mapReady, setMapReady] = useState(false);

  // Gallery images for Chajohli/Bhutti
  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
      alt: "Chajohli/Bhutti - Mountain landscape view",
      season: "Summer",
    },
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop&q=80",
      alt: "Chajohli/Bhutti - Scenic mountain range",
      season: "Monsoon",
    },
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop&q=60",
      alt: "Chajohli/Bhutti - Snow-covered peaks",
      season: "Winter",
    },
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleBooking = () => {
    toast.info("Booking feature coming soon!");
  };

  const handleMapReady = (map: any) => {
    setMapReady(true);
    // Initialize map with location and marker
    if (map) {
      const location = { lat: 31.7975, lng: 77.1670 }; // Chajohli/Bhutti coordinates
      map.setCenter(location);
      map.setZoom(14);
      
      // Add marker for the attraction
      new google.maps.Marker({
        position: location,
        map: map,
        title: "Chajohli/Bhutti",
        icon: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
      });
    }
  };

  return (
    <>
      <SEO
        title="Chajohli/Bhutti - Shimla's Hidden Gem | Travel Shimla"
        description="Discover Chajohli/Bhutti, a scenic mountain destination near Shimla. Explore pristine landscapes, hiking trails, and panoramic views with our comprehensive guide."
        keywords="Chajohli, Bhutti, Shimla attractions, mountain destination, hiking, scenic views"
        ogImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=630&fit=crop"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: "Chajohli/Bhutti",
          description: "A scenic mountain destination offering pristine landscapes and panoramic views near Shimla",
          image: galleryImages[0].url,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Shimla",
            addressRegion: "Himachal Pradesh",
            postalCode: "171001",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 31.7975,
            longitude: 77.1670,
          },
          url: "https://travelshimla.com/chajohli-bhutti",
          telephone: "+91-177-2620047",
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "06:00",
            closes: "18:00",
          },
        }}
      />

      <div className="min-h-screen bg-background">
        {/* Back Button */}
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/attractions")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Attractions
          </Button>
        </div>

        {/* Hero Section with Image Gallery */}
        <div className="relative h-96 bg-muted overflow-hidden">
          <img
            src={galleryImages[currentImageIndex].url}
            alt={galleryImages[currentImageIndex].alt}
            className="w-full h-full object-cover"
          />

          {/* Gallery Navigation */}
          <div className="absolute inset-0 flex items-center justify-between px-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevImage}
              className="bg-white/80 hover:bg-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextImage}
              className="bg-white/80 hover:bg-white"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {currentImageIndex + 1} / {galleryImages.length}
          </div>

          {/* Season Badge */}
          <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
            {galleryImages[currentImageIndex].season}
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title and Meta */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-4xl font-bold text-foreground mb-2">Chajohli/Bhutti</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>Near Shimla, Himachal Pradesh</span>
                    </div>
                  </div>
                  <SaveToFavoritesButton
                    type="itinerary"
                    id={999}
                    title="Chajohli/Bhutti"
                    description="Scenic mountain destination near Shimla"
                  />
                </div>
              </div>

              {/* Overview Card */}
              <Card className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold">Overview</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Chajohli/Bhutti is a scenic mountain destination that offers breathtaking panoramic views of the Himalayan range. Located near Shimla, this hidden gem is perfect for nature lovers and adventure enthusiasts seeking pristine landscapes and tranquility away from the bustling city.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The destination is known for its lush green meadows, dense forests, and stunning vistas that change dramatically with the seasons. Whether you're visiting during the vibrant summers or the snow-covered winters, Chajohli/Bhutti offers a unique experience every season.
                </p>
              </Card>

              {/* Key Highlights */}
              <Card className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold">Key Highlights</h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span className="text-muted-foreground">Panoramic mountain views and scenic landscapes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span className="text-muted-foreground">Excellent hiking and trekking trails</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span className="text-muted-foreground">Rich biodiversity and flora</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span className="text-muted-foreground">Perfect for photography and nature walks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span className="text-muted-foreground">Peaceful and serene atmosphere</span>
                  </li>
                </ul>
              </Card>

              {/* Best Time to Visit */}
              <Card className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold">Best Time to Visit</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-2">Summer (May-July)</h3>
                    <p className="text-sm text-blue-800">Pleasant weather, lush green meadows, ideal for hiking and outdoor activities</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h3 className="font-semibold text-orange-900 mb-2">Autumn (Sep-Oct)</h3>
                    <p className="text-sm text-orange-800">Clear skies, comfortable temperatures, stunning views of the valley</p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <h3 className="font-semibold text-red-900 mb-2">Winter (Dec-Feb)</h3>
                    <p className="text-sm text-red-800">Snow-covered landscape, pristine beauty, limited accessibility</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-900 mb-2">Monsoon (Jul-Aug)</h3>
                    <p className="text-sm text-green-800">Lush vegetation, misty mountains, occasional landslides possible</p>
                  </div>
                </div>
              </Card>

              {/* How to Reach */}
              <Card className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold">How to Reach</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">By Road</h3>
                    <p className="text-muted-foreground">Chajohli/Bhutti is approximately 15-20 km from Shimla. You can hire a taxi or drive your own vehicle. The road is well-maintained and offers scenic views throughout the journey.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">By Hiking</h3>
                    <p className="text-muted-foreground">Several trekking trails connect Shimla to Chajohli/Bhutti. The trek takes approximately 4-5 hours and is moderately challenging, suitable for experienced hikers.</p>
                  </div>
                </div>
              </Card>

              {/* Important Information */}
              <Card className="p-6 space-y-4 border-amber-200 bg-amber-50">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-amber-900 mb-2">Important Information</h3>
                    <ul className="space-y-2 text-sm text-amber-800">
                      <li>• Carry sufficient water and snacks for outdoor activities</li>
                      <li>• Wear appropriate clothing and sturdy hiking boots</li>
                      <li>• Check weather conditions before planning your visit</li>
                      <li>• Respect local customs and environment</li>
                      <li>• Mobile connectivity may be limited in some areas</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info Card */}
              <Card className="p-6 space-y-4 sticky top-4">
                <h3 className="text-xl font-semibold">Quick Info</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Distance from Shimla</p>
                    <p className="font-semibold">15-20 km</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Best Season</p>
                    <p className="font-semibold">May to October</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Altitude</p>
                    <p className="font-semibold">2,200 - 2,500 m</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Entry Fee</p>
                    <p className="font-semibold">Free</p>
                  </div>
                  <Button
                    onClick={handleBooking}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
                  >
                    Book a Tour
                  </Button>
                </div>
              </Card>

              {/* Map Card */}
              <Card className="p-6 space-y-4">
                <h3 className="text-xl font-semibold">Location</h3>
                <div className="h-64 bg-muted rounded-lg overflow-hidden border border-border">
                  <MapView
                    onMapReady={handleMapReady}
                    initialCenter={{ lat: 31.7975, lng: 77.1670 }}
                    initialZoom={14}
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  <p className="font-semibold mb-1">Coordinates</p>
                  <p>31.7975° N, 77.1670° E</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
