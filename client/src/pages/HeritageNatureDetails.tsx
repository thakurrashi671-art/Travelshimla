import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, Check, X, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function HeritageNatureDetails() {
  const [, setLocation] = useLocation();

  const itinerary = [
    {
      day: "Day 1",
      title: "Arrival & Colonial Heritage",
      activities: [
        "Arrive in Shimla",
        "Check-in at hotel",
        "Visit Christ Church - stunning neo-Gothic architecture",
        "Explore The Ridge - heart of Shimla's social life",
        "Evening stroll at Mall Road"
      ],
      meals: "Dinner"
    },
    {
      day: "Day 2",
      title: "Museums & Historical Sites",
      activities: [
        "Visit Shimla State Museum - artifacts and history",
        "Explore Jakhoo Temple - highest point in Shimla",
        "Visit Scandal Point - historic landmark",
        "Photography session at sunset",
        "Dinner at heritage restaurant"
      ],
      meals: "Breakfast, Lunch, Dinner"
    },
    {
      day: "Day 3",
      title: "Mountain Trekking - Day 1",
      activities: [
        "Early morning trek to Chadwick Falls",
        "Nature photography and bird watching",
        "Picnic lunch in nature",
        "Return to hotel",
        "Evening relaxation"
      ],
      meals: "Breakfast, Packed Lunch, Dinner"
    },
    {
      day: "Day 4",
      title: "Mountain Trekking - Day 2",
      activities: [
        "Trek to Shimla Peak",
        "Panoramic views of Himalayas",
        "Visit local shepherd settlements",
        "Traditional Himachali lunch",
        "Return and rest"
      ],
      meals: "Breakfast, Lunch, Dinner"
    },
    {
      day: "Day 5",
      title: "Village & Local Culture",
      activities: [
        "Visit nearby villages - Chail or Narkanda",
        "Explore local markets and handicrafts",
        "Meet local artisans",
        "Traditional cooking class",
        "Cultural evening program"
      ],
      meals: "Breakfast, Lunch, Dinner"
    },
    {
      day: "Day 6",
      title: "Nature Walks & Photography",
      activities: [
        "Guided nature walk through pine forests",
        "Visit Kufri - adventure hub",
        "Photography workshop",
        "Wildlife spotting (if lucky)",
        "Sunset viewing from scenic point"
      ],
      meals: "Breakfast, Lunch, Dinner"
    },
    {
      day: "Day 7",
      title: "Leisure & Departure",
      activities: [
        "Leisurely breakfast",
        "Last-minute shopping",
        "Visit favorite spots",
        "Farewell dinner",
        "Departure"
      ],
      meals: "Breakfast, Lunch, Dinner"
    }
  ];

  const hotels = [
    {
      name: "Budget Heritage Homestay",
      stars: 2,
      pricePerNight: 4000,
      roomType: "Shared Room",
      amenities: [
        "Basic WiFi",
        "Shared bathroom",
        "Breakfast included",
        "Friendly hosts",
        "Local information desk"
      ],
      description: "Authentic homestay experience with warm hospitality and local insights.",
      whyChoose: "Most affordable option for budget-conscious travelers"
    },
    {
      name: "Heritage Mountain Lodge",
      stars: 3,
      pricePerNight: 1800,
      roomType: "Private Room",
      amenities: [
        "High-speed WiFi",
        "Private bathroom with hot water",
        "Breakfast and dinner included",
        "Mountain view balcony",
        "Trekking guide service",
        "Bonfire evenings"
      ],
      description: "Cozy lodge with traditional architecture and modern comfort.",
      whyChoose: "Perfect balance of comfort and authenticity"
    },
    {
      name: "Colonial Heritage Resort",
      stars: 4,
      pricePerNight: 4500,
      roomType: "Deluxe Suite",
      amenities: [
        "Premium WiFi",
        "Luxury bathroom with bathtub",
        "All meals included",
        "Spa and wellness center",
        "Professional trekking guides",
        "Photography tours",
        "Cultural programs",
        "Concierge service"
      ],
      description: "Luxurious heritage resort with world-class amenities.",
      whyChoose: "Premium experience with all-inclusive services"
    },
    {
      name: "Himalayan Luxury Palace",
      stars: 5,
      pricePerNight: 8000,
      roomType: "Royal Suite",
      amenities: [
        "Ultra-high-speed WiFi",
        "Marble bathroom with rain shower",
        "Gourmet meals by award-winning chef",
        "Personal butler service",
        "Private trekking guide",
        "Helicopter tours available",
        "Fine dining restaurant",
        "Ayurveda spa",
        "Wine cellar",
        "24/7 concierge"
      ],
      description: "Ultra-luxury heritage palace with impeccable service.",
      whyChoose: "Ultimate luxury and personalized experience"
    }
  ];

  const whatIncluded = [
    "6 nights accommodation in chosen hotel",
    "Daily breakfast and dinner",
    "Guided trekking expeditions",
    "All entrance fees to attractions",
    "Local transportation within Shimla",
    "Photography tour",
    "Cultural program and village visit",
    "Welcome and farewell meals"
  ];

  const whatNotIncluded = [
    "Flights/train tickets to Shimla",
    "Personal travel insurance",
    "Alcoholic beverages",
    "Adventure activities (paragliding, zip-lining)",
    "Shopping and souvenirs",
    "Tips and gratuities"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1B4D3E] to-[#2d6b5f] text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          <h1 className="text-4xl font-serif font-bold mb-2">7-Day Heritage & Nature</h1>
          <p className="text-lg opacity-90">Deep dive into Shimla's rich history, culture, and stunning natural landscapes</p>
        </div>
      </div>

      {/* Quick Info */}
      <div className="bg-[#F5F1E8] py-8 px-4 border-b border-[#D4A574]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-[#1B4D3E]" />
            <p className="text-sm text-gray-600">Duration</p>
            <p className="font-serif text-lg font-bold text-[#1B4D3E]">7 Days</p>
          </div>
          <div className="text-center">
            <Users className="w-8 h-8 mx-auto mb-2 text-[#1B4D3E]" />
            <p className="text-sm text-gray-600">Group Size</p>
            <p className="font-serif text-lg font-bold text-[#1B4D3E]">2-20 People</p>
          </div>
          <div className="text-center">
            <MapPin className="w-8 h-8 mx-auto mb-2 text-[#1B4D3E]" />
            <p className="text-sm text-gray-600">Altitude</p>
            <p className="font-serif text-lg font-bold text-[#1B4D3E]">2,159m</p>
          </div>
          <div className="text-center">
            <Star className="w-8 h-8 mx-auto mb-2 text-[#1B4D3E]" />
            <p className="text-sm text-gray-600">Best Season</p>
            <p className="font-serif text-lg font-bold text-[#1B4D3E]">Jan-Dec</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Itinerary */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-8">Day-by-Day Itinerary</h2>
          <div className="space-y-4">
            {itinerary.map((day, index) => (
              <Card key={index} className="p-6 border-l-4 border-l-[#1B4D3E] hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#1B4D3E] text-white font-serif font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-serif font-bold text-[#1B4D3E]">{day.day}: {day.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {day.activities.map((activity, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                          <span className="text-[#D4A574] mt-1">•</span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm text-gray-600">
                      <span className="font-semibold">Meals:</span> {day.meals}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Hotel Options */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-8">Hotel Options</h2>
          <p className="text-gray-700 mb-8">Choose your perfect accommodation. All prices are per night for the duration of the package.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hotels.map((hotel, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-r from-[#1B4D3E] to-[#2d6b5f] p-6 text-white">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif font-bold">{hotel.name}</h3>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < hotel.stars ? "fill-yellow-400 text-yellow-400" : "text-gray-400"}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm opacity-90 mb-3">{hotel.roomType}</p>
                  <div className="text-2xl font-serif font-bold">
                    ₹{hotel.pricePerNight.toLocaleString()}<span className="text-sm opacity-75">/night</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-700 mb-4">{hotel.description}</p>
                  
                  <div className="mb-4 p-3 bg-[#F5F1E8] rounded">
                    <p className="text-sm font-semibold text-[#1B4D3E]">Why Choose?</p>
                    <p className="text-sm text-gray-700">{hotel.whyChoose}</p>
                  </div>

                  <div className="mb-4">
                    <p className="font-semibold text-[#1B4D3E] mb-2">Amenities:</p>
                    <ul className="space-y-1">
                      {hotel.amenities.map((amenity, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                          <Check className="w-4 h-4 text-[#1B4D3E]" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full bg-[#1B4D3E] hover:bg-[#0f2f26] text-white">
                    Book Now - ₹{(hotel.pricePerNight * 6).toLocaleString()} for 6 nights
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Price Breakdown Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-8">What's Included in ₹4,000 Per Night</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Meals */}
            <Card className="p-6 border-2 border-[#1B4D3E]/20 hover:border-[#1B4D3E]/40 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#1B4D3E]/10 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🍽️</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B4D3E]">Meals</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Daily breakfast</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Lunch (packed or at hotel)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Dinner at heritage restaurant</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Tea & coffee throughout day</span>
                </li>
              </ul>
            </Card>

            {/* Activities */}
            <Card className="p-6 border-2 border-[#1B4D3E]/20 hover:border-[#1B4D3E]/40 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#1B4D3E]/10 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🥾</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B4D3E]">Activities</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Guided heritage tours</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Mountain trekking (6 days)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Photography sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Cultural programs & workshops</span>
                </li>
              </ul>
            </Card>

            {/* Facilities */}
            <Card className="p-6 border-2 border-[#1B4D3E]/20 hover:border-[#1B4D3E]/40 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#1B4D3E]/10 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🏨</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B4D3E]">Facilities</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Comfortable accommodation</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>WiFi & hot water 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>Professional guide services</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span>First aid & emergency support</span>
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* What's Included */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div>
            <h3 className="text-2xl font-serif font-bold text-[#1B4D3E] mb-4">What's Included</h3>
            <ul className="space-y-3">
              {whatIncluded.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-bold text-[#1B4D3E] mb-4">What's Not Included</h3>
            <ul className="space-y-3">
              {whatNotIncluded.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Important Information */}
        <section className="bg-[#F5F1E8] p-8 rounded-lg border border-[#D4A574] mb-16">
          <h3 className="text-2xl font-serif font-bold text-[#1B4D3E] mb-4">Important Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#1B4D3E] mb-2">Health & Safety</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Moderate to high altitude - acclimatization recommended</li>
                <li>• Carry altitude sickness medication</li>
                <li>• Travel insurance strongly recommended</li>
                <li>• Consult doctor before trekking</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#1B4D3E] mb-2">What to Bring</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Comfortable trekking shoes</li>
                <li>• Warm clothing and layers</li>
                <li>• Sun protection (hat, sunscreen)</li>
                <li>• Camera for photography</li>
              </ul>
            </div>
          </div>
                </section>

        {/* Customer Reviews Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-[#1B4D3E] mb-8">Guest Reviews & Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Review 1 */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10 hover:border-[#1B4D3E]/40 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">"An absolutely unforgettable experience! The guides were knowledgeable, the accommodations comfortable, and every moment was magical. The heritage tours combined with nature trekking was the perfect balance."</p>
              <div>
                <p className="font-semibold text-[#1B4D3E]">Priya Sharma</p>
                <p className="text-sm text-gray-600">Delhi, India</p>
              </div>
            </Card>

            {/* Review 2 */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10 hover:border-[#1B4D3E]/40 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">"Worth every rupee! The meals were delicious, the trekking routes were well-planned, and the cultural programs gave us genuine insights into local life. Highly recommended for anyone visiting Shimla."</p>
              <div>
                <p className="font-semibold text-[#1B4D3E]">Rajesh Kumar</p>
                <p className="text-sm text-gray-600">Mumbai, India</p>
              </div>
            </Card>

            {/* Review 3 */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10 hover:border-[#1B4D3E]/40 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">"The photography sessions were incredible! Our guide helped us capture stunning moments at every location. The sunset views from Jakhoo Temple were breathtaking. This itinerary is perfect for nature lovers."</p>
              <div>
                <p className="font-semibold text-[#1B4D3E]">Sarah Johnson</p>
                <p className="text-sm text-gray-600">London, UK</p>
              </div>
            </Card>

            {/* Review 4 */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10 hover:border-[#1B4D3E]/40 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">"Excellent organization and attention to detail. The homestay experience was authentic and welcoming. I felt like part of the local community. Can't wait to come back for another adventure!"</p>
              <div>
                <p className="font-semibold text-[#1B4D3E]">Amit Patel</p>
                <p className="text-sm text-gray-600">Bangalore, India</p>
              </div>
            </Card>

            {/* Review 5 */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10 hover:border-[#1B4D3E]/40 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">"The trekking was challenging but rewarding. Our guide was patient and encouraging throughout. The views from Shimla Peak were absolutely stunning. A truly transformative experience!"</p>
              <div>
                <p className="font-semibold text-[#1B4D3E]">Maria Garcia</p>
                <p className="text-sm text-gray-600">Barcelona, Spain</p>
              </div>
            </Card>

            {/* Review 6 */}
            <Card className="p-6 border-2 border-[#1B4D3E]/10 hover:border-[#1B4D3E]/40 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">"Perfect blend of adventure and relaxation. The heritage sites were fascinating, the nature was pristine, and the hospitality was outstanding. This is the best way to experience Shimla!"</p>
              <div>
                <p className="font-semibold text-[#1B4D3E]">David Chen</p>
                <p className="text-sm text-gray-600">Singapore</p>
              </div>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-serif font-bold text-[#1B4D3E] mb-4">Ready for Your Heritage & Nature Adventure?</h3>
          <p className="text-gray-700 mb-6">Select your preferred hotel above and book your 7-day journey today!</p>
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

