import React from "react";
import { ExternalLink, MapPinned } from "lucide-react";

type OpenInGoogleMapsButtonProps = {
  destination: string;
  latitude: number;
  longitude: number;
  className?: string;
};

export function OpenInGoogleMapsButton({
  destination,
  latitude,
  longitude,
  className = "",
}: OpenInGoogleMapsButtonProps) {
  const query = encodeURIComponent(`${latitude},${longitude}`);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${destination} in Google Maps`}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-emerald-800/20 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 ${className}`}
    >
      <MapPinned className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Open in Google Maps</span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}
