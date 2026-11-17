import { Button } from "@/components/ui/button";
import { useState, useEffect, useMemo, useRef } from "react";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, ChevronDown, ChevronRight, Compass, Mountain, Camera, Search, X, Sparkles, Loader, Plane, BedDouble, CalendarDays } from "lucide-react";
import DarkModeToggle from "@/components/DarkModeToggle";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import AuthFormEnhanced from "@/components/AuthFormEnhanced";
import { HeroAuthPanel } from "@/components/HeroAuthPanel";
import { SEO } from "@/components/SEO";
import { MapView } from "@/components/Map";
import AttractionsSkeletonLoader from "@/components/AttractionsSkeletonLoader";
import QuickBookingSection from "@/components/QuickBookingSection";
import AttractionsMap from '@/components/AttractionsMap';
import type { Attraction } from '@/components/AttractionsMap';
import AttractionsWeatherWidget from '@/components/AttractionsWeatherWidget';
import InstallAppButton from "@/components/InstallAppButton";
import CinematicSlideshow from "@/components/CinematicSlideshow";
import { CommentSection } from "@/components/CommentSection";
import { ImageUpload } from "@/components/ImageUpload";
import { CommunitySlideshow } from "@/components/CommunitySlideshow";
import { WebsiteQRCode } from "@/components/WebsiteQRCode";
import { AttractionLikeButton } from "@/components/AttractionLikeButton";
import { ClearAllLikesButton } from "@/components/ClearAllLikesButton";
import { openCookiePreferences } from "@/lib/cookieConsent";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { prefetchRoute } from "@/lib/routePrefetch";

/**
 * Alpine Elegance Design Theme with Sign-Up Integration
 * - Deep forest green (#1B4D3E) for primary actions
 * - Warm stone (#D4A574) for secondary elements
 * - Clean white backgrounds with generous whitespace
 * - Georgia serif for headings, Inter sans-serif for body
 * - Smooth, deliberate animations (300-500ms)
 */

