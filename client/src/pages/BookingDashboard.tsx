import React, { useState, useEffect } from 'react';
import { MapView } from '@/components/Map';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, DollarSign, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { format } from 'date-fns';

interface TourMarker {
  id: string;
  title: string;
  location: string;
  latitude: number;
  longitude: number;
  startDate: Date;
  endDate: Date;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  guests: number;
  price: number;
  itineraryType: string;
  hotel?: string;
}

export default function BookingDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [selectedTour, setSelectedTour] = useState<TourMarker | null>(null);
  const [expandedTour, setExpandedTour] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'upcoming' | 'ongoing' | 'completed'>('all');
  const [mapCenter, setMapCenter] = useState({ lat: 31.7975, lng: 77.1670 }); // Shimla coordinates

  // Mock data for tours - in production, this would come from tRPC
  const mockTours: TourMarker[] = [
    {
      id: '1',
      title: '3-Day Classic Shimla Tour',
      location: 'Shimla',
      latitude: 31.7975,
      longitude: 77.1670,
      startDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
      status: 'upcoming',
      guests: 2,
      price: 15000,
      itineraryType: '3-day',
      hotel: 'Shimla Hilton',
    },
    {
      id: '2',
      title: 'Kinnaur Adventure Trek',
      location: 'Kinnaur',
      latitude: 31.5041,
      longitude: 78.2453,
      startDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000),
      status: 'upcoming',
      guests: 4,
      price: 25000,
      itineraryType: '5-day',
      hotel: 'Kinnaur Resort',
    },
    {
      id: '3',
      title: 'Lahaul Spiti Expedition',
      location: 'Lahaul Spiti',
      latitude: 32.2396,
      longitude: 77.5097,
      startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 37 * 24 * 60 * 60 * 1000),
      status: 'upcoming',
      guests: 3,
      price: 35000,
      itineraryType: '7-day',
      hotel: 'Spiti Valley Lodge',
    },
    {
      id: '4',
      title: 'Narkanda Skiing Experience',
      location: 'Narkanda',
      latitude: 31.4,
      longitude: 77.5,
      startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      status: 'completed',
      guests: 2,
      price: 12000,
      itineraryType: '2-day',
      hotel: 'Narkanda Inn',
    },
  ];

  const filteredTours = mockTours.filter(tour => {
    if (filterStatus === 'all') return true;
    return tour.status === filterStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'ongoing':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Booking Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Please log in to view your bookings and tours.</p>
            <Button className="w-full">Sign In</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Tours & Activities</h1>
          <p className="text-gray-600">Track your upcoming adventures and explore tour locations on the map</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {(['all', 'upcoming', 'ongoing', 'completed'] as const).map(status => (
            <Button
              key={status}
              variant={filterStatus === status ? 'default' : 'outline'}
              onClick={() => setFilterStatus(status)}
              className="capitalize"
            >
              {status === 'all' ? 'All Tours' : getStatusLabel(status)}
            </Button>
          ))}
        </div>

        {/* Main Content - Map and Tours */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map View */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Tour Locations Map</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="w-full h-96 lg:h-[500px] rounded-lg overflow-hidden">
                  <MapView
                    onMapReady={(map) => {
                      // Initialize map with markers
                      filteredTours.forEach(tour => {
                        const marker = new google.maps.Marker({
                          position: { lat: tour.latitude, lng: tour.longitude },
                          map: map,
                          title: tour.title,
                          icon: selectedTour?.id === tour.id 
                            ? 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
                            : 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
                        });

                        marker.addListener('click', () => {
                          setSelectedTour(tour);
                          map.panTo({ lat: tour.latitude, lng: tour.longitude });
                          map.setZoom(12);
                        });
                      });
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tours List Sidebar */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">
                  {filteredTours.length} {filteredTours.length === 1 ? 'Tour' : 'Tours'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-[500px] overflow-y-auto">
                {filteredTours.length === 0 ? (
                  <p className="text-gray-500 text-sm">No tours found for this filter.</p>
                ) : (
                  filteredTours.map(tour => (
                    <div
                      key={tour.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedTour?.id === tour.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                      onClick={() => setSelectedTour(tour)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-sm text-gray-900 flex-1">{tour.title}</h3>
                        <Badge className={`text-xs ${getStatusColor(tour.status)}`}>
                          {getStatusLabel(tour.status)}
                        </Badge>
                      </div>

                      <div className="space-y-1 text-xs text-gray-600 mb-3">
                        <div className="flex items-center gap-2">
                          <MapPin size={14} />
                          <span>{tour.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          <span>{format(tour.startDate, 'MMM dd')} - {format(tour.endDate, 'MMM dd')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={14} />
                          <span>{tour.guests} {tour.guests === 1 ? 'guest' : 'guests'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign size={14} />
                          <span>₹{tour.price.toLocaleString()}</span>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs"
                        onClick={() => setExpandedTour(expandedTour === tour.id ? null : tour.id)}
                      >
                        {expandedTour === tour.id ? (
                          <>
                            <ChevronUp size={14} className="mr-1" /> Less
                          </>
                        ) : (
                          <>
                            <ChevronDown size={14} className="mr-1" /> Details
                          </>
                        )}
                      </Button>

                      {expandedTour === tour.id && (
                        <div className="mt-3 pt-3 border-t border-gray-200 space-y-2 text-xs">
                          <div>
                            <p className="text-gray-500">Hotel</p>
                            <p className="font-medium text-gray-900">{tour.hotel}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Itinerary Type</p>
                            <p className="font-medium text-gray-900">{tour.itineraryType}</p>
                          </div>
                          <Button variant="default" size="sm" className="w-full mt-2">
                            View Details
                          </Button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Selected Tour Details */}
        {selectedTour && (
          <div className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{selectedTour.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      {format(selectedTour.startDate, 'EEEE, MMMM dd, yyyy')} - {format(selectedTour.endDate, 'EEEE, MMMM dd, yyyy')}
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(selectedTour.status)}`}>
                    {getStatusLabel(selectedTour.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Location</p>
                    <p className="font-semibold text-gray-900">{selectedTour.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Hotel</p>
                    <p className="font-semibold text-gray-900">{selectedTour.hotel}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Guests</p>
                    <p className="font-semibold text-gray-900">{selectedTour.guests}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Price</p>
                    <p className="font-semibold text-gray-900">₹{selectedTour.price.toLocaleString()}</p>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button variant="default">View Full Itinerary</Button>
                  <Button variant="outline">Modify Booking</Button>
                  {selectedTour.status === 'upcoming' && (
                    <Button variant="outline" className="text-red-600 hover:text-red-700">
                      Cancel Booking
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
