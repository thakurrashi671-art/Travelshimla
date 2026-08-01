import { useState, useEffect } from 'react';
import { MapView } from '@/components/Map';
import { MapPin, Info, Phone, Clock, DollarSign } from 'lucide-react';

export interface Attraction {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  description: string;
  distance: string;
  altitude: string;
  bestTime: string;
  rating: number;
  category: string;
  image?: string;
}

interface AttractionsMapProps {
  attractions: Attraction[];
  onAttractionSelect?: (attraction: Attraction) => void;
}

export default function AttractionsMap({ attractions, onAttractionSelect }: AttractionsMapProps) {
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [mapInstance, setMapInstance] = useState<any>(null);

  // Calculate center of all attractions
  const calculateCenter = () => {
    if (attractions.length === 0) return { lat: 31.7683, lng: 77.1092 }; // Default to Shimla
    
    const latSum = attractions.reduce((sum, attr) => sum + attr.coordinates.lat, 0);
    const lngSum = attractions.reduce((sum, attr) => sum + attr.coordinates.lng, 0);
    
    return {
      lat: latSum / attractions.length,
      lng: lngSum / attractions.length
    };
  };

  const handleMapReady = (map: any) => {
    setMapInstance(map);
    const center = calculateCenter();
    map.setCenter(center);
    map.setZoom(9);

    // Add markers for all attractions
    attractions.forEach((attraction) => {
      const marker = new (window as any).google.maps.Marker({
        position: attraction.coordinates,
        map: map,
        title: attraction.name,
        icon: getMarkerIcon(attraction.category),
      });

      marker.addListener('click', () => {
        setSelectedAttraction(attraction);
        if (onAttractionSelect) {
          onAttractionSelect(attraction);
        }
        map.setCenter(attraction.coordinates);
        map.setZoom(11);
      });
    });
  };

  const getMarkerIcon = (category: string): string => {
    const colors: { [key: string]: string } = {
      'Nature': '#10b981',
      'Cultural': '#f59e0b',
      'Adventure': '#ef4444',
      'Religious': '#8b5cf6',
      'Historical': '#3b82f6',
    };
    
    return `http://maps.google.com/mapfiles/ms/icons/${colors[category] || '#6b7280'}-dot.png`;
  };

  const getCategoryColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      'Nature': 'bg-emerald-100 text-emerald-800',
      'Cultural': 'bg-amber-100 text-amber-800',
      'Adventure': 'bg-red-100 text-red-800',
      'Religious': 'bg-purple-100 text-purple-800',
      'Historical': 'bg-blue-100 text-blue-800',
    };
    
    return colors[category] || 'bg-slate-100 text-slate-800';
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Map Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 min-h-screen lg:min-h-96">
        {/* Map */}
        <div className="lg:col-span-2 h-96 lg:h-full rounded-lg overflow-hidden border border-slate-200">
          <MapView onMapReady={handleMapReady} />
        </div>

        {/* Attractions List Sidebar */}
        <div className="lg:col-span-1 bg-slate-50 overflow-y-auto max-h-96 lg:max-h-full">
          <div className="p-4 bg-white border-b border-slate-200 sticky top-0">
            <h3 className="text-lg font-bold text-slate-900">
              Must-Visit Attractions ({attractions.length})
            </h3>
            <p className="text-sm text-slate-600 mt-1">Click on any attraction to view details</p>
          </div>

          <div className="space-y-2 p-4">
            {attractions.map((attraction) => (
              <div
                key={attraction.id}
                onClick={() => {
                  setSelectedAttraction(attraction);
                  if (onAttractionSelect) {
                    onAttractionSelect(attraction);
                  }
                  if (mapInstance) {
                    mapInstance.setCenter(attraction.coordinates);
                    mapInstance.setZoom(11);
                  }
                }}
                className={`p-3 rounded-lg cursor-pointer transition-all border-2 ${
                  selectedAttraction?.id === attraction.id
                    ? 'border-emerald-600 bg-emerald-50'
                    : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-slate-900 text-sm truncate">
                      {attraction.name}
                    </h4>
                    <div className="flex items-center gap-1 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(attraction.category)}`}>
                        {attraction.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-600 mt-2">
                      <MapPin className="w-3 h-3" />
                      <span>{attraction.distance}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-0.5">
                      <span className="text-yellow-500">★</span>
                      <span className="text-xs font-semibold text-slate-900">
                        {attraction.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Attraction Details Panel */}
      {selectedAttraction && (
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-t border-emerald-200 p-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Description */}
              <div className="lg:col-span-2">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {selectedAttraction.name}
                </h3>
                <p className="text-slate-700 text-sm leading-relaxed mb-3">
                  {selectedAttraction.description}
                </p>
                <a
                  href={`/attraction/${selectedAttraction.id}`}
                  className="inline-block text-emerald-600 hover:text-emerald-700 font-semibold text-sm"
                >
                  View Full Details →
                </a>
              </div>

              {/* Key Information */}
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3 border border-emerald-200">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-slate-600">DISTANCE</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{selectedAttraction.distance}</p>
                </div>

                <div className="bg-white rounded-lg p-3 border border-emerald-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-slate-600">BEST TIME</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{selectedAttraction.bestTime}</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3 border border-emerald-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Info className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-slate-600">ALTITUDE</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{selectedAttraction.altitude}</p>
                </div>

                <div className="bg-white rounded-lg p-3 border border-emerald-200">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-slate-600">CATEGORY</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{selectedAttraction.category}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
