import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, ChevronRight, AlertCircle, Camera, Landmark, ShoppingBag, Utensils, ChevronLeft, Share2, Facebook, Twitter, Mail, Heart } from "lucide-react";
import { SEO } from "@/components/SEO";
import { OpenInGoogleMapsButton } from "@/components/OpenInGoogleMapsButton";
import { AttractionLocationMap } from "@/components/AttractionLocationMap";

export default function TheRidgeDetails() {
  const [, navigate] = useLocation();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!isFavorite) {
      if (!favorites.includes('theridge')) {
        favorites.push('theridge');
      }
    } else {
      const index = favorites.indexOf('theridge');
      if (index > -1) {
        favorites.splice(index, 1);
      }
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
  };

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favorites.includes('theridge'));
  }, []);

  const galleryImages = [
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/ridge-spring-TUf2CqQXVRL32DnQjvGGV3.webp",
      alt: "Spring - Blooming flowers",
      season: "Spring",
      description: "April to May - Colonial buildings with blooming flowers and clear skies"
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/ridge-autumn-6Wat2eh4Hf2AS3rPu8vCAL.webp",
      alt: "Autumn - Golden foliage",
      season: "Autumn",
      description: "September to October - Golden colors with clear mountain views"
    }
  ];

  const handlePrevious = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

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
      <SEO
        title="The Ridge - Heart of Shimla"
        description="Visit The Ridge, Shimla's iconic open plaza with panoramic Himalayan views, colonial architecture, vibrant culture, and free entry year-round."
        keywords="The Ridge Shimla, Shimla city center, colonial architecture Shimla, panoramic views Shimla, free attractions Shimla"
        canonicalPath="/attractions/the-ridge"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          "name": "The Ridge",
          "description": "Historic open plaza at the heart of Shimla with panoramic Himalayan views",
          "address": { "@type": "PostalAddress", "addressLocality": "Shimla", "addressRegion": "Himachal Pradesh", "addressCountry": "IN" },
          "geo": { "@type": "GeoCoordinates", "latitude": 31.7975, "longitude": 77.1800 },
          "isAccessibleForFree": true
        }}
      />
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm animate-fade-in-down">
        <div className="container py-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <button
              onClick={() => navigate("/")}
              className="hover:text-foreground transition-colors"
            >
              Home
            </button>
            <ChevronRight className="w-4 h-4" />
            <button
              onClick={() => navigate("/#attractions")}
              className="hover:text-foreground transition-colors"
            >
              Attractions
            </button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-semibold">The Ridge</span>
          </div>
          {/* Title */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary" style={{ fontFamily: "Georgia, serif" }}>
              The Ridge
            </h1>
            <button
              onClick={() => navigate("/#attractions")}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
              Back to Attractions
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0 animate-fade-in">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-nature-section-QQkrWUxKfq4PMusz7BQVSF.webp"
            alt="The Ridge Shimla - historic open plaza with panoramic mountain views and colonial architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-2xl animate-fade-in-up">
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

            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-8 bg-secondary/10 border-b border-border animate-fade-in">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 [&>*]:animate-fade-in-up">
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
      <section className="py-16 animate-fade-in">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-8 animate-fade-in-left" style={{ fontFamily: "Georgia, serif" }}>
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

      {/* Image Gallery */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-8" style={{ fontFamily: "Georgia, serif" }}>The Ridge Through the Seasons</h2>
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
                <h3 className="text-2xl font-semibold text-white mb-1">{galleryImages[selectedImageIndex].season}</h3>
                <p className="text-white/90">{galleryImages[selectedImageIndex].description}</p>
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
                      ? 'ring-2 ring-primary scale-110'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="text-white text-xs font-semibold">{image.season}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best Time to Visit */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>Best Time to Visit</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 border-border">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">Spring</h3>
                <p className="text-sm text-muted-foreground">March - May</p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">Temperature</p>
                  <p className="text-sm text-muted-foreground">12-18°C</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Highlights</p>
                  <p className="text-sm text-muted-foreground">Blooming flowers, pleasant weather, ideal for shopping</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">Summer</h3>
                <p className="text-sm text-muted-foreground">June - August</p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">Temperature</p>
                  <p className="text-sm text-muted-foreground">15-20°C</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Highlights</p>
                  <p className="text-sm text-muted-foreground">Lush greenery, vibrant atmosphere, occasional rain</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">Autumn</h3>
                <p className="text-sm text-muted-foreground">September - October</p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">Temperature</p>
                  <p className="text-sm text-muted-foreground">10-16°C</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Highlights</p>
                  <p className="text-sm text-muted-foreground">Clear views, golden foliage, best photography season</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground mb-2">Winter</h3>
                <p className="text-sm text-muted-foreground">November - February</p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">Temperature</p>
                  <p className="text-sm text-muted-foreground">2-8°C, occasional snow</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Highlights</p>
                  <p className="text-sm text-muted-foreground">Snow-covered landscape, fewer crowds, festive season</p>
                </div>
              </div>
            </Card>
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

      {/* Share Section */}
      <section className="py-12 bg-muted/50 border-t border-border">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">Share This Attraction</h3>
              <p className="text-sm text-muted-foreground">Help others discover The Ridge</p>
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
                  const text = "Check out The Ridge - Heart of Shimla! #Shimla #Travel";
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
                  const subject = "Check out The Ridge - Heart of Shimla";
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
                      title: 'The Ridge - Heart of Shimla',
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
        <AttractionLocationMap destination="The Ridge, Shimla" latitude={31.7975} longitude={77.18} zoom={15} />
      </div>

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
            <OpenInGoogleMapsButton destination="The Ridge, Shimla" latitude={31.7975} longitude={77.18} />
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
