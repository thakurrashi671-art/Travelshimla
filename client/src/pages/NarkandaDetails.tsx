import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, Check, X, ArrowLeft, Snowflake, Zap } from "lucide-react";
import { useLocation } from "wouter";

export default function NarkandaDetails() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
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

      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <Button
          onClick={() => setLocation("/")}
          variant="outline"
          className="flex items-center gap-2 border-[#1B4D3E] text-[#1B4D3E] hover:bg-[#1B4D3E]/10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>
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

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-serif font-bold text-[#1B4D3E] mb-4">Ready for Your Narkanda Adventure?</h3>
          <p className="text-gray-700 mb-6">Experience the thrill of skiing and the beauty of the Himalayas at Narkanda!</p>
          <Button 
            onClick={() => setLocation("/")}
            className="bg-[#1B4D3E] hover:bg-[#0f2f26] text-white px-8 py-3"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
