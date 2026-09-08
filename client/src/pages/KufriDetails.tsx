import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, ChevronRight, AlertCircle, Camera, Mountain, Zap, Trees, ChevronLeft, Share2, Facebook, Twitter, Mail, Heart } from "lucide-react";
import { SEO } from "@/components/SEO";
import { OpenInGoogleMapsButton } from "@/components/OpenInGoogleMapsButton";
import { AttractionLocationMap } from "@/components/AttractionLocationMap";
import { TrailStats } from "@/components/TrailStats";

export default function KufriDetails() {
  const [, navigate] = useLocation();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!isFavorite) {
      if (!favorites.includes('kufri')) {
        favorites.push('kufri');
      }
    } else {
      const index = favorites.indexOf('kufri');
      if (index > -1) {
        favorites.splice(index, 1);
      }
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
  };

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favorites.includes('kufri'));
  }, []);

  const galleryImages = [
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/kufri-shimla-eXMr8qbhnNwRjFUBeWfHBQ.webp",
      alt: "Winter - Snow-covered slopes",
      season: "Winter",
      description: "December to February - Perfect for skiing and snow sports"
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/kufri-spring-m2bE7xXSGJ5fvzWhBiZGUP.webp",
      alt: "Spring - Blooming flowers",
      season: "Spring",
      description: "April to May - Lush green meadows with wildflowers"
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/kufri-autumn-PLB5wwFrXznk8sAySwhUfJ.webp",
      alt: "Autumn - Golden foliage",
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

  const highlights = [
    {
      icon: <Mountain className="w-6 h-6" />,
      title: "Adventure Activities",
      description: "Paragliding, horse riding, trekking, and zip-lining for thrill-seekers of all levels."
    },
    {
      icon: <Trees className="w-6 h-6" />,
      title: "Apple Orchards",
      description: "Visit scenic apple orchards and experience rural Himalayan agriculture."
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Panoramic Views",
      description: "Stunning 360-degree views of the snow-capped Himalayas and surrounding valleys."
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Wildlife Zoo",
      description: "Himalayan Wildlife Zoo showcasing native animals and birds of the region."
    }
  ];

  const activities = [
    {
      name: "Paragliding",
      description: "Experience the thrill of flying over Kufri's scenic landscape with professional guides",
      duration: "2-3 hours",
      difficulty: "Moderate"
    },
    {
      name: "Horse Riding",
      description: "Explore the beautiful trails on horseback through apple orchards and mountain paths",
      duration: "1-2 hours",
      difficulty: "Easy"
    },
    {
      name: "Trekking",
      description: "Various trekking routes ranging from easy nature walks to challenging mountain trails",
      duration: "2-4 hours",
      difficulty: "Varies"
    },
    {
      name: "Zip-lining",
      description: "Adrenaline-pumping zip-line adventure with scenic views",
      duration: "1-2 hours",
      difficulty: "Moderate"
    },
    {
      name: "Wildlife Zoo Visit",
      description: "Explore the Himalayan Wildlife Zoo to see native animals and birds",
      duration: "2-3 hours",
      difficulty: "Easy"
    },
    {
      name: "Photography",
      description: "Capture stunning mountain landscapes and wildlife photography opportunities",
      duration: "2-4 hours",
      difficulty: "Easy"
    }
  ];

  const facilities = [
    {
      name: "Horse Riding Center",
      description: "Professional guides and well-maintained horses for all experience levels"
    },
    {
      name: "Paragliding School",
      description: "Certified instructors and safety equipment for paragliding adventures"
    },
    {
      name: "Himalayan Wildlife Zoo",
      description: "Home to snow leopards, Himalayan bears, eagles, and other native species"
    },
    {
      name: "Adventure Sports Center",
      description: "Zip-lining, rock climbing, and other adventure activities"
    },
    {
      name: "Restaurants & Cafes",
      description: "Local and international cuisine with mountain views"
    },
    {
      name: "Accommodation",
      description: "Hotels, resorts, and homestays for all budget ranges"
    }
  ];

  const nearbyAttractions = [
    {
      name: "Shimla City",
      distance: "30 km",
      description: "Historic hill station with colonial architecture and shopping"
    },
    {
      name: "Jakhoo Temple",
      distance: "35 km",
      description: "Highest point in Shimla with panoramic views"
    },
    {
      name: "Chadwick Falls",
      distance: "25 km",
      description: "Beautiful waterfall in the middle of pine forests"
    },
    {
      name: "Chail",
      distance: "40 km",
      description: "Scenic hill station known for adventure sports"
    },
    {
      name: "Narkanda",
      distance: "55 km",
      description: "Apple orchards and skiing destination in winter"
    },
    {
      name: "Tattapani",
      distance: "45 km",
      description: "Hot springs and adventure activities"
    }
  ];

  const bestTimeToVisit = [
    {
      season: "Spring (March-May)",
      weather: "Pleasant, 12-18°C",
      highlights: "Apple blossoms, clear skies, ideal for paragliding"
    },
    {
      season: "Summer (June-August)",
      weather: "Cool, 15-20°C",
      highlights: "Lush greenery, adventure activities, occasional rain"
    },
    {
      season: "Autumn (September-October)",
      weather: "Crisp, 10-16°C",
      highlights: "Clear views, comfortable weather, harvest season"
    },
    {
      season: "Winter (November-February)",
      weather: "Cold, 2-8°C, occasional snow",
      highlights: "Snow-covered landscape, fewer crowds"
    }
  ];

  const visitingInfo = [
    {
      label: "Location",
      value: "30 km from Shimla"
    },
    {
      label: "Altitude",
      value: "2,622 meters"
    },
    {
      label: "Entry Fee",
      value: "Free (activities have separate charges)"
    },
    {
      label: "Best Time",
      value: "March to October"
    },
    {
      label: "Average Visit Duration",
      value: "Half day to Full day"
    },
    {
      label: "Accessibility",
      value: "Well-connected by road"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Kufri - Adventure Hub Near Shimla"
        description="Explore Kufri, Shimla's adventure paradise. Enjoy horse riding, skiing, yak rides, and stunning Himalayan views at this popular hill station destination."
        keywords="Kufri Shimla, Kufri adventure, horse riding Kufri, skiing Shimla, Himalayan views, Kufri tourism"
        canonicalPath="/attraction/kufri"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          "name": "Kufri",
          "description": "Adventure hub near Shimla with horse riding, skiing, and Himalayan views",
          "address": { "@type": "PostalAddress", "addressLocality": "Kufri", "addressRegion": "Himachal Pradesh", "addressCountry": "IN" },
          "geo": { "@type": "GeoCoordinates", "latitude": 31.097858, "longitude": 77.267815 }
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
            <span className="text-foreground font-semibold">Kufri</span>
          </div>
          {/* Title */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary" style={{ fontFamily: "Georgia, serif" }}>
              Kufri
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
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/kufri-shimla-eXMr8qbhnNwRjFUBeWfHBQ.webp"
            alt="Kufri adventure hub near Shimla with snow-capped Himalayan peaks, yaks and horses on snowy slopes"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-2xl animate-fade-in-up">
            <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Kufri
            </h1>
            <p className="text-xl text-white/90 mb-6">
              Adventure paradise in the Himalayas - experience thrilling activities, scenic apple orchards, and wildlife encounters
            </p>
            <div className="flex gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <MapPin className="w-5 h-5 text-white" />
                <span className="text-white">30 km from Shimla</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-white">Half to Full Day</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Zap className="w-5 h-5 text-white" />
                <span className="text-white">Adventure Hub</span>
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
              <div className="text-2xl font-bold text-primary mb-1">2,622m</div>
              <p className="text-sm text-muted-foreground">Altitude</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">30 km</div>
              <p className="text-sm text-muted-foreground">From Shimla</p>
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
            About Kufri
          </h2>
          <div className="max-w-3xl">
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              Kufri is a scenic hill station located 30 kilometers from Shimla, perched at an altitude of 2,622 meters. The name "Kufri" means "small" in the local Pahari language, but don't let the name fool you - this destination packs a big punch when it comes to adventure and natural beauty.
            </p>
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              Known as the adventure capital of Himachal Pradesh, Kufri offers a perfect blend of thrilling activities and natural beauty. From paragliding over scenic landscapes to exploring apple orchards, visiting the Himalayan Wildlife Zoo, and enjoying panoramic mountain views, Kufri has something for every type of traveler.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              The region is famous for its apple orchards, which blanket the hillsides with white blossoms during spring. The Himalayan Wildlife Zoo is a major attraction, home to endangered species like snow leopards and Himalayan bears. Whether you're seeking adrenaline-pumping adventures or peaceful nature walks, Kufri is the perfect destination.
            </p>
          </div>
        </div>
      </section>

      <TrailStats
        trailName="Charabra–Kufri loop"
        distance="11.1 km / 6.9 mi"
        elevationGain="604 m / 1,981 ft"
        estimatedTime="Not published"
        routeType="Loop"
        difficulty="Hard"
        notes="Unmarked / scramble sections"
        sourceLabel="AllTrails"
        sourceUrl="https://www.alltrails.com/trail/india/himachal-pradesh/charabra-kulfri"
        trailId="charabra-kufri"
      />

      {/* Image Gallery */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-8" style={{ fontFamily: "Georgia, serif" }}>Kufri Through the Seasons</h2>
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
                  <p className="text-sm text-muted-foreground">Apple blossoms, clear skies, ideal for paragliding</p>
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
                  <p className="text-sm text-muted-foreground">Lush greenery, adventure activities, occasional rain</p>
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
                  <p className="text-sm text-muted-foreground">Clear views, comfortable weather, harvest season</p>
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
                  <p className="text-sm text-muted-foreground">Snow-covered landscape, fewer crowds</p>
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
            Adventure Activities
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {activities.map((activity, idx) => (
              <Card key={idx} className="p-6 border-border hover:border-primary transition-colors">
                <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                  {activity.name}
                </h3>
                <p className="text-foreground mb-3">{activity.description}</p>
                <div className="flex gap-4 text-sm">
                  <span className="text-secondary font-semibold">Duration: {activity.duration}</span>
                  <span className="text-secondary font-semibold">Level: {activity.difficulty}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "Georgia, serif" }}>
            Facilities & Services
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {facilities.map((facility, idx) => (
              <Card key={idx} className="p-6 border-border">
                <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                  {facility.name}
                </h3>
                <p className="text-foreground">{facility.description}</p>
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

      {/* Best Time to Visit */}
      <section className="py-16 bg-muted/30">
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
            Visitor Tips
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 bg-white">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                Safety Guidelines
              </h4>
              <ul className="space-y-2 text-sm text-foreground">
                <li>• Always use certified guides for adventure activities</li>
                <li>• Wear appropriate safety gear and equipment</li>
                <li>• Check weather conditions before outdoor activities</li>
                <li>• Stay hydrated and bring sun protection</li>
                <li>• Inform someone about your plans</li>
                <li>• Follow all safety instructions from guides</li>
              </ul>
            </Card>

            <Card className="p-6 bg-white">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Mountain className="w-5 h-5 text-primary" />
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
          </div>
        </div>
      </section>

      {/* Share Section */}
      <section className="py-12 bg-muted/50 border-t border-border">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">Share This Attraction</h3>
              <p className="text-sm text-muted-foreground">Help others discover Kufri</p>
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
                  const text = "Check out Kufri - Adventure Hub Near Shimla!";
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
                  const text = "Check out Kufri - Adventure Hub Near Shimla! #Shimla #Travel";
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
                  const subject = "Check out Kufri - Adventure Hub Near Shimla";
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
                      title: 'Kufri - Adventure Hub Near Shimla',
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
        <AttractionLocationMap destination="Kufri" latitude={31.097858} longitude={77.267815} zoom={13} />
      </div>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "Georgia, serif" }}>
            Ready for Adventure?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Kufri offers unforgettable adventure experiences and natural beauty. Plan your visit today and create memories that will last a lifetime.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <OpenInGoogleMapsButton destination="Kufri" latitude={31.097858} longitude={77.267815} />
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Book Adventure Activities
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Find Accommodation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
