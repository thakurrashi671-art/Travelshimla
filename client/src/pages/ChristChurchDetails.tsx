import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, ChevronRight, AlertCircle, Camera, Landmark, Info, Share2, Facebook, Twitter, Mail, Heart } from "lucide-react";
import { SEO } from "@/components/SEO";
import { OpenInGoogleMapsButton } from "@/components/OpenInGoogleMapsButton";
import { AttractionLocationMap } from "@/components/AttractionLocationMap";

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

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!isFavorite) {
      if (!favorites.includes('christchurch')) {
        favorites.push('christchurch');
      }
    } else {
      const index = favorites.indexOf('christchurch');
      if (index > -1) {
        favorites.splice(index, 1);
      }
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
  };

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favorites.includes('christchurch'));
  }, []);

  const galleryImages = [
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/christ-church-spring-W2wLoZ5SWAoNwHMQ79WUFg.webp",
      alt: "Spring - Blooming flowers around Christ Church",
      season: "Spring",
      description: "April to May - Blooming flowers and fresh green foliage"
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/christ-church-autumn-UcF7Kb4B7cP6wez5qZHe2m.webp",
      alt: "Autumn - Golden foliage around Christ Church",
      season: "Autumn",
      description: "September to October - Golden colors and misty valleys"
    }
  ];

  const handlePrevious = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Christ Church Shimla - Historic Landmark"
        description="Explore Christ Church, Shimla's iconic neo-Gothic landmark built in 1857. Admire stunning stained glass windows, Victorian architecture, and panoramic hill views."
        keywords="Christ Church Shimla, neo-Gothic church India, Shimla landmarks, colonial architecture, stained glass windows Shimla"
        canonicalPath="/attractions/christ-church"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Church",
          "name": "Christ Church",
          "description": "Historic neo-Gothic church built in 1857, one of Shimla's most iconic landmarks",
          "address": { "@type": "PostalAddress", "addressLocality": "Shimla", "addressRegion": "Himachal Pradesh", "addressCountry": "IN" },
          "geo": { "@type": "GeoCoordinates", "latitude": 31.7975, "longitude": 77.1800 },
          "foundingDate": "1857"
        }}
      />
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm animate-fade-in-down">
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
      <section className="relative overflow-hidden pb-8 pt-20 sm:pb-12 sm:pt-24">
        <div className="absolute inset-0 z-0 animate-fade-in">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-attractions-banner-dMwj6irVuGAoEYXgyi82Fx.webp"
            alt="Christ Church Shimla - stunning neo-Gothic church built in 1857 with stained glass windows and Victorian architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-2xl animate-fade-in-up">
            <h1 className="mb-3 text-4xl font-bold text-white sm:mb-4 sm:text-5xl" style={{ fontFamily: "Georgia, serif" }}>
              Christ Church
            </h1>
            <p className="mb-5 text-base text-white/90 sm:mb-6 sm:text-xl">
              A stunning neo-Gothic architectural masterpiece and one of Shimla's most iconic landmarks, built in 1857
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4">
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

            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-8 bg-secondary/10 border-b border-border animate-fade-in">
        <div className="container">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 sm:gap-6 [&>*]:animate-fade-in-up">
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
      <section className="animate-fade-in py-10 sm:py-16">
        <div className="container">
          <h2 className="mb-6 text-3xl font-bold text-foreground sm:mb-8 sm:text-4xl animate-fade-in-left" style={{ fontFamily: "Georgia, serif" }}>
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

      {/* Image Gallery */}
      <section className="bg-white py-10 sm:py-16">
        <div className="container">
          <h2 className="mb-8 text-3xl font-bold text-foreground sm:mb-12 sm:text-4xl" style={{ fontFamily: "Georgia, serif" }}>Seasonal Views</h2>
          <div className="grid gap-5 lg:grid-cols-3 sm:gap-8">
            {/* Main Image Display */}
            <div className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src={galleryImages[selectedImageIndex].src}
                  alt={galleryImages[selectedImageIndex].alt}
                  className="h-64 w-full object-cover sm:h-80 lg:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{galleryImages[selectedImageIndex].season}</h3>
                    <p className="text-sm">{galleryImages[selectedImageIndex].description}</p>
                  </div>
                </div>
              </div>
              {/* Navigation Buttons */}
              <div className="mt-5 flex items-center justify-between gap-2 sm:mt-6 sm:gap-4">
                <button
                  onClick={handlePrevious}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <ChevronRight className="w-5 h-5 rotate-180" />
                  Previous
                </button>
                <span className="text-sm text-muted-foreground">
                  {selectedImageIndex + 1} of {galleryImages.length}
                </span>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Next
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            {/* Thumbnails */}
            <div className="space-y-4">
              {galleryImages.map((image, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-full overflow-hidden rounded-lg transition-all ${
                    selectedImageIndex === idx
                      ? "ring-2 ring-primary scale-105"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-24 object-cover"
                  />
                  <div className="bg-muted p-2 text-center text-sm font-semibold text-foreground">
                    {image.season}
                  </div>
                </button>
              ))}
            </div>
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

      {/* Share Section */}
      <section className="py-12 bg-muted/50 border-t border-border">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">Share This Attraction</h3>
              <p className="text-sm text-muted-foreground">Help others discover Christ Church</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleFavorite}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isFavorite
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-gray-400 text-white hover:bg-gray-500'
                }`}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                <span className="hidden sm:inline">{isFavorite ? 'Saved' : 'Save'}</span>
              </button>
              <button
                onClick={() => {
                  const url = window.location.href;
                  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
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
                  const text = "Check out Christ Church - Historic Neo-Gothic Landmark in Shimla! #Shimla #Travel";
                  window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank', 'width=600,height=400');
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
                  const subject = "Check out Christ Church - Historic Neo-Gothic Landmark in Shimla";
                  const body = `I found this amazing attraction: ${url}`;
                  window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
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
                      title: 'Christ Church - Shimla',
                      text: 'Check out this amazing attraction!',
                      url: url
                    });
                  } else {
                    navigator.clipboard.writeText(url);
                    alert('Link copied to clipboard!');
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
        <AttractionLocationMap destination="Christ Church, Shimla" latitude={31.7975} longitude={77.18} zoom={15} />
      </div>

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
            <OpenInGoogleMapsButton destination="Christ Church, Shimla" latitude={31.7975} longitude={77.18} />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Learn More History
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
