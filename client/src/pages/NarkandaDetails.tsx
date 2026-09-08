import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, Check, X, ArrowLeft, Snowflake, Zap, ChevronLeft, ChevronRight, Share2, Facebook, Twitter, Mail, Heart } from "lucide-react";
import { useLocation } from "wouter";
import { OpenInGoogleMapsButton } from "@/components/OpenInGoogleMapsButton";
import { AttractionLocationMap } from "@/components/AttractionLocationMap";
import { TrailStats } from "@/components/TrailStats";

export default function NarkandaDetails() {
  const [, setLocation] = useLocation();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!isFavorite) {
      if (!favorites.includes('narkanda')) {
        favorites.push('narkanda');
      }
    } else {
      const index = favorites.indexOf('narkanda');
      if (index > -1) {
        favorites.splice(index, 1);
      }
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
  };

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favorites.includes('narkanda'));
  }, []);

  const galleryImages = [
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/narkanda-shimla-m4deoqh8aBPQhcaugsswMD.png",
      alt: "Winter - Snow-covered slopes",
      season: "Winter",
      description: "December to February - Perfect for skiing and snow sports"
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/narkanda-spring-SNWtpWQze8gj67oiot7w2F.webp",
      alt: "Spring - Blooming flowers",
      season: "Spring",
      description: "April to May - Lush green meadows with wildflowers"
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/narkanda-autumn-ErL7nqfupX6TL4n6Chagpa.webp",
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

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm">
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
            <span className="text-foreground font-semibold">Narkanda</span>
          </div>
          {/* Title */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary" style={{ fontFamily: "Georgia, serif" }}>
              Narkanda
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
      <div className="relative h-96 overflow-hidden mt-24">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/narkanda-shimla-m4deoqh8aBPQhcaugsswMD.png"
          alt="Narkanda"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-8">
            <h1 className="text-4xl font-serif font-bold text-white mb-2">Narkanda</h1>
            <p className="text-white/90 text-lg">Shimla's Premier Skiing & Adventure Destination</p>
          </div>
        </div>
      </div>



      {/* Main Content */}
      <div className="container mx-auto px-4 pb-16">
        {/* Overview Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-6">About Narkanda</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-[#1B4D3E]" />
                <h3 className="font-semibold text-[#1B4D3E]">Altitude</h3>
              </div>
              <p className="text-2xl font-bold text-[#1B4D3E]">2,708m</p>
              <p className="text-sm text-gray-600">Above sea level</p>
            </Card>

            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-[#1B4D3E]" />
                <h3 className="font-semibold text-[#1B4D3E]">Distance from Shimla</h3>
              </div>
              <p className="text-2xl font-bold text-[#1B4D3E]">64 km</p>
              <p className="text-sm text-gray-600">~2 hours drive</p>
            </Card>

            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <div className="flex items-center gap-3 mb-4">
                <Snowflake className="w-6 h-6 text-[#1B4D3E]" />
                <h3 className="font-semibold text-[#1B4D3E]">Best Season</h3>
              </div>
              <p className="text-2xl font-bold text-[#1B4D3E]">Dec-Feb</p>
              <p className="text-sm text-gray-600">Peak snow season</p>
            </Card>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Narkanda is a picturesque hill station located at an altitude of 2,708 meters in the Shimla district of Himachal Pradesh. It is renowned as Shimla's premier destination for winter sports and adventure activities, offering breathtaking views of the snow-capped Himalayan peaks and dense deodar forests.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The town transforms into a winter wonderland during the snow season (December to February), attracting adventure enthusiasts, photographers, and nature lovers from across India and abroad. With its well-maintained ski slopes, adventure activities, and warm hospitality, Narkanda offers an unforgettable experience for all seasons.
            </p>
          </div>
        </section>

        <TrailStats
          trailName="Hatu Peak Top out-and-back"
          distance="7.2 km"
          elevationGain="390 m"
          estimatedTime="2.5–3 hr"
          routeType="Out and back"
          difficulty="Moderate"
          notes="Steep sections"
          sourceLabel="AllTrails"
          sourceUrl="https://www.alltrails.com/trail/india/himachal-pradesh/hatu-peak-top"
          trailId="hatu-peak"
        />

        {/* Image Gallery */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-8">Narkanda Through the Seasons</h2>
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
                <ChevronLeft className="w-6 h-6 text-[#1B4D3E]" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 text-[#1B4D3E]" />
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
                      ? 'ring-2 ring-[#1B4D3E] scale-110'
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
        </section>

        {/* Key Attractions */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-8">Key Attractions & Activities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skiing */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <div className="flex items-start gap-4">
                <Snowflake className="w-8 h-8 text-[#1B4D3E] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1B4D3E] mb-2">Skiing & Snowboarding</h3>
                  <p className="text-gray-700">Experience world-class skiing on well-maintained slopes. Professional instructors available for beginners and advanced skiers. Equipment rental available on-site.</p>
                </div>
              </div>
            </Card>

            {/* Snow Sports */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <div className="flex items-start gap-4">
                <Zap className="w-8 h-8 text-[#1B4D3E] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1B4D3E] mb-2">Winter Sports</h3>
                  <p className="text-gray-700">Enjoy sledding, snow tubing, and ice skating. Perfect for families and groups. Safe and supervised activities with trained staff.</p>
                </div>
              </div>
            </Card>

            {/* Trekking */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-[#1B4D3E] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1B4D3E] mb-2">Mountain Trekking</h3>
                  <p className="text-gray-700">Explore scenic trekking trails through deodar forests. Popular routes include Narkanda to Hatu Peak and Narkanda to Rampur. Guided tours available.</p>
                </div>
              </div>
            </Card>

            {/* Photography */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-[#1B4D3E] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1B4D3E] mb-2">Photography & Nature</h3>
                  <p className="text-gray-700">Capture stunning views of snow-covered peaks, sunrise/sunset scenes, and wildlife. Paradise for nature photographers and bird watchers.</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* What's Included */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-8">What to Expect</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span className="text-gray-700">Snow-covered slopes and pristine white landscapes</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span className="text-gray-700">Professional skiing instruction and equipment rental</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span className="text-gray-700">Adventure activities suitable for all age groups</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span className="text-gray-700">Panoramic Himalayan views and photography opportunities</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span className="text-gray-700">Comfortable accommodations and dining facilities</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <span className="text-gray-700">Guided trekking and nature walks</span>
            </div>
          </div>
        </section>

        {/* Best Time to Visit */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-6">Best Time to Visit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 border-2 border-[#1B4D3E]/10 bg-blue-50">
              <h3 className="text-xl font-semibold text-[#1B4D3E] mb-3">Winter (Dec-Feb)</h3>
              <p className="text-gray-700 mb-3">Peak season for skiing and winter sports. Heavy snowfall creates perfect conditions for all snow activities. Temperatures range from -5°C to 5°C.</p>
              <div className="flex gap-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              </div>
            </Card>

            <Card className="p-6 border-2 border-[#1B4D3E]/10 bg-green-50">
              <h3 className="text-xl font-semibold text-[#1B4D3E] mb-3">Summer (May-Jun)</h3>
              <p className="text-gray-700 mb-3">Pleasant weather perfect for trekking and nature walks. Lush green landscapes and clear skies. Temperatures range from 15°C to 25°C.</p>
              <div className="flex gap-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              </div>
            </Card>
          </div>
        </section>

        {/* Travel Tips */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-8">Travel Tips</h2>
          <div className="space-y-4">
            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <h3 className="font-semibold text-[#1B4D3E] mb-2">What to Pack</h3>
              <p className="text-gray-700">Warm clothing, thermal wear, waterproof jackets, snow boots, gloves, and a hat. Sunscreen and sunglasses are essential even in winter.</p>
            </Card>

            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <h3 className="font-semibold text-[#1B4D3E] mb-2">Getting There</h3>
              <p className="text-gray-700">By road from Shimla (64 km, ~2 hours). Regular buses and taxis available. Private vehicles recommended for flexibility. Road conditions may be challenging during heavy snowfall.</p>
            </Card>

            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <h3 className="font-semibold text-[#1B4D3E] mb-2">Accommodation</h3>
              <p className="text-gray-700">Various options available from budget hotels to luxury resorts. Book in advance during peak season. Many resorts offer packages including meals and activities.</p>
            </Card>

            <Card className="p-6 border-2 border-[#1B4D3E]/10">
              <h3 className="font-semibold text-[#1B4D3E] mb-2">Safety Precautions</h3>
              <p className="text-gray-700">Follow instructions from trained guides and instructors. Use proper safety equipment for all activities. Check weather conditions before planning outdoor activities.</p>
            </Card>
          </div>
        </section>

        <AttractionLocationMap destination="Narkanda" latitude={31.5225} longitude={77.6245} zoom={12} />

        {/* Share Section */}
        <section className="py-12 bg-gray-50 rounded-lg border-2 border-[#1B4D3E]/10 mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 px-6">
            <div>
              <h3 className="text-xl font-bold text-[#1B4D3E] mb-2">Share This Attraction</h3>
              <p className="text-sm text-gray-600">Help others discover Narkanda</p>
            </div>
            <div className="flex gap-3 flex-wrap">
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
                  const text = "Check out Narkanda - Shimla's Premier Skiing Destination! #Shimla #Travel";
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
                  const subject = "Check out Narkanda - Shimla's Premier Skiing Destination";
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
                      title: 'Narkanda - Shimla\'s Premier Skiing Destination',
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
        </section>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-serif font-bold text-[#1B4D3E] mb-4">Ready for Your Narkanda Adventure?</h3>
          <p className="text-gray-700 mb-6">Experience the thrill of skiing and the beauty of the Himalayas at Narkanda!</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <OpenInGoogleMapsButton destination="Narkanda" latitude={31.5225} longitude={77.6245} />
            <Button 
              onClick={() => setLocation("/")}
              className="bg-[#1B4D3E] hover:bg-[#0f2f26] text-white px-8 py-3"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
