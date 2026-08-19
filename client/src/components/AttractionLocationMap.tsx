import React from "react";
import { MapPin } from "lucide-react";
import { MapView } from "@/components/Map";
import { OpenInGoogleMapsButton } from "@/components/OpenInGoogleMapsButton";

type AttractionLocationMapProps = {
  destination: string;
  latitude: number;
  longitude: number;
  zoom?: number;
};

export function AttractionLocationMap({
  destination,
  latitude,
  longitude,
  zoom = 13,
}: AttractionLocationMapProps) {
  const coordinates = { lat: latitude, lng: longitude };
  const sectionId = `location-${destination.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section aria-labelledby={sectionId} className="my-16 grid gap-6 border-y border-emerald-900/10 py-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
      <div>
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
          <MapPin className="h-4 w-4" aria-hidden="true" /> Location
        </p>
        <h2 id={sectionId} className="mt-3 font-serif text-3xl font-bold text-emerald-950">Find {destination}</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-slate-600">Explore the map, then open the precise destination in Google Maps for directions, current travel conditions, and navigation.</p>
        <OpenInGoogleMapsButton destination={destination} latitude={latitude} longitude={longitude} className="mt-6" />
      </div>
      <div className="h-72 overflow-hidden border border-emerald-900/10 bg-white sm:h-80 lg:h-96">
        <MapView
          className="h-full"
          initialCenter={coordinates}
          initialZoom={zoom}
          onMapReady={(map) => {
            map.setCenter(coordinates);
            new window.google.maps.Marker({ position: coordinates, map, title: destination });
          }}
        />
      </div>
    </section>
  );
}
