import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookNowWithHotelButton } from '@/components/BookNowWithHotelButton';
import { Calendar, MapPin, Clock } from 'lucide-react';

interface Itinerary {
  id: string;
  name: string;
  duration: string;
  nights: number;
  hotels: Array<{
    name: string;
    stars: number;
    pricePerNight: number;
    description: string;
    amenities: string[];
  }>;
}

const itineraries: Itinerary[] = [
  {
    id: '3-day-classic',
    name: '3-Day Classic Shimla',
    duration: '3 Days',
    nights: 2,
    hotels: [
      {
        name: 'Hotel Shimla Palace',
        stars: 4,
        pricePerNight: 3500,
        description: 'Luxury stay in heart of Shimla',
        amenities: ['WiFi', 'Gym', 'Restaurant', 'Spa'],
      },
      {
        name: 'The Oberoi Cecil',
        stars: 5,
        pricePerNight: 8000,
        description: 'Premium heritage hotel',
        amenities: ['WiFi', 'Gym', 'Restaurant', 'Spa', 'Pool'],
      },
      {
        name: 'Hotel Willow Banks',
        stars: 3,
        pricePerNight: 2500,
        description: 'Budget-friendly option',
        amenities: ['WiFi', 'Restaurant'],
      },
    ],
  },
  {
    id: '5-day-adventure',
    name: '5-Day Adventure Explorer',
    duration: '5 Days',
    nights: 4,
    hotels: [
      {
        name: 'Adventure Resort Kufri',
        stars: 4,
        pricePerNight: 4500,
        description: 'Adventure-focused resort',
        amenities: ['WiFi', 'Adventure Activities', 'Restaurant', 'Bonfire'],
      },
      {
        name: 'Mountain View Hotel',
        stars: 3,
        pricePerNight: 3000,
        description: 'Scenic mountain views',
        amenities: ['WiFi', 'Restaurant', 'Trekking Guide'],
      },
      {
        name: 'Narkanda Ski Resort',
        stars: 4,
        pricePerNight: 5000,
        description: 'Ski and adventure hub',
        amenities: ['WiFi', 'Ski Equipment', 'Restaurant', 'Guides'],
      },
    ],
  },
  {
    id: '7-day-heritage',
    name: '7-Day Heritage & Nature',
    duration: '7 Days',
    nights: 6,
    hotels: [
      {
        name: 'The Oberoi Cecil',
        stars: 5,
        pricePerNight: 8000,
        description: 'Premium heritage hotel',
        amenities: ['WiFi', 'Gym', 'Restaurant', 'Spa', 'Pool'],
      },
      {
        name: 'Wildflower Hall',
        stars: 5,
        pricePerNight: 7500,
        description: 'Luxury resort in nature',
        amenities: ['WiFi', 'Spa', 'Restaurant', 'Nature Walks'],
      },
      {
        name: 'Hotel Shimla Palace',
        stars: 4,
        pricePerNight: 3500,
        description: 'Luxury stay in heart of Shimla',
        amenities: ['WiFi', 'Gym', 'Restaurant', 'Spa'],
      },
    ],
  },
];

export default function QuickBookingSection() {
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary>(itineraries[0]);
  const [showBookingModal, setShowBookingModal] = useState(false);

  return (
    <section id="quick-booking" className="scroll-mt-24 bg-gradient-to-br from-teal-50 to-blue-50 px-4 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Quick Booking</h2>
          <p className="text-lg text-muted-foreground">
            Select an itinerary and book your Shimla adventure instantly
          </p>
        </div>

        {/* Booking Card */}
        <Card className="p-8 bg-white shadow-xl">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Itinerary Selector */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground">
                <MapPin className="w-4 h-4 inline mr-2 text-teal-600" />
                Select Itinerary
              </label>
              <select
                value={selectedItinerary.id}
                onChange={(e) => {
                  const itinerary = itineraries.find((i) => i.id === e.target.value);
                  if (itinerary) setSelectedItinerary(itinerary);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
              >
                {itineraries.map((itinerary) => (
                  <option key={itinerary.id} value={itinerary.id}>
                    {itinerary.name} ({itinerary.duration})
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Info */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground">
                <Calendar className="w-4 h-4 inline mr-2 text-teal-600" />
                Duration
              </label>
              <div className="px-4 py-2 bg-teal-50 border border-teal-200 rounded-lg">
                <p className="text-lg font-bold text-teal-700">{selectedItinerary.duration}</p>
                <p className="text-sm text-teal-600">{selectedItinerary.nights} nights included</p>
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground">
                <Clock className="w-4 h-4 inline mr-2 text-teal-600" />
                Price Range
              </label>
              <div className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-lg font-bold text-blue-700">
                  ₹
                  {Math.min(...selectedItinerary.hotels.map((h) => h.pricePerNight * selectedItinerary.nights)).toLocaleString()}
                  {' - '}
                  ₹
                  {Math.max(...selectedItinerary.hotels.map((h) => h.pricePerNight * selectedItinerary.nights)).toLocaleString()}
                </p>
                <p className="text-sm text-blue-600">per person</p>
              </div>
            </div>
          </div>

          {/* Hotels Preview */}
          <div id="quick-booking-hotels" className="mb-8 scroll-mt-28">
            <h3 className="text-lg font-bold text-foreground mb-4">Available Hotels</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {selectedItinerary.hotels.map((hotel) => (
                <div key={hotel.name} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{hotel.name}</h4>
                    <div className="flex gap-1">
                      {Array.from({ length: hotel.stars }).map((_, i) => (
                        <span key={i} className="text-yellow-400">
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{hotel.description}</p>
                  <p className="text-sm font-semibold text-teal-600">
                    ₹{hotel.pricePerNight.toLocaleString()}/night
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Button */}
          <div className="flex justify-center">
            <BookNowWithHotelButton
              itineraryType={selectedItinerary.id}
              itineraryName={selectedItinerary.name}
              hotels={selectedItinerary.hotels.map((h) => ({
                id: h.name,
                name: h.name,
                stars: h.stars,
                roomType: 'Standard Room',
                pricePerNight: h.pricePerNight,
                description: h.description,
                amenities: h.amenities,
              }))}
              numberOfNights={selectedItinerary.nights}
              className="px-8 py-3 text-lg"
            />
          </div>
        </Card>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="text-center">
            <Calendar className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <h3 className="font-bold text-foreground mb-2">Flexible Dates</h3>
            <p className="text-muted-foreground text-sm">Choose any date that works for you</p>
          </div>
          <div className="text-center">
            <MapPin className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <h3 className="font-bold text-foreground mb-2">Multiple Hotels</h3>
            <p className="text-muted-foreground text-sm">Select from premium to budget options</p>
          </div>
          <div className="text-center">
            <Clock className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <h3 className="font-bold text-foreground mb-2">Instant Booking</h3>
            <p className="text-muted-foreground text-sm">Book and pay securely with PhonePe</p>
          </div>
        </div>
      </div>
    </section>
  );
}