export default function Home() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const responsiveAuthPreview = import.meta.env.DEV && typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("responsive-auth")
    : null;
  const usesResponsiveAuthPreview = responsiveAuthPreview === "signed-in" || responsiveAuthPreview === "signed-out";
  const showAuthenticatedState = usesResponsiveAuthPreview
    ? responsiveAuthPreview === "signed-in"
    : isAuthenticated;
  const displayUserName = user?.name || "Responsive Tester";
  const handleLogout = () => {
    if (usesResponsiveAuthPreview) {
      window.location.search = "?responsive-auth=signed-out";
      return;
    }
    logout();
  };
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestedItinerary, setSuggestedItinerary] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [tripDuration, setTripDuration] = useState<'half-day' | 'full-day'>('full-day');
  const [itineraryItems, setItineraryItems] = useState<string[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'default' | 'popularity' | 'distance' | 'bestTime'>('default');
  const [airQualityFilter, setAirQualityFilter] = useState<'all' | 'good-air-low-pollen'>('all');
  const [isLoadingAttractions, setIsLoadingAttractions] = useState(true);
  const categories = ['Nature', 'Historical', 'Adventure'];

  const scrollToBooking = (sectionId: "quick-booking" | "quick-booking-hotels") => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Simulate loading attractions data
  useEffect(() => {
    // In a real app, this would be replaced with actual API call
    const timer = setTimeout(() => {
      setIsLoadingAttractions(false);
    }, 800); // Simulate 800ms loading time
    return () => clearTimeout(timer);
  }, []);

  // Popularity scores for attractions (based on typical visitor counts)
  const popularityScores: { [key: string]: number } = {
    'christ-church': 95,
    'jakhoo': 98,
    'the-ridge': 99,
    'kufri': 85,
    'narkanda': 70,
    'thanadhar': 68,
    'kinnaur': 80,
    'lahaul-spiti': 60
  };

  // Best time to visit order (earlier in year = higher priority)
  const bestTimeOrder: { [key: string]: number } = {
    'the-ridge': 1,
    'christ-church': 2,
    'jakhoo': 3,
    'kufri': 4,
    'kinnaur': 5,
    'narkanda': 6,
    'thanadhar': 7,
    'lahaul-spiti': 8
  };

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(savedFavorites);
  }, []);

  const attractionIds = useMemo(() => ['christ-church', 'jakhoo', 'the-ridge', 'kufri', 'narkanda', 'thanadhar', 'kinnaur', 'lahaul-spiti'], []);

  // Function to highlight matching search terms
  const highlightText = (text: string, query: string) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) => 
      regex.test(part) ? <mark key={idx} className="bg-yellow-200 font-semibold">{part}</mark> : part
    );
  };

  const generateItinerary = async () => {
    if (favorites.length === 0) {
      alert('Please save some favorite attractions first!');
      return;
    }
    setIsGenerating(true);
    try {
      const favoriteAttractions = attractions.filter((_, idx) => 
        favorites.includes(attractionIds[idx])
      );
      const attractionDetails = favoriteAttractions.map(a => `${a.name} (${a.distanceFromCenter} from center, ${a.visitTime} visit time)`).join(', ');
      const durationText = tripDuration === 'half-day' ? '4-5 hours' : 'full day (8-10 hours)';
      const prompt = `Create a ${tripDuration} (${durationText}) itinerary for Shimla visiting: ${attractionDetails}. Include: start time, estimated travel time between each location (assume 30-40 min per km on mountain roads), time at each location, lunch/break recommendations, and practical tips. Format clearly with times and distances.`;
      const response = await fetch('/api/trpc/system.generateItinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: { prompt } })
      });
      const data = await response.json();
      if (data.result?.data) {
        setSuggestedItinerary(data.result.data);
        const lines = data.result.data.split('\n').filter((line: string) => line.trim());
        setItineraryItems(lines);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate itinerary.');
    } finally {
      setIsGenerating(false);
    }
  };

  const getSortedAttractions = (attractionsToSort: any[]) => {
    if (sortBy === 'default') return attractionsToSort;
    
    const sorted = [...attractionsToSort];
    
    if (sortBy === 'popularity') {
      sorted.sort((a, b) => {
        const idxA = attractions.indexOf(a);
        const idxB = attractions.indexOf(b);
        const scoreA = popularityScores[attractionIds[idxA]] || 0;
        const scoreB = popularityScores[attractionIds[idxB]] || 0;
        return scoreB - scoreA; // Higher popularity first
      });
    } else if (sortBy === 'distance') {
      sorted.sort((a, b) => {
        const distA = parseInt(a.distanceFromCenter);
        const distB = parseInt(b.distanceFromCenter);
        return distA - distB; // Closer first
      });
    } else if (sortBy === 'bestTime') {
      sorted.sort((a, b) => {
        const idxA = attractions.indexOf(a);
        const idxB = attractions.indexOf(b);
        const orderA = bestTimeOrder[attractionIds[idxA]] || 999;
        const orderB = bestTimeOrder[attractionIds[idxB]] || 999;
        return orderA - orderB; // Best time first
      });
    }
    
    return sorted;
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (index: number) => {
    if (draggedIndex === null || draggedIndex === index) {
      setDraggedIndex(null);
      return;
    }
    const newItems = [...itineraryItems];
    const draggedItem = newItems[draggedIndex];
    newItems.splice(draggedIndex, 1);
    newItems.splice(index, 0, draggedItem);
    setItineraryItems(newItems);
    setDraggedIndex(null);
  };

  const attractions = useMemo(() => [
    {
      name: "Christ Church",
      description: "A stunning neo-Gothic church built in 1857, featuring beautiful stained glass windows and commanding views of the valley.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-attractions-banner-dMwj6irVuGAoEYXgyi82Fx.webp",
      altitude: "2159m",
      visitTime: "1-2 hours",
      route: "/attraction/christ-church",
      category: "Historical",
      distanceFromCenter: "0.5 km",
      lat: 31.7975,
      lng: 77.1745
    },
    {
      name: "Jakhoo Temple",
      description: "The highest point in Shimla at 2,438 meters, offering panoramic views of the Himalayas and dedicated to Lord Hanuman.",
      image: "/manus-storage/jakhoo-temple-ai-hero_b63f642a.jpg",
      altitude: "2438m",
      visitTime: "2-3 hours",
      route: "/attraction/jakhoo-temple",
      category: "Nature",
      distanceFromCenter: "2.5 km",
      lat: 31.8225,
      lng: 77.1695
    },
    {
      name: "The Ridge",
      description: "The heart of Shimla's social life, this open plaza offers stunning views and is surrounded by colonial architecture and shops.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-hero-main-QkA45HBnd4Re2WCHGRxCjT.webp",
      altitude: "2200m",
      visitTime: "2-3 hours",
      route: "/attraction/the-ridge",
      category: "Historical",
      distanceFromCenter: "0.2 km",
      lat: 31.7975,
      lng: 77.1755
    },
    {
      name: "Kufri",
      description: "A scenic hill station near Shimla, famous for adventure activities, apple orchards, and panoramic mountain views.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/kufri-shimla-eXMr8qbhnNwRjFUBeWfHBQ.webp",
      altitude: "2622m",
      visitTime: "Half day",
      route: "/attraction/kufri",
      category: "Adventure",
      distanceFromCenter: "16 km",
      lat: 31.097858,
      lng: 77.267815
    },
    {
      name: "Narkanda",
      description: "A scenic hill station famous for skiing, snow sports, apple orchards, and panoramic Himalayan views. Perfect for winter adventures, trekking, and nature lovers. Altitude: 2,708m with breathtaking mountain vistas.",
      image: "/manus-storage/WiTaaTbpOS3I_5eb363eb.jpg",
      altitude: "2708m",
      visitTime: "Full day",
      route: "/attraction/narkanda",
      category: "Adventure",
      distanceFromCenter: "64 km",
      lat: 31.5225,
      lng: 77.6245
    },
    {
      name: "Thanadhar",
      description: "A peaceful apple-orchard retreat near Narkanda, known locally as Thanedar. Discover mountain walks, seasonal blossoms, and the tranquil Tani Jubbar Lake area.",
      image: "/manus-storage/thanadhar-apple-orchards-spring_ea0d1721.jpg",
      altitude: "2180m",
      visitTime: "Half day",
      route: "/attraction/thanadhar",
      category: "Nature",
      distanceFromCenter: "80 km",
      lat: 31.32239,
      lng: 77.490671
    },
    {
      name: "Kinnaur",
      description: "Known as the 'Apple Orchard of Himachal Pradesh', Kinnaur is famous for its stunning mountain landscapes, apple orchards, traditional villages, and adventure activities. A paradise for nature lovers and photographers.",
      image: "/manus-storage/hY7lhztXLUcd_aeb09e8e.jpg",
      altitude: "2000-5000m",
      visitTime: "2-3 days",
      route: "/attraction/kinnaur",
      category: "Nature",
      distanceFromCenter: "120 km",
      lat: 31.5041,
      lng: 78.2453
    },
    {
      name: "Lahaul and Spiti",
      description: "A remote high-altitude region known for stunning mountain landscapes, ancient Buddhist monasteries, pristine lakes, and authentic Himalayan culture.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
      altitude: "3000-4500m",
      visitTime: "2-3 days",
      route: "/attraction/lahaul-spiti",
      category: "Nature",
      distanceFromCenter: "280 km",
      lat: 32.7597,
      lng: 77.5770
    }
    ], []);

  const airQualityInput = useMemo(() => attractions.map((attraction, index) => ({
    id: attractionIds[index],
    latitude: attraction.lat,
    longitude: attraction.lng,
  })), [attractions, attractionIds]);
  const airQualityQuery = trpc.features.weather.getAirQualityForAttractions.useQuery(
    { attractions: airQualityInput },
    { enabled: airQualityFilter === 'good-air-low-pollen', retry: false, refetchOnWindowFocus: false }
  );
  const airQualityById = useMemo(() => new Map((airQualityQuery.data ?? []).map((entry) => [entry.id, entry])), [airQualityQuery.data]);
  const matchesAirQualityFilter = (attraction: typeof attractions[number]) => {
    if (airQualityFilter === 'all') return true;
    const attractionId = attractionIds[attractions.indexOf(attraction)];
    const measurement = airQualityById.get(attractionId);
    const pollenValues = measurement ? Object.values(measurement.pollen).filter((value): value is number => typeof value === 'number') : [];
    return Boolean(measurement && measurement.usAqi !== null && measurement.usAqi <= 50 && pollenValues.length > 0 && pollenValues.every((value) => value <= 20));
  };
  const itineraries = [
    {
      title: "3-Day Classic Shimla",
      duration: "3 Days",
      description: "Experience the best of Shimla with iconic landmarks, colonial heritage, and mountain views.",
      days: [
        "Day 1: Arrive in Shimla, visit The Ridge and Christ Church",
        "Day 2: Trek to Jakhoo Temple, explore Mall Road",
        "Day 3: Day trip to Kufri, return to Shimla"
      ]
    },
    {
      title: "5-Day Adventure Explorer",
      duration: "5 Days",
      description: "Perfect for adventure seekers combining trekking, nature, and cultural experiences.",
      days: [
        "Day 1-2: Shimla city exploration and acclimatization",
        "Day 3: Trek to Chadwick Falls",
        "Day 4: Adventure at Kufri with activities",
        "Day 5: Relax at local cafes and shopping"
      ]
    },
    {
      title: "7-Day Heritage & Nature",
      duration: "7 Days",
      description: "Deep dive into Shimla's rich history, culture, and stunning natural landscapes.",
      days: [
        "Day 1-2: Colonial architecture and museums",
        "Day 3-4: Mountain trekking expeditions",
        "Day 5: Visit nearby villages and local markets",
        "Day 6: Nature walks and photography",
        "Day 7: Leisure and departure"
      ]
    }
  ];

  const travelTips = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Best Time to Visit",
      description: "October to December and March to May offer pleasant weather. Winter brings snow (December-February), while summers (April-June) are cool compared to plains."
    },
    {
      icon: <Mountain className="w-6 h-6" />,
      title: "Getting Around",
      description: "Use local taxis, buses, or hire a car. The scenic Kalka-Shimla Railway is a must-do experience with stunning mountain views."
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Photography Spots",
      description: "Jakhoo Temple, The Ridge at sunset, Christ Church at night, and Chadwick Falls are perfect for capturing Shimla's beauty."
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "Local Experiences",
      description: "Visit local markets, try traditional Himachali cuisine, explore heritage hotels, and interact with locals to experience authentic Shimla."
    }
  ];

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const optimizeRoute = () => {
    const favoriteAttractions = attractions.filter((_: any, idx: number) =>
      favorites.includes(attractionIds[idx])
    );

    if (favoriteAttractions.length <= 1) return;

    const optimized = [favoriteAttractions[0]];
    const remaining = favoriteAttractions.slice(1);

    while (remaining.length > 0) {
      const lastAttraction = optimized[optimized.length - 1];
      let nearestIdx = 0;
      let minDistance = Infinity;

      remaining.forEach((attraction: any, idx: number) => {
        const distance = calculateDistance(
          lastAttraction.lat,
          lastAttraction.lng,
          attraction.lat,
          attraction.lng
        );
        if (distance < minDistance) {
          minDistance = distance;
          nearestIdx = idx;
        }
      });

      optimized.push(remaining[nearestIdx]);
      remaining.splice(nearestIdx, 1);
    }

    const optimizedText = optimized.map((a: any, idx: number) => {
      const time = 9 + (idx * 2);
      return `${time}:00 - ${a.name} (${a.visitTime})`;
    }).join('\n');

    setSuggestedItinerary(optimizedText);
    setItineraryItems(optimizedText.split('\n'));
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Shimla Travel Guide - Attractions & Hotels"
        description="Plan your perfect Shimla trip with curated itineraries, top attractions like The Ridge, Jakhoo Temple, and Kufri, hotel bookings, and expert travel tips for India's Queen of Hills."
        keywords="Shimla travel guide, Shimla attractions, Shimla itineraries, Shimla hotels, Himachal Pradesh tourism, hill station India, The Ridge Shimla, Jakhoo Temple"
        canonicalPath="/"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "Travel Shimla",
          "description": "Your ultimate guide to exploring Shimla, India's Queen of Hills",
          "url": "https://shimlaguide.click",
          "areaServed": {
            "@type": "Place",
            "name": "Shimla, Himachal Pradesh, India"
          },
          "sameAs": []
        }}
      />
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-white shadow-sm">
        <div className="container flex min-h-16 items-center justify-between gap-2 py-3 sm:gap-3 sm:py-4">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Mountain className="h-6 w-6 text-primary sm:h-8 sm:w-8" />
            <span className="max-w-32 truncate text-base font-bold text-primary max-[430px]:hidden sm:max-w-none sm:text-xl" style={{ fontFamily: "Georgia, serif" }}>Travel Shimla</span>
          </div>
          <div className="hidden lg:flex items-center gap-8">
            <a href="#attractions" onMouseEnter={() => prefetchRoute("attractions")} onFocus={() => prefetchRoute("attractions")} className="text-foreground hover:text-primary transition-colors">Attractions</a>
            <a href="#itineraries" onMouseEnter={() => prefetchRoute("itineraries")} onFocus={() => prefetchRoute("itineraries")} className="text-foreground hover:text-primary transition-colors">Itineraries</a>
            <a href="#tips" onMouseEnter={() => prefetchRoute("tips")} onFocus={() => prefetchRoute("tips")} className="text-foreground hover:text-primary transition-colors">Travel Tips</a>
          </div>
          <div className="flex shrink-0 items-center gap-1 max-[360px]:gap-1 sm:gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="sm"
                  onMouseEnter={() => prefetchRoute("booking")}
                  onFocus={() => prefetchRoute("booking")}
                  className="h-9 gap-1.5 px-2.5 text-xs max-[360px]:w-9 max-[360px]:justify-center max-[360px]:px-0 sm:px-3 sm:text-sm"
                  aria-label="Open quick booking menu"
                >
                  <CalendarDays className="hidden size-4 max-[360px]:block" aria-hidden="true" />
                  <span className="max-[360px]:hidden sm:hidden">Book</span>
                  <span className="hidden sm:inline">Quick Book Now</span>
                  <ChevronDown className="size-3.5 max-[360px]:hidden" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Book your Shimla trip</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => toast.info("Flight booking is coming soon. Explore hotels and tours today.")}>
                  <Plane className="text-primary" aria-hidden="true" />
                  <span>Flights</span>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => scrollToBooking("quick-booking-hotels")}>
                  <BedDouble className="text-primary" aria-hidden="true" />
                  <span>Hotels</span>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => scrollToBooking("quick-booking")}>
                  <Compass className="text-primary" aria-hidden="true" />
                  <span>Tours</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <InstallAppButton />
            <DarkModeToggle />
            {showAuthenticatedState ? (
              <>
                <span className="hidden text-sm text-muted-foreground lg:inline">Welcome, {displayUserName}</span>
                <Button variant="outline" onClick={handleLogout} size="sm">Logout</Button>
              </>
            ) : (
              <Button size="sm" onClick={() => setLocation("/auth")}>Login</Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero + Auth Section */}
      <section className="relative min-h-[520px] overflow-hidden md:min-h-[560px]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-hero-main-NicZ3tb6fG7jcPYgRrChMG.png"
            alt="Panoramic view of Shimla hill station nestled in the Himalayas with colonial architecture and lush green mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="container relative z-10 py-12 sm:py-16 lg:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left: Hero Text */}
            <div>
              <h1 className="mb-3 text-4xl font-bold text-white sm:mb-4 sm:text-5xl lg:text-6xl" style={{ fontFamily: "Georgia, serif" }}>
                Shimla
              </h1>
              <p className="mb-3 text-xl text-white/90 sm:text-2xl" style={{ fontFamily: "Georgia, serif" }}>
                Queen of the Hills
              </p>
              <p className="mb-6 max-w-xl text-base leading-relaxed text-white/80 sm:mb-8 sm:text-lg">
                Discover the charm of India's most enchanting hill station. Nestled in the Himalayas, Shimla offers breathtaking views, colonial heritage, and unforgettable adventures.
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white"
                onClick={() => {
                  document.getElementById('attractions')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Now <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Right: Auth Form */}
            <HeroAuthPanel surface={!showAuthenticatedState}>
              {showAuthenticatedState ? (
                <div className="rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-sm sm:p-8">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mountain className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    Welcome back, {displayUserName.split(' ')[0]}!
                  </h3>
                  <p className="text-white/80 mb-6">You're signed in and ready to explore Shimla.</p>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-primary"
                    onClick={handleLogout}
                  >
                    Sign Out
                  </Button>
                </div>
              ) : (
                <AuthFormEnhanced onAuthSuccess={() => window.location.reload()} />
              )}
            </HeroAuthPanel>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="border-b border-border bg-secondary/10 py-8 sm:py-12">
        <div className="container">
          <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mb-1 text-2xl font-bold text-primary sm:mb-2 sm:text-3xl">2,159m</div>
              <p className="text-sm text-muted-foreground">Average Altitude</p>
            </div>
            <div className="text-center">
              <div className="mb-1 text-2xl font-bold text-primary sm:mb-2 sm:text-3xl">Jan-Dec</div>
              <p className="text-sm text-muted-foreground">Best Season</p>
            </div>
            <div className="text-center">
              <div className="mb-1 text-2xl font-bold text-primary sm:mb-2 sm:text-3xl">50+</div>
              <p className="text-sm text-muted-foreground">Attractions</p>
            </div>
            <div className="text-center">
              <div className="mb-1 text-2xl font-bold text-primary sm:mb-2 sm:text-3xl">1850s</div>
              <p className="text-sm text-muted-foreground">Colonial Era</p>
            </div>
          </div>
        </div>
      </section>

      {/* Attractions Section */}
      <section id="attractions" className="py-12 sm:py-16 lg:py-20">
        <div className="container">
          <div className="mb-8 sm:mb-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="mb-3 text-3xl font-bold text-foreground sm:mb-4 sm:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
                  Must-Visit Attractions
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  Explore Shimla's most iconic landmarks and natural wonders that make it a world-class destination.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-end sm:items-center">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'default' | 'popularity' | 'distance' | 'bestTime')}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto"
                  >
                    <option value="default">Sort By: Default</option>
                    <option value="popularity">Sort By: Popularity</option>
                    <option value="distance">Sort By: Distance</option>
                    <option value="bestTime">Sort By: Best Time</option>
                  </select>
                  {(searchQuery || selectedCategory !== null || sortBy !== 'default' || showOnlyFavorites) && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory(null);
                        setSortBy('default');
                        setShowOnlyFavorites(false);
                      }}
                      className="px-4 py-2 rounded-lg font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors whitespace-nowrap text-sm"
                    >
                      Clear All
                    </button>
                  )}
                </div>
                <ClearAllLikesButton />
                {favorites.length > 0 && (
                  <>
                    <div className="flex gap-2 items-center">
                      <select
                        value={tripDuration}
                        onChange={(e) => setTripDuration(e.target.value as 'half-day' | 'full-day')}
                        className="px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-semibold"
                      >
                        <option value="half-day">Half-Day</option>
                        <option value="full-day">Full-Day</option>
                      </select>
                      <button
                        onClick={generateItinerary}
                        disabled={isGenerating}
                        className="px-4 py-2 rounded-lg font-semibold bg-primary text-white hover:bg-primary/90 transition-colors whitespace-nowrap flex items-center gap-2 disabled:opacity-50"
                      >
                        {isGenerating ? <Loader className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        Suggest Itinerary
                      </button>
                    </div>
                    <button
                      onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                        showOnlyFavorites
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-gray-200 text-foreground hover:bg-gray-300'
                      }`}
                    >
                      {showOnlyFavorites ? 'Show All' : `Favorites (${favorites.length})`}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Search Bar and Clear Filters */}
          <div className="mb-8 flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search attractions by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            {(searchQuery || selectedCategory !== null || showOnlyFavorites || airQualityFilter !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                  setShowOnlyFavorites(false);
                  setAirQualityFilter('all');
                }}
                className="px-4 py-2 rounded-lg font-semibold bg-gray-200 text-foreground hover:bg-gray-300 transition-colors whitespace-nowrap"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Category Filters */}
          <div className="mb-8 flex flex-wrap gap-3">
            <button
              onClick={() => setAirQualityFilter(airQualityFilter === 'all' ? 'good-air-low-pollen' : 'all')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                airQualityFilter === 'good-air-low-pollen'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
              aria-pressed={airQualityFilter === 'good-air-low-pollen'}
            >
              {airQualityFilter === 'good-air-low-pollen' ? 'Good AQI + Low Pollen' : 'Find Good Air + Low Pollen'}
            </button>
            {airQualityFilter === 'good-air-low-pollen' && airQualityQuery.isFetching && <span className="self-center text-sm text-muted-foreground" role="status">Checking live air quality…</span>}
            {airQualityFilter === 'good-air-low-pollen' && airQualityQuery.error && <span className="self-center text-sm text-amber-700" role="status">Air-quality data is temporarily unavailable.</span>}

            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedCategory === null
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-foreground hover:bg-gray-300'
              }`}
            >
              All Categories
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-foreground hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Suggested Itinerary */}
          {suggestedItinerary && (
            <div className="mb-8 grid lg:grid-cols-2 gap-6">
              <Card className="p-6 bg-primary/5 border-primary/20">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">Your Suggested Day Trip</h3>
                  <p className="text-sm text-muted-foreground mt-1">Drag items to reorder</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={optimizeRoute}
                    className="px-3 py-1 rounded text-sm font-semibold bg-secondary text-white hover:bg-secondary/90 transition-colors flex items-center gap-1"
                  >
                    <Compass className="w-4 h-4" />
                    Optimize Route
                  </button>
                  <button
                    onClick={generateItinerary}
                    disabled={isGenerating}
                    className="px-3 py-1 rounded text-sm font-semibold bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-1"
                  >
                    {isGenerating ? <Loader className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    Regenerate
                  </button>
                  <button
                    onClick={() => setSuggestedItinerary(null)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                {itineraryItems.map((line: string, idx: number) => (
                  <div
                    key={idx}
                    draggable
                    onDragStart={() => handleDragStart(idx)}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop(idx)}
                    className={`p-3 rounded-lg border-2 cursor-move transition-all ${
                      draggedIndex === idx
                        ? 'bg-primary/20 border-primary opacity-50'
                        : 'bg-background border-border hover:border-primary'
                    }`}
                  >
                    <p className="text-foreground text-sm">{line}</p>
                  </div>
                ))}
              </div>
              </Card>
              
              {/* Map View */}
              <Card className="p-6 bg-background border-border">
                <h3 className="text-lg font-bold text-foreground mb-4">Route Map</h3>
                <MapPreview favorites={favorites} attractions={attractions} attractionIds={attractionIds} />
              </Card>
            </div>
          )}

          {/* Result Count */}
          {!isLoadingAttractions && (
            <div className="mb-6 text-sm text-muted-foreground">
              {(() => {
                const filteredCount = attractions.filter(attraction => {
                  const isFavorited = !showOnlyFavorites || favorites.includes(attractionIds[attractions.indexOf(attraction)]);
                  const matchesCategory = !selectedCategory || attraction.category === selectedCategory;
                  const matchesSearch = !searchQuery || attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) || attraction.description.toLowerCase().includes(searchQuery.toLowerCase());
                  const matchesAirQuality = matchesAirQualityFilter(attraction);
                  return isFavorited && matchesCategory && matchesSearch && matchesAirQuality;
                }).length;
                return `Showing ${filteredCount} of ${attractions.length} attractions`;
              })()}
            </div>
          )}

          {/* Loading Skeleton or Attractions Grid */}
          {isLoadingAttractions ? (
            <AttractionsSkeletonLoader />
          ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {getSortedAttractions(attractions
              .filter(attraction => {
                const isFavorited = !showOnlyFavorites || favorites.includes(attractionIds[attractions.indexOf(attraction)]);
                const matchesCategory = !selectedCategory || attraction.category === selectedCategory;
                const matchesSearch = !searchQuery || attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) || attraction.description.toLowerCase().includes(searchQuery.toLowerCase());
                return isFavorited && matchesCategory && matchesSearch;
              }))
              .map((attraction, idx) => (
              <Card
                key={idx}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-border cursor-pointer group"
                onClick={() => setLocation(attraction.route)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    {highlightText(attraction.name, searchQuery)}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {highlightText(attraction.description, searchQuery)}
                  </p>
                  <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-secondary" />
                      {attraction.altitude}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-secondary" />
                      {attraction.visitTime}
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
                    <Button
                      variant="outline"
                      className="w-full border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-200"
                      onClick={(e) => { e.stopPropagation(); setLocation(attraction.route); }}
                    >
                      View Details <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                    <AttractionLikeButton attractionId={attractionIds[attractions.indexOf(attraction)]} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* Itineraries Section */}
      <section id="itineraries" className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="mb-3 text-3xl font-bold text-foreground sm:mb-4 sm:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
              Suggested Itineraries
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Choose from our curated travel plans designed for different interests and durations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
            {itineraries.map((itinerary, idx) => (
              <Card key={idx} className="border-border p-5 transition-colors duration-300 hover:border-primary sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1" style={{ fontFamily: "Georgia, serif" }}>
                      {itinerary.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-secondary">
                      <Clock className="w-4 h-4" />
                      {itinerary.duration}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  {itinerary.description}
                </p>
                <div className="space-y-2 mb-6">
                  {itinerary.days.map((day, dayIdx) => (
                    <div key={dayIdx} className="text-sm text-foreground flex gap-2">
                      <span className="text-secondary font-semibold">•</span>
                      {day}
                    </div>
                  ))}
                </div>
                {idx === 0 ? (
                  <a href="/itinerary/3-day-classic">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">
                      View Details
                    </Button>
                  </a>
                ) : idx === 1 ? (
                  <a href="/itinerary/5-day-adventure">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">
                      View Details
                    </Button>
                  </a>
                ) : (
                  <a href="/itinerary/7-day-heritage">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">
                      View Details
                    </Button>
                  </a>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Live Weather Widget Section */}
      <section id="weather" className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16 lg:py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="mb-3 text-3xl font-bold text-foreground sm:mb-4 sm:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
              Live Weather for Attractions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Check real-time weather conditions at all Must-Visit Attractions to plan your visit perfectly.
            </p>
          </div>
                    <AttractionsWeatherWidget attractions={attractions.filter(attr => !new Set(['Christ Church', 'Jakhoo Temple', 'The Ridge', 'Kufri', 'Narkanda', 'Thanadhar', 'Kinnaur', 'Lahaul and Spiti']).has(attr.name)).map(attr => ({ id: attr.name.toLowerCase().replace(/\s+/g, "-"), name: attr.name, coordinates: { lat: attr.lat, lng: attr.lng } }))} />
        </div>
      </section>

      <section className="bg-[#0b2e34] py-12 text-white sm:py-16">
        <div className="container grid items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-200">Complimentary travel game</p>
            <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">Spin for a Shimla surprise</h2>
            <p className="mt-3 max-w-2xl text-white/80">Take a free, non-monetary spin to reveal your next travel idea—from a scenic route to a local experience.</p>
          </div>
          <button type="button" onClick={() => setLocation('/spin-lottery')} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition-transform duration-150 ease-out hover:bg-amber-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b2e34]">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> Play Spin Surprise
          </button>
        </div>
      </section>

      <CinematicSlideshow />

      {/* Quick Booking Section */}
      <QuickBookingSection />

      {/* Travel Tips Section */}
      <section id="tips" className="py-12 sm:py-16 lg:py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="mb-3 text-3xl font-bold text-foreground sm:mb-4 sm:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
              Travel Tips & Essentials
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Helpful information to make your Shimla journey smooth and memorable.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 sm:gap-6 lg:gap-8">
            {travelTips.map((tip, idx) => (
              <Card key={idx} className="border-border p-5 transition-shadow duration-300 hover:shadow-md sm:p-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary/10 text-secondary">
                      {tip.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                      {tip.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {tip.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="community-slideshow" className="bg-emerald-50/70 py-12 sm:py-16 lg:py-20">
        <div className="container max-w-5xl">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">Community moments</p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">Shimla through our travelers’ lenses</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">Browse approved community photos, like the moments you love, and see how often each photo has been viewed.</p>
            </div>
            <button type="button" onClick={() => setLocation('/gallery')} className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-emerald-800 px-5 py-3 text-sm font-semibold text-emerald-900 transition-colors duration-150 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2">View full gallery</button>
          </div>
          <CommunitySlideshow />
        </div>
      </section>

      <section id="community-photo-upload" className="bg-stone-50 py-12 sm:py-16 lg:py-20">
        <div className="container max-w-5xl">
          <div className="mb-7 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">Share with the community</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">Upload your Shimla photo</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">Share a favorite Shimla moment directly from the homepage. You can upload without signing in; JPG, PNG, and WebP photos up to 5 MB are reviewed before appearing in the community gallery.</p>
          </div>
          <ImageUpload />
        </div>
      </section>

      <section id="community-discussion" className="bg-emerald-50/50 py-12 sm:py-16 lg:py-20">
        <div className="container max-w-5xl">
          <CommentSection />
        </div>
      </section>

      <WebsiteQRCode />

      {/* CTA Section */}
      <section className="bg-primary py-12 text-white sm:py-16">
        <div className="container text-center">
          <h2 className="mb-3 text-3xl font-bold sm:mb-4 sm:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
            Ready to Explore Shimla?
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-base text-white/90 sm:mb-8 sm:text-lg">
            Start planning your adventure to the Queen of the Hills today. Experience breathtaking views, rich heritage, and unforgettable memories.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90"
            onClick={() => document.getElementById('attractions')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Attractions
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground py-10 text-white sm:py-12">
        <div className="container">
          <div className="mb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="font-bold mb-4">About Shimla</h4>
              <p className="text-sm text-white/70">
                Discover the charm and beauty of Shimla, the Queen of the Hills, nestled in the heart of the Himalayas.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#attractions" className="hover:text-white">Attractions</a></li>
                <li><a href="#itineraries" className="hover:text-white">Itineraries</a></li>
                <li><a href="#tips" className="hover:text-white">Travel Tips</a></li>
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
                Connect with us on social media for travel inspiration and updates.
              </p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>&copy; 2026 Travel Shimla. All rights reserved.</p>
            <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2">
              <a href="/privacy-policy" className="underline underline-offset-4 hover:text-white">Privacy Policy</a>
              <a href="/cookie-policy" className="underline underline-offset-4 hover:text-white">Cookie Policy</a>
              <button type="button" onClick={openCookiePreferences} className="underline underline-offset-4 hover:text-white">Cookie Preferences</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MapPreview({ favorites, attractions, attractionIds }: any) {
  const mapRef = useRef<google.maps.Map | null>(null);

  const handleMapReady = (map: google.maps.Map) => {
    mapRef.current = map;

    const favoriteAttractions = attractions.filter((_: any, idx: number) =>
      favorites.includes(attractionIds[idx])
    );

    if (favoriteAttractions.length === 0) return;

    favoriteAttractions.forEach((attraction: any) => {
      new google.maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: attraction.lat, lng: attraction.lng },
        title: attraction.name,
      });
    });

    if (favoriteAttractions.length > 1) {
      const path = favoriteAttractions.map((a: any) => ({
        lat: a.lat,
        lng: a.lng,
      }));

      new google.maps.Polyline({
        path,
        geodesic: true,
        strokeColor: '#1B4D3E',
        strokeOpacity: 0.7,
        strokeWeight: 3,
        map,
      });
    }

    const center = {
      lat: favoriteAttractions[0].lat,
      lng: favoriteAttractions[0].lng,
    };
    map.setCenter(center);
    map.setZoom(11);
  };

  return (
    <MapView
      initialCenter={{ lat: 31.7975, lng: 77.1745 }}
      initialZoom={11}
      onMapReady={handleMapReady}
      className="w-full h-96 rounded-lg"
    />
  );
}
