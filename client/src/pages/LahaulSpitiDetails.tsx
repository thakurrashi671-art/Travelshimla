import React, { useState } from "react";
import { ArrowLeft, MapPin, Clock, AlertCircle, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapView } from "@/components/Map";
import SaveToFavoritesButton from "@/components/SaveToFavoritesButton";
import ImageGallery from "@/components/ImageGallery";
import type { GalleryImage } from "@/components/ImageGallery";
import { OpenInGoogleMapsButton } from "@/components/OpenInGoogleMapsButton";

export default function LahaulSpitiDetails() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
      season: "Summer",
      alt: "Lahaul and Spiti mountain landscape during summer season"
    },
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
      season: "Monsoon",
      alt: "Lahaul and Spiti valleys during monsoon with green vegetation"
    },
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
      season: "Winter",
      alt: "Lahaul and Spiti snow-covered peaks during winter season"
    }
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleMapReady = (map: any) => {
    // Map is ready for use
    console.log("Map initialized for Lahaul and Spiti");
  };

  const galleryImages: GalleryImage[] = [
    {
      id: 'chandratal-lake',
      title: 'Chandratal Lake - Moon Lake',
      description: 'The stunning turquoise Chandratal Lake surrounded by snow-capped mountains.',
      image: '/manus-storage/gI0OtCU3cIfA_d3fcbbaa.jpg',
      category: 'Lakes'
    },
    {
      id: 'tso-moriri',
      title: 'Tso Moriri Lake',
      description: 'A majestic high-altitude oasis with pristine blue waters surrounded by barren mountains.',
      image: '/manus-storage/mUIHUTk75LXq_0d5fa649.jpg',
      category: 'Lakes'
    },
    {
      id: 'chandratal-landscape',
      title: 'Chandratal Valley Landscape',
      description: 'Expansive views of the Chandratal valley with distinctive turquoise waters and alpine meadows.',
      image: '/manus-storage/d8BPxf9Ufmkh_4db393bd.jpg',
      category: 'Landscapes'
    },
    {
      id: 'kaza-town',
      title: 'Kaza - Gateway to Spiti',
      description: 'The charming town of Kaza nestled in the Spiti valley, serving as the main hub for exploration.',
      image: '/manus-storage/3OpeWDnSrdV9_2e4c1660.jpg',
      category: 'Towns'
    },
    {
      id: 'spiti-valley',
      title: 'Spiti Valley Mountain Views',
      description: 'Breathtaking panoramic views of the Spiti valley with dramatic mountain ranges and monasteries.',
      image: '/manus-storage/J1I5Bv1gINAC_99528be9.jpg',
      category: 'Mountain Views'
    }
  ];

  // SEO Meta Tags - using Helmet or meta tags in document head
  // Note: In React SPA, meta tags should be set via useEffect or a meta tag library
  // For now, we'll use useEffect to update document title
  React.useEffect(() => {
    document.title = "Lahaul and Spiti - Remote Himalayan Region | Travel Shimla";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore Lahaul and Spiti, a remote high-altitude region in Himachal Pradesh. Discover stunning landscapes, Buddhist monasteries, and adventure activities.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">

      {/* Hero Section with Image Gallery */}
      <div className="relative h-96 overflow-hidden bg-slate-900">
        <img
          src={images[currentImageIndex].url}
          alt={images[currentImageIndex].alt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Gallery Navigation */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-slate-900" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full transition-all"
        >
          <ChevronRight className="w-6 h-6 text-slate-900" />
        </button>

        {/* Season Indicator */}
        <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2 rounded-full">
          <p className="text-sm font-semibold text-slate-900">{images[currentImageIndex].season}</p>
        </div>

        {/* Image Counter */}
        <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm text-slate-900">
          {currentImageIndex + 1} / {images.length}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a
              href="/#attractions"
              className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Attractions
            </a>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Lahaul and Spiti</h1>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-5 h-5" />
              <span>Himachal Pradesh, India</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Overview</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Lahaul and Spiti is a remote high-altitude region in Himachal Pradesh, known for its dramatic mountain landscapes, ancient Buddhist monasteries, and pristine natural beauty. Located at an average altitude of 3,000-4,000 meters, this region offers some of the most spectacular trekking and adventure opportunities in the Indian Himalayas.
              </p>
              <p className="text-slate-700 leading-relaxed">
                The region is home to unique Buddhist culture, traditional villages, and stunning lakes like Tso Moriri and Tso Kar. Despite its remote location, Lahaul and Spiti has become increasingly popular among adventure travelers and photographers seeking authentic Himalayan experiences.
              </p>
            </Card>

            {/* Image Gallery */}
            <div>
              <ImageGallery images={galleryImages} title="Gallery - Top Attractions" />
            </div>

            {/* Highlights */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Highlights</h2>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span className="text-slate-700"><strong>Keylong:</strong> The main town with monasteries and local markets</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span className="text-slate-700"><strong>Tso Moriri Lake:</strong> High-altitude pristine lake at 4,595m</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span className="text-slate-700"><strong>Tso Kar Lake:</strong> Salt lake with unique ecosystem</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span className="text-slate-700"><strong>Dhankar Monastery:</strong> Ancient Buddhist monastery perched on a cliff</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span className="text-slate-700"><strong>Kaza:</strong> Gateway to Spiti Valley with traditional architecture</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span className="text-slate-700"><strong>Chandratal Lake:</strong> Moon Lake - one of India's most beautiful lakes</span>
                </li>
              </ul>
            </Card>

            {/* Best Time to Visit */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Best Time to Visit</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-emerald-600 pl-4">
                  <h3 className="font-semibold text-slate-900 mb-1">Summer (June - September)</h3>
                  <p className="text-slate-700">Best time to visit. Roads are open, weather is pleasant (10-20°C). Perfect for trekking and sightseeing.</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-semibold text-slate-900 mb-1">Autumn (October - November)</h3>
                  <p className="text-slate-700">Clear skies and crisp weather. Ideal for photography. Temperatures drop to 0-10°C.</p>
                </div>
                <div className="border-l-4 border-slate-400 pl-4">
                  <h3 className="font-semibold text-slate-900 mb-1">Winter (December - February)</h3>
                  <p className="text-slate-700">Heavy snowfall. Most roads closed. Only accessible to experienced adventurers. Temperatures drop to -10°C or below.</p>
                </div>
                <div className="border-l-4 border-blue-400 pl-4">
                  <h3 className="font-semibold text-slate-900 mb-1">Spring (March - May)</h3>
                  <p className="text-slate-700">Roads begin to open. Wildflowers bloom. Weather gradually improves. 5-15°C.</p>
                </div>
              </div>
            </Card>

            {/* How to Reach */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">How to Reach</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">By Road</h3>
                  <p className="text-slate-700 mb-2">• From Shimla to Keylong: 280 km (10-12 hours via Rampur)</p>
                  <p className="text-slate-700 mb-2">• From Manali to Keylong: 215 km (8-10 hours via Rohtang Pass)</p>
                  <p className="text-slate-700">• Self-drive or hire a taxi. High-altitude driving experience recommended.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">By Air</h3>
                  <p className="text-slate-700">• Nearest airport: Bhuntar (Kullu) - 180 km away</p>
                  <p className="text-slate-700">• Fly to Delhi, then drive to Lahaul and Spiti</p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">By Bus</h3>
                  <p className="text-slate-700">• HRTC buses available from Shimla and Manali</p>
                  <p className="text-slate-700">• Journey is long but scenic and budget-friendly</p>
                </div>
              </div>
            </Card>

            {/* Important Information */}
            <Card className="p-6 border-orange-200 bg-orange-50">
              <div className="flex gap-3">
                <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-orange-900 mb-2">Important Information</h3>
                  <ul className="space-y-2 text-orange-800 text-sm">
                    <li>• Altitude sickness is common. Acclimatize for 1-2 days in Keylong</li>
                    <li>• Carry warm clothes even in summer (nights are cold)</li>
                    <li>• Roads can be treacherous. Drive carefully, especially in monsoon</li>
                    <li>• Limited medical facilities. Carry basic medicines</li>
                    <li>• Mobile network is patchy. Download offline maps</li>
                    <li>• Permit required for some areas. Check with local authorities</li>
                    <li>• Carry cash. ATMs are limited in remote areas</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Activities */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Activities & Adventures</h2>
              <ul className="space-y-2 text-slate-700">
                <li>• <strong>Trekking:</strong> Chandratal Trek, Tso Moriri Trek, Kaza to Tso Kar</li>
                <li>• <strong>Photography:</strong> Landscape and cultural photography opportunities</li>
                <li>• <strong>Monastery Visits:</strong> Dhankar, Tabo, and Kaza monasteries</li>
                <li>• <strong>Camping:</strong> High-altitude camping experiences</li>
                <li>• <strong>Mountain Biking:</strong> Challenging routes through mountain passes</li>
                <li>• <strong>Wildlife Watching:</strong> Snow leopards, bharals, and Himalayan birds</li>
                <li>• <strong>Cultural Immersion:</strong> Stay with local families and experience Spiti culture</li>
              </ul>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50">
              <h3 className="font-bold text-slate-900 mb-4">Quick Info</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wide">Altitude</p>
                  <p className="text-slate-900 font-semibold">3,000 - 4,500 m</p>
                </div>
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wide">Best Season</p>
                  <p className="text-slate-900 font-semibold">June - September</p>
                </div>
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wide">Distance from Shimla</p>
                  <p className="text-slate-900 font-semibold">280 km</p>
                </div>
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wide">Travel Time</p>
                  <p className="text-slate-900 font-semibold">10-12 hours</p>
                </div>
              </div>
            </Card>

            {/* Google Map */}
            <Card className="p-6 overflow-hidden">
              <h3 className="font-bold text-slate-900 mb-4">Location Map</h3>
              <div className="h-80 rounded-lg overflow-hidden">
                <MapView
                  onMapReady={handleMapReady}
                  initialCenter={{ lat: 32.7597, lng: 77.5770 }}
                  initialZoom={9}
                />
              </div>
              <div className="mt-3 text-xs text-slate-600">
                <p><strong>Coordinates:</strong> 32.7597° N, 77.5770° E</p>
              </div>
              <OpenInGoogleMapsButton destination="Lahaul and Spiti" latitude={32.7597} longitude={77.5770} className="mt-4 w-full" />
            </Card>

            {/* Book Now */}
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 text-lg font-semibold rounded-lg">
              Book a Tour
            </Button>

            {/* Contact */}
            <Card className="p-6 bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-3">Need Help?</h3>
              <p className="text-sm text-slate-700 mb-4">Contact our travel experts for customized Lahaul and Spiti packages.</p>
              <Button variant="outline" className="w-full">
                Contact Us
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
