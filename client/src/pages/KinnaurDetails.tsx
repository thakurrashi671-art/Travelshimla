import { useState } from 'react';
import { ArrowLeft, MapPin, Clock, AlertCircle, Heart, Share2, Camera, Mountain, Utensils, Activity, Info } from 'lucide-react';
import { MapView } from '@/components/Map';
import { SEO } from '@/components/SEO';
import ImageGallery from '@/components/ImageGallery';
import type { GalleryImage } from '@/components/ImageGallery';
import { OpenInGoogleMapsButton } from '@/components/OpenInGoogleMapsButton';

export default function KinnaurDetails() {
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const kinnaur = {
    name: 'Kinnaur',
    title: 'Apple Orchard of Himachal Pradesh',
    description: 'Discover the stunning beauty of Kinnaur, known for its apple orchards, mountain landscapes, traditional villages, and adventure activities.',
    altitude: '2,000-5,000m',
    bestTime: 'March to October',
    distance: '120 km from Shimla',
    coordinates: { lat: 31.5041, lng: 78.2453 }
  };

  const highlights = [
    {
      icon: '🍎',
      title: 'Apple Orchards',
      description: 'Vast expanses of apple orchards with stunning mountain backdrop'
    },
    {
      icon: '🏔️',
      title: 'Mountain Views',
      description: 'Panoramic views of snow-capped Himalayan peaks'
    },
    {
      icon: '🏘️',
      title: 'Traditional Villages',
      description: 'Experience authentic Himachali culture and hospitality'
    },
    {
      icon: '🥾',
      title: 'Adventure Activities',
      description: 'Trekking, hiking, and nature photography opportunities'
    }
  ];

  const bestTimeInfo = [
    {
      season: 'Spring (March-May)',
      weather: 'Mild, 15-20°C',
      highlights: 'Apple blossoms, pleasant weather, ideal for trekking',
      activities: 'Trekking, photography, village tours'
    },
    {
      season: 'Summer (June-August)',
      weather: 'Warm, 20-25°C',
      highlights: 'Green valleys, perfect for outdoor activities',
      activities: 'Hiking, camping, water sports'
    },
    {
      season: 'Autumn (September-October)',
      weather: 'Cool, 10-15°C',
      highlights: 'Apple harvest season, clear skies',
      activities: 'Apple picking, trekking, photography'
    },
    {
      season: 'Winter (November-February)',
      weather: 'Cold, -5 to 5°C',
      highlights: 'Snowfall, fewer tourists, serene atmosphere',
      activities: 'Limited activities, scenic beauty'
    }
  ];

  const howToReach = [
    {
      mode: 'By Road',
      details: 'Well-maintained highways from Shimla (120 km, 4-5 hours drive)',
      cost: 'Moderate - shared taxis or private cabs available'
    },
    {
      mode: 'By Bus',
      details: 'Regular bus services from Shimla to Kinnaur towns',
      cost: 'Budget-friendly option'
    },
    {
      mode: 'By Taxi',
      details: 'Private taxis available from Shimla with scenic route',
      cost: 'Premium option with flexibility'
    }
  ];

  const attractions = [
    {
      name: 'Kalpa',
      description: 'Picturesque village with stunning views of Kinner Kailash mountain',
      activities: 'Photography, trekking, village tours'
    },
    {
      name: 'Nako',
      description: 'Ancient village with Buddhist monastery and scenic lake',
      activities: 'Monastery visits, lake walks, photography'
    },
    {
      name: 'Chitkul',
      description: 'Last inhabited village on Indo-Tibetan border',
      activities: 'Border walks, photography, cultural immersion'
    },
    {
      name: 'Kinner Kailash',
      description: 'Sacred mountain peak with trekking routes',
      activities: 'Trekking, mountaineering, spiritual visits'
    },
    {
      name: 'Tandi',
      description: 'Confluence of Sutlej and Spiti rivers',
      activities: 'River activities, photography, picnicking'
    },
    {
      name: 'Reckong Peo',
      description: 'District headquarters with markets and local culture',
      activities: 'Shopping, dining, cultural exploration'
    }
  ];

  const importantInfo = [
    {
      title: 'Altitude Acclimatization',
      details: 'Kinnaur ranges from 2,000-5,000m. Allow 1-2 days for acclimatization. Drink plenty of water and avoid strenuous activities on arrival.'
    },
    {
      title: 'Weather & Roads',
      details: 'Roads can be challenging during monsoon (July-August) and winter (December-February). Best to visit during spring and autumn.'
    },
    {
      title: 'Permits',
      details: 'No special permits required for Indian citizens. Foreign nationals may need permits for certain areas near the border.'
    },
    {
      title: 'Medical Facilities',
      details: 'Basic medical facilities available in Reckong Peo. For emergencies, nearest major hospital is in Shimla (120 km away).'
    },
    {
      title: 'Mobile & Internet',
      details: 'Mobile connectivity is limited in remote areas. Plan accordingly and inform someone about your itinerary.'
    },
    {
      title: 'Food & Water',
      details: 'Carry bottled water and snacks. Local cuisine is delicious but may be unfamiliar. Try local momos and traditional Himachali dishes.'
    }
  ];

  const activities = [
    { name: 'Trekking', icon: '🥾', description: 'Multiple trekking routes for all skill levels' },
    { name: 'Photography', icon: '📸', description: 'Stunning landscapes and cultural subjects' },
    { name: 'Apple Picking', icon: '🍎', description: 'Experience apple harvest season' },
    { name: 'Village Tours', icon: '🏘️', description: 'Explore traditional villages and culture' },
    { name: 'Camping', icon: '⛺', description: 'Overnight camping in scenic locations' },
    { name: 'Fishing', icon: '🎣', description: 'River fishing in Sutlej and Spiti rivers' }
  ];

  const galleryImages: GalleryImage[] = [
    {
      id: 'kalpa-kinner',
      title: 'Kalpa - Kinner Kailash Peak',
      description: 'Stunning panoramic view of the sacred Kinner Kailash mountain from Kalpa village.',
      image: '/manus-storage/fDH8bs9BtNLR_c1eaae70.jpg',
      category: 'Mountain Views'
    },
    {
      id: 'chitkul-valley',
      title: 'Chitkul - Last Inhabited Village',
      description: 'The picturesque Chitkul village nestled in the valley on the Indo-Tibetan border.',
      image: '/manus-storage/vr7MjPqqMMab_11cc239d.jpg',
      category: 'Villages'
    },
    {
      id: 'nako-monastery',
      title: 'Nako Monastery & Lake',
      description: 'Ancient Buddhist monastery overlooking the serene Nako Lake.',
      image: '/manus-storage/CMiln4ChCnzi_c64a9386.jpg',
      category: 'Spiritual Sites'
    },
    {
      id: 'chitkul-landscape',
      title: 'Chitkul Valley Landscape',
      description: 'Expansive views of the Chitkul valley with terraced fields and traditional architecture.',
      image: '/manus-storage/EXp4tvWKWbs6_17803bc1.jpg',
      category: 'Landscapes'
    },
    {
      id: 'nako-lake',
      title: 'Nako Lake - Turquoise Waters',
      description: 'The stunning turquoise waters of Nako Lake surrounded by mountains.',
      image: '/manus-storage/SmJEpMFwW5ye_687d035c.jpg',
      category: 'Lakes'
    }
  ];

  return (
    <>
      <SEO
        title="Kinnaur - Apple Orchard of Himachal Pradesh | Travel Shimla"
        description="Explore Kinnaur with stunning apple orchards, mountain landscapes, traditional villages, and adventure activities. Plan your Kinnaur trip with detailed guides."
        ogImage="/manus-storage/hY7lhztXLUcd_aeb09e8e.jpg"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'TouristAttraction',
          name: 'Kinnaur',
          description: 'Apple Orchard of Himachal Pradesh - stunning mountain landscapes and traditional villages',
          image: '/manus-storage/hY7lhztXLUcd_aeb09e8e.jpg',
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 31.5041,
            longitude: 78.2453
          },
          address: {
            '@type': 'PostalAddress',
            addressRegion: 'Himachal Pradesh',
            addressCountry: 'IN'
          }
        }}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Hero Section */}
        <div className="relative h-96 bg-cover bg-center" style={{
          backgroundImage: 'url(/manus-storage/hY7lhztXLUcd_aeb09e8e.jpg)',
          backgroundAttachment: 'fixed'
        }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative h-full flex flex-col justify-end p-5 sm:p-8">
            <a
              href="/#attractions"
              className="absolute left-5 top-5 inline-flex min-h-11 items-center gap-2 rounded-md bg-white/95 px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:left-8 sm:top-8"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Attractions
            </a>
            <h1 className="text-5xl font-bold text-white mb-2">{kinnaur.name}</h1>
            <p className="text-xl text-white/90">{kinnaur.title}</p>
          </div>
        </div>

        {/* Quick Info Bar */}
        <div className="bg-white border-b sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap gap-6 items-center justify-between">
            <div className="flex gap-6">
              <div className="flex items-center gap-2 text-slate-700">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span>{kinnaur.distance}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Mountain className="w-5 h-5 text-emerald-600" />
                <span>{kinnaur.altitude}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Clock className="w-5 h-5 text-emerald-600" />
                <span>{kinnaur.bestTime}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-2 rounded-full transition-all ${
                  isFavorite ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Heart className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
              <button className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border-b">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex max-w-full gap-3 overflow-x-auto overscroll-x-contain sm:gap-6">
              {['overview', 'attractions', 'activities', 'bestTime', 'howToReach', 'info'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-11 shrink-0 border-b-2 px-2 py-3 text-sm font-medium whitespace-nowrap transition-colors sm:px-3 sm:py-4 sm:text-base ${
                    activeTab === tab
                      ? 'border-emerald-600 text-emerald-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-6xl mx-auto px-4 py-12">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">About Kinnaur</h2>
                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                  Kinnaur is one of Himachal Pradesh's most enchanting destinations, renowned as the "Apple Orchard of Himachal Pradesh." This picturesque district combines stunning natural beauty, rich cultural heritage, and thrilling adventure opportunities. With altitudes ranging from 2,000 to 5,000 meters, Kinnaur offers diverse landscapes from lush apple orchards to snow-capped mountain peaks.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  The region is famous for its premium quality apples, traditional villages, and the majestic Kinner Kailash mountain. Kinnaur attracts nature lovers, photographers, trekkers, and cultural enthusiasts from around the world. The best time to visit is from March to October when the weather is pleasant and roads are accessible.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {highlights.map((highlight, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200 hover:shadow-lg transition-shadow">
                    <div className="text-4xl mb-3">{highlight.icon}</div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{highlight.title}</h3>
                    <p className="text-slate-600">{highlight.description}</p>
                  </div>
                ))}
              </div>

              {/* Image Gallery Section */}
              <div>
                <ImageGallery images={galleryImages} title="Gallery - Top Attractions" />
              </div>

              {/* Map Section */}
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Location Map</h3>
                <div className="rounded-lg overflow-hidden border border-slate-200 h-96">
              <MapView
                onMapReady={(map) => {
                  if (map) {
                    map.setCenter({ lat: kinnaur.coordinates.lat, lng: kinnaur.coordinates.lng });
                    map.setZoom(10);
                    new (window as any).google.maps.Marker({
                      position: { lat: kinnaur.coordinates.lat, lng: kinnaur.coordinates.lng },
                      map: map,
                      title: 'Kinnaur'
                    });
                  }
                }}
              />
                </div>
                <OpenInGoogleMapsButton destination="Kinnaur" latitude={kinnaur.coordinates.lat} longitude={kinnaur.coordinates.lng} className="mt-4" />
              </div>
            </div>
          )}

          {/* Attractions Tab */}
          {activeTab === 'attractions' && (
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Key Attractions in Kinnaur</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {attractions.map((attraction, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{attraction.name}</h3>
                    <p className="text-slate-600 mb-3">{attraction.description}</p>
                    <div className="flex items-center gap-2 text-emerald-600 text-sm">
                      <Activity className="w-4 h-4" />
                      <span>{attraction.activities}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Activities Tab */}
          {activeTab === 'activities' && (
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Activities & Adventures</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activities.map((activity, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200 hover:shadow-lg transition-shadow text-center">
                    <div className="text-5xl mb-3">{activity.icon}</div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{activity.name}</h3>
                    <p className="text-slate-600">{activity.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Best Time Tab */}
          {activeTab === 'bestTime' && (
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Best Time to Visit</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bestTimeInfo.map((info, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200">
                    <h3 className="text-xl font-semibold text-emerald-600 mb-3">{info.season}</h3>
                    <div className="space-y-2 text-slate-700">
                      <p><strong>Weather:</strong> {info.weather}</p>
                      <p><strong>Highlights:</strong> {info.highlights}</p>
                      <p><strong>Activities:</strong> {info.activities}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* How to Reach Tab */}
          {activeTab === 'howToReach' && (
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">How to Reach Kinnaur</h2>
              <div className="space-y-6">
                {howToReach.map((route, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200">
                    <h3 className="text-xl font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-emerald-600" />
                      {route.mode}
                    </h3>
                    <p className="text-slate-700 mb-2">{route.details}</p>
                    <p className="text-slate-600 text-sm">💰 {route.cost}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Important Info Tab */}
          {activeTab === 'info' && (
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Important Information</h2>
              <div className="space-y-4">
                {importantInfo.map((info, idx) => (
                  <div key={idx} className="bg-blue-50 border border-blue-200 rounded-lg p-6 flex gap-4">
                    <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">{info.title}</h3>
                      <p className="text-slate-700">{info.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-12 mt-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Explore Kinnaur?</h2>
            <p className="text-lg mb-8 opacity-90">Plan your adventure to the Apple Orchard of Himachal Pradesh</p>
            <button className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
              Book a Tour
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
