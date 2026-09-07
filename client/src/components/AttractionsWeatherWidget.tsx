import React, { useEffect, useMemo, useState } from 'react';
import { Cloud, CloudRain, Info, Leaf, Navigation, RefreshCw, ShieldCheck, Sun, Sunrise, Sunset, Wind, Droplets, Eye, Gauge, MapPin, Search, Thermometer, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Switch } from '@/components/ui/switch';
import { trpc } from '@/lib/trpc';

export interface WeatherData {
  attractionId: string;
  attractionName: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  visibility: number;
  pressure: number;
  feelsLike: number;
  icon: string;
  lastUpdated: string;
}

interface AttractionsWeatherWidgetProps {
  attractions: Array<{
    id: string;
    name: string;
    coordinates: { lat: number; lng: number };
  }>;
}

type TemperatureUnit = 'celsius' | 'fahrenheit';
type ElevationUnit = 'metric' | 'imperial';
type AqiStandard = 'india' | 'worldwide';
type ActiveWeatherLocationSource = 'device' | 'manual' | null;
type SavedWeatherLocation = { id: string; city: string; query: string };

const TEMPERATURE_UNIT_STORAGE_KEY = 'travel-shimla-temperature-unit';
const ELEVATION_UNIT_STORAGE_KEY = 'travel-shimla-elevation-unit';
const AQI_STANDARD_STORAGE_KEY = 'travel-shimla-aqi-standard';
const SAVED_WEATHER_LOCATIONS_STORAGE_KEY = 'travel-shimla-saved-weather-locations';
const HOURLY_LOCATION_REFRESH_MS = 60 * 60 * 1000;

type AirQualityIndicator = 'good' | 'moderate' | 'poor' | 'unavailable';

function getAqiIndicator(value: number | null): AirQualityIndicator {
  if (value === null) return 'unavailable';
  if (value <= 50) return 'good';
  if (value <= 100) return 'moderate';
  return 'poor';
}

function getPollenIndicator(value: number | null): AirQualityIndicator {
  if (value === null) return 'unavailable';
  if (value <= 20) return 'good';
  if (value <= 50) return 'moderate';
  return 'poor';
}

function getIndiaAqiIndicator(value: number | null): AirQualityIndicator {
  if (value === null) return 'unavailable';
  if (value <= 100) return 'good';
  if (value <= 200) return 'moderate';
  return 'poor';
}

const indicatorStyles: Record<AirQualityIndicator, { label: string; className: string; dotClassName: string }> = {
  good: { label: 'Good', className: 'border-emerald-200 bg-emerald-50 text-emerald-800', dotClassName: 'bg-emerald-600' },
  moderate: { label: 'Moderate', className: 'border-amber-200 bg-amber-50 text-amber-800', dotClassName: 'bg-amber-500' },
  poor: { label: 'High', className: 'border-red-200 bg-red-50 text-red-800', dotClassName: 'bg-red-600' },
  unavailable: { label: 'Unavailable', className: 'border-slate-200 bg-slate-50 text-slate-600', dotClassName: 'bg-slate-400' },
};

function AirQualityIndicatorBadge({ indicator, label }: { indicator: AirQualityIndicator; label?: string }) {
  const style = indicatorStyles[indicator];
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${style.className}`}><span className={`h-2 w-2 rounded-full ${style.dotClassName}`} aria-hidden="true" />{label ?? style.label}</span>;
}

type OutdoorActivityGuidance = { title: string; message: string; indicator: AirQualityIndicator };
type AltitudeGuidance = { title: string; message: string; level: 'lower' | 'elevated' | 'high' | 'very-high' | 'unavailable' };

export function getAltitudeGuidance(elevation: number | null): AltitudeGuidance {
  if (elevation === null || !Number.isFinite(elevation)) return { title: 'Elevation unavailable', message: 'Elevation data is not available for this location. Check local trail conditions and current travel-health guidance before a strenuous hike.', level: 'unavailable' };
  if (elevation < 1500) return { title: 'Standard hiking preparation', message: 'This destination is below the higher-altitude travel bands. Use normal hiking preparation, check the weather, and pace the activity to your comfort.', level: 'lower' };
  if (elevation < 2450) return { title: 'Elevated destination', message: 'Take a steady pace, stay hydrated, and allow breaks on longer climbs. Check weather, trail conditions, and your comfort before extending the hike.', level: 'elevated' };
  if (elevation < 3000) return { title: 'High-altitude planning recommended', message: 'Above about 2,450 m, some unacclimatized travelers may be affected by altitude. Avoid going too high too fast, keep the first activities mild, and do not continue ascending if you feel unwell.', level: 'high' };
  return { title: 'Very high-altitude caution', message: 'Above about 3,000 m, plan gradual acclimatization and avoid rapid increases in sleeping altitude. Keep strenuous hiking conservative, use rest days, and seek travel-health advice before a major ascent.', level: 'very-high' };
}

export function getOutdoorActivityGuidance(aqi: number | null, usesIndiaAqi: boolean): OutdoorActivityGuidance {
  if (aqi === null) return {
    title: 'Check again before outdoor plans',
    message: 'A live AQI reading is not available yet. Consider current visibility and local advisories before long outdoor activities.',
    indicator: 'unavailable',
  };
  if (aqi <= 50) return {
    title: 'Great for outdoor plans',
    message: 'Air quality is in the lowest range on the selected scale. Sightseeing, walking, and routine outdoor activity are generally suitable.',
    indicator: 'good',
  };
  if ((usesIndiaAqi && aqi <= 100) || (!usesIndiaAqi && aqi <= 100)) return {
    title: 'Good for most outdoor plans',
    message: 'Most visitors can continue normal sightseeing and outdoor activity. People who notice irritation may prefer shorter or less intense activities.',
    indicator: 'good',
  };
  if ((usesIndiaAqi && aqi <= 200) || (!usesIndiaAqi && aqi <= 150)) return {
    title: 'Sensitive visitors should take care',
    message: 'Consider shorter, lower-intensity outdoor plans for children, older adults, and people sensitive to air pollution. Others can monitor comfort levels.',
    indicator: 'moderate',
  };
  if ((usesIndiaAqi && aqi <= 300) || (!usesIndiaAqi && aqi <= 200)) return {
    title: 'Reduce prolonged outdoor effort',
    message: 'Choose gentler activities, shorten time outside, and consider indoor alternatives for long walks, hikes, or strenuous exercise.',
    indicator: 'moderate',
  };
  if ((usesIndiaAqi && aqi <= 400) || (!usesIndiaAqi && aqi <= 300)) return {
    title: 'Avoid strenuous outdoor activity',
    message: 'Move exercise and long outdoor plans indoors where possible. Keep necessary time outside brief, especially for people sensitive to air pollution.',
    indicator: 'poor',
  };
  return {
    title: 'Stay indoors where possible',
    message: 'Postpone non-essential outdoor plans and strenuous activity. If you must go outside, keep exposure brief and follow local public-health advisories.',
    indicator: 'poor',
  };
}

function OutdoorActivityGuidancePanel({ aqi, usesIndiaAqi }: { aqi: number | null; usesIndiaAqi: boolean }) {
  const guidance = getOutdoorActivityGuidance(aqi, usesIndiaAqi);
  return (
    <section className="mt-3 rounded-md border border-slate-200 bg-white/80 p-3" aria-label="Outdoor activity guidance">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Outdoor activity guidance</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">{guidance.title}</p>
        </div>
        <AirQualityIndicatorBadge indicator={guidance.indicator} label={usesIndiaAqi ? 'India AQI' : 'Worldwide AQI'} />
      </div>
      <p className="mt-2 text-xs leading-5 text-slate-700">{guidance.message}</p>
    </section>
  );
}

function AltitudeAwareGuidancePanel({ elevation, aqi, usesIndiaAqi }: { elevation: number | null; aqi: number | null; usesIndiaAqi: boolean }) {
  const guidance = getAltitudeGuidance(elevation);
  const altitudeValue = elevation === null || !Number.isFinite(elevation) ? '—' : `${Math.round(elevation).toLocaleString()} m · ${Math.round(elevation * 3.28084).toLocaleString()} ft`;
  const aqiGuidance = getOutdoorActivityGuidance(aqi, usesIndiaAqi);
  return (
    <section className="mt-3 rounded-md border border-violet-200 bg-violet-50/70 p-3" aria-label="Altitude-aware hiking guidance">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-900">Altitude-aware hiking guidance</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">{guidance.title}</p>
        </div>
        <span className="rounded-full border border-violet-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-violet-800">Elevation {altitudeValue}</span>
      </div>
      <p className="mt-2 text-xs leading-5 text-slate-700">{guidance.message}</p>
      {aqi !== null && aqiGuidance.indicator === 'poor' && <p className="mt-2 rounded-md border border-red-200 bg-red-50 px-2.5 py-2 text-xs leading-5 text-red-800">Air quality is also limiting outdoor exertion on the selected AQI scale. Prefer shorter, gentler plans or an indoor alternative.</p>}
      <p className="mt-2 text-[11px] leading-5 text-slate-600">General travel information only. If you develop a severe headache, confusion, coordination problems, breathlessness at rest, or feel seriously unwell at altitude, stop ascending and seek urgent medical help.</p>
    </section>
  );
}

type AirQualitySummaryData = {
  usAqi: number | null;
  category: string;
  indiaAqi: number | null;
  indiaCategory: string;
  pm25: number | null;
  pm10: number | null;
  pollen: {
    alder: number | null;
    birch: number | null;
    grass: number | null;
    mugwort: number | null;
    ragweed: number | null;
  };
};

function AirQualitySummary({ label, data, isFetching, error, usesIndiaAqi, elevation }: { label: string; data?: AirQualitySummaryData; isFetching: boolean; error: boolean; usesIndiaAqi: boolean; elevation?: number | null }) {
  const primaryAqi = usesIndiaAqi ? data?.indiaAqi : data?.usAqi;
  const primaryCategory = usesIndiaAqi ? data?.indiaCategory : data?.category;
  const aqiLabel = usesIndiaAqi ? 'India AQI' : 'Worldwide AQI (US)';
  return (
    <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4" aria-label={`${label} air quality and pollen`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">Air quality and pollen</p>
          <p className="mt-1 text-xs text-slate-600">Live Open-Meteo measurements for {label}</p>
          <p className="mt-2 text-xs text-slate-600">{usesIndiaAqi ? 'India AQI: Good 0–50, Satisfactory 51–100, Moderately Polluted 101–200, Poor 201–300, Very Poor 301–400, Severe 401–500.' : 'Worldwide AQI uses the US AQI scale: green ≤ 50, yellow 51–100, red > 100.'} Pollen: green ≤ 20, yellow 21–50, red &gt; 50 grains/m³.</p>
        </div>
        <Gauge className="h-5 w-5 text-sky-700" aria-hidden="true" />
      </div>
      {isFetching && <p className="mt-4 text-sm text-slate-600" role="status">Checking live air quality…</p>}
      {error && !isFetching && <p className="mt-4 text-sm text-amber-800" role="alert">Air-quality and pollen measurements are temporarily unavailable for this location.</p>}
      {data && !isFetching && !error && (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-md bg-white/80 p-3"><p className="text-xs text-slate-600">{aqiLabel}</p><p className="mt-1 text-lg font-bold text-slate-900">{primaryAqi ?? '—'}</p><div className="mt-1 flex flex-wrap items-center gap-2"><span className="text-xs text-slate-600">{primaryCategory}</span><AirQualityIndicatorBadge indicator={usesIndiaAqi ? getIndiaAqiIndicator(primaryAqi ?? null) : getAqiIndicator(primaryAqi ?? null)} label={primaryCategory} /></div></div>
            <div className="rounded-md bg-white/80 p-3"><p className="text-xs text-slate-600">PM2.5</p><p className="mt-1 text-lg font-bold text-slate-900">{data.pm25 === null ? '—' : data.pm25.toFixed(1)}</p><p className="text-xs text-slate-600">µg/m³</p></div>
            <div className="rounded-md bg-white/80 p-3"><p className="text-xs text-slate-600">PM10</p><p className="mt-1 text-lg font-bold text-slate-900">{data.pm10 === null ? '—' : data.pm10.toFixed(1)}</p><p className="text-xs text-slate-600">µg/m³</p></div>
            <div className="rounded-md bg-white/80 p-3"><p className="text-xs text-slate-600">Pollen types</p><p className="mt-1 text-lg font-bold text-slate-900">{Object.values(data.pollen).filter((value) => value !== null).length}/5</p><p className="text-xs text-slate-600">reported</p></div>
          </div>
          <OutdoorActivityGuidancePanel aqi={primaryAqi ?? null} usesIndiaAqi={usesIndiaAqi} />
          <AltitudeAwareGuidancePanel elevation={elevation ?? null} aqi={primaryAqi ?? null} usesIndiaAqi={usesIndiaAqi} />
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-700 sm:grid-cols-5">
            {([['Alder', data.pollen.alder], ['Birch', data.pollen.birch], ['Grass', data.pollen.grass], ['Mugwort', data.pollen.mugwort], ['Ragweed', data.pollen.ragweed]] as const).map(([name, value]) => <p key={name} className="flex items-center justify-between gap-2"><span>{name}</span><span className="inline-flex items-center gap-2"><span className="font-semibold text-slate-900">{value === null ? '—' : value.toFixed(1)}</span><AirQualityIndicatorBadge indicator={getPollenIndicator(value)} /></span></p>)}
          </div>
        </>
      )}
    </div>
  );
}

type ForecastDayView = { date: string; high: number; low: number; condition: string; icon: string };
type DaylightView = { sunrise: string; sunset: string };

function formatForecastTime(value: string) {
  const [hours, minutes] = value.slice(11, 16).split(':').map(Number);
  return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date(2000, 0, 1, hours, minutes));
}

function isCurrentlyDaylight(daylight: DaylightView) {
  const toMinutes = (value: string) => {
    const [hours, minutes] = value.slice(11, 16).split(':').map(Number);
    return hours * 60 + minutes;
  };
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return currentMinutes >= toMinutes(daylight.sunrise) && currentMinutes <= toMinutes(daylight.sunset);
}

function DayNightForecastSummary({
  label,
  forecast,
  forecastFetching,
  forecastError,
  daylight,
  daylightFetching,
  daylightError,
  temperatureUnit,
}: {
  label: string;
  forecast?: ForecastDayView[];
  forecastFetching: boolean;
  forecastError: boolean;
  daylight?: DaylightView;
  daylightFetching: boolean;
  daylightError: boolean;
  temperatureUnit: TemperatureUnit;
}) {
  const formatTemperature = (celsius: number) => temperatureUnit === 'fahrenheit'
    ? `${Math.round((celsius * 9) / 5 + 32)}°F`
    : `${Math.round(celsius)}°C`;
  const daylightLabel = daylight ? (isCurrentlyDaylight(daylight) ? 'Daylight now' : 'Night-time now') : 'Day / night unavailable';

  return (
    <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50/60 p-4" aria-label={`${label} day and night forecast`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">Day & night weather</p>
          <p className="mt-1 text-xs text-slate-600">Live sunrise, sunset, and up to 10 days for {label}</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-800">
          {daylightLabel === 'Daylight now' ? <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" /> : <Sunset className="h-4 w-4 text-indigo-600" aria-hidden="true" />}
          {daylightLabel}
        </div>
      </div>
      {(daylightFetching || forecastFetching) && <p className="mt-3 text-sm text-slate-600" role="status">Loading day/night forecast…</p>}
      {(daylightError || forecastError) && !daylightFetching && !forecastFetching && <p className="mt-3 text-sm text-amber-800" role="alert">Day/night forecast is temporarily unavailable for this location.</p>}
      {daylight && !daylightFetching && !daylightError && (
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-700">
          <span><Sunrise className="mr-1 inline h-3.5 w-3.5 text-amber-600" aria-hidden="true" />Sunrise {formatForecastTime(daylight.sunrise)}</span>
          <span><Sunset className="mr-1 inline h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />Sunset {formatForecastTime(daylight.sunset)}</span>
        </div>
      )}
      {forecast && !forecastFetching && !forecastError && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5" aria-label="Ten-day forecast">
          {forecast.map((day) => (
            <div key={day.date} className={`rounded-lg border p-3 text-center ${day.condition === 'Clear' ? 'border-amber-200 bg-amber-50' : 'border-indigo-200 bg-white/80'}`}>
              <p className="text-xs font-semibold text-slate-700">{new Date(`${day.date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' })}</p>
              <div className="my-2 flex justify-center text-xl" aria-hidden="true">{day.icon}</div>
              <p className="text-xs text-slate-600">{day.condition}</p>
              <p className="mt-2 text-sm font-bold text-slate-900">Day {formatTemperature(day.high)}</p>
              <p className="text-xs text-slate-600">Night {formatTemperature(day.low)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AttractionsWeatherWidget({ attractions }: AttractionsWeatherWidgetProps) {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAttraction, setSelectedAttraction] = useState<string | null>(null);
  const [cityInput, setCityInput] = useState('');
  const [citySearchTerm, setCitySearchTerm] = useState<string | null>(null);
  const [savedWeatherLocations, setSavedWeatherLocations] = useState<SavedWeatherLocation[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = JSON.parse(window.localStorage.getItem(SAVED_WEATHER_LOCATIONS_STORAGE_KEY) || '[]');
      return Array.isArray(stored) ? stored.filter((location): location is SavedWeatherLocation =>
        typeof location?.id === 'string' && typeof location?.city === 'string' && typeof location?.query === 'string'
      ) : [];
    } catch {
      return [];
    }
  });
  const [activeWeatherLocationSource, setActiveWeatherLocationSource] = useState<ActiveWeatherLocationSource>(null);
  const [locationCoordinates, setLocationCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationAccuracy, setLocationAccuracy] = useState<number | null>(null);
  const [locationUpdatedAt, setLocationUpdatedAt] = useState<Date | null>(null);
  const [isRequestingLocation, setIsRequestingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [hourlyLocalWeatherRefreshEnabled, setHourlyLocalWeatherRefreshEnabled] = useState(false);
  const [aqiStandard, setAqiStandard] = useState<AqiStandard>(() => {
    if (typeof window === 'undefined') return 'india';
    return window.localStorage.getItem(AQI_STANDARD_STORAGE_KEY) === 'worldwide' ? 'worldwide' : 'india';
  });
  const [temperatureUnit, setTemperatureUnit] = useState<TemperatureUnit>(() => {
    if (typeof window === 'undefined') return 'celsius';
    return window.localStorage.getItem(TEMPERATURE_UNIT_STORAGE_KEY) === 'fahrenheit'
      ? 'fahrenheit'
      : 'celsius';
  });
  const [elevationUnit, setElevationUnit] = useState<ElevationUnit>(() => {
    if (typeof window === 'undefined') return 'metric';
    return window.localStorage.getItem(ELEVATION_UNIT_STORAGE_KEY) === 'imperial' ? 'imperial' : 'metric';
  });

  useEffect(() => {
    window.localStorage.setItem(TEMPERATURE_UNIT_STORAGE_KEY, temperatureUnit);
  }, [temperatureUnit]);

  useEffect(() => {
    window.localStorage.setItem(ELEVATION_UNIT_STORAGE_KEY, elevationUnit);
  }, [elevationUnit]);

  useEffect(() => {
    window.localStorage.setItem(AQI_STANDARD_STORAGE_KEY, aqiStandard);
  }, [aqiStandard]);

  useEffect(() => {
    window.localStorage.setItem(SAVED_WEATHER_LOCATIONS_STORAGE_KEY, JSON.stringify(savedWeatherLocations));
  }, [savedWeatherLocations]);

  const formatTemperature = (celsius: number) => {
    const value = temperatureUnit === 'fahrenheit'
      ? Math.round((celsius * 9) / 5 + 32)
      : celsius;
    return `${value}°${temperatureUnit === 'fahrenheit' ? 'F' : 'C'}`;
  };

  const formatElevation = (meters: number | null) => {
    if (meters === null || !Number.isFinite(meters)) return 'Unavailable';
    return elevationUnit === 'imperial'
      ? `${Math.round(meters * 3.28084).toLocaleString()} ft`
      : `${Math.round(meters).toLocaleString()} m`;
  };

  const formatDaylightTime = (value: string) => {
    const [hours, minutes] = value.slice(11, 16).split(':').map(Number);
    return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(
      new Date(2000, 0, 1, hours, minutes)
    );
  };

  const getDaylightProgress = (sunrise: string, sunset: string) => {
    const toMinutes = (value: string) => {
      const [hours, minutes] = value.slice(11, 16).split(':').map(Number);
      return hours * 60 + minutes;
    };
    const sunriseMinutes = toMinutes(sunrise);
    const sunsetMinutes = toMinutes(sunset);
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const isDaylight = currentMinutes >= sunriseMinutes && currentMinutes <= sunsetMinutes;
    const progress = isDaylight
      ? Math.round(((currentMinutes - sunriseMinutes) / (sunsetMinutes - sunriseMinutes)) * 100)
      : 0;
    return { isDaylight, progress: Math.max(0, Math.min(100, progress)) };
  };

  const getWindDirectionLabel = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round((((degrees % 360) + 360) % 360) / 45) % 8];
  };

  const cityWeatherQuery = trpc.features.weather.searchCity.useQuery(
    { city: citySearchTerm ?? '' },
    {
      enabled: Boolean(citySearchTerm),
      retry: false,
      refetchOnWindowFocus: false,
    }
  );

  const localWeatherQuery = trpc.features.weather.getByCoordinates.useQuery(
    {
      latitude: locationCoordinates?.latitude ?? 0,
      longitude: locationCoordinates?.longitude ?? 0,
    },
    {
      enabled: Boolean(locationCoordinates),
      retry: false,
      refetchOnWindowFocus: false,
    }
  );

  const selectedCoordinates = attractions.find((attraction) => attraction.id === selectedAttraction)?.coordinates;
  const selectedWeatherQuery = trpc.features.weather.getByCoordinates.useQuery(
    {
      latitude: selectedCoordinates?.lat ?? 0,
      longitude: selectedCoordinates?.lng ?? 0,
    },
    {
      enabled: Boolean(selectedCoordinates),
      retry: false,
      refetchOnWindowFocus: false,
    }
  );
  const airQualityQuery = trpc.features.weather.getAirQuality.useQuery(
    {
      latitude: selectedCoordinates?.lat ?? 0,
      longitude: selectedCoordinates?.lng ?? 0,
    },
    {
      enabled: Boolean(selectedCoordinates),
      retry: false,
      refetchOnWindowFocus: false,
    }
  );
  const localAirQualityInput = useMemo(() => ({
    latitude: locationCoordinates?.latitude ?? 0,
    longitude: locationCoordinates?.longitude ?? 0,
  }), [locationCoordinates]);
  const localAirQualityQuery = trpc.features.weather.getAirQuality.useQuery(localAirQualityInput, {
    enabled: Boolean(locationCoordinates),
    retry: false,
    refetchOnWindowFocus: false,
  });
  const searchedAirQualityInput = useMemo(() => ({
    latitude: cityWeatherQuery.data?.latitude ?? 0,
    longitude: cityWeatherQuery.data?.longitude ?? 0,
  }), [cityWeatherQuery.data?.latitude, cityWeatherQuery.data?.longitude]);
  const searchedAirQualityQuery = trpc.features.weather.getAirQuality.useQuery(searchedAirQualityInput, {
    enabled: Boolean(cityWeatherQuery.data),
    retry: false,
    refetchOnWindowFocus: false,
  });
  const tenDayForecastQuery = trpc.features.weather.getTenDayForecast.useQuery(
    {
      latitude: selectedCoordinates?.lat ?? 0,
      longitude: selectedCoordinates?.lng ?? 0,
    },
    {
      enabled: Boolean(selectedCoordinates),
      retry: false,
      refetchOnWindowFocus: false,
    }
  );
  const daylightQuery = trpc.features.weather.getDaylightTimes.useQuery(
    {
      latitude: selectedCoordinates?.lat ?? 0,
      longitude: selectedCoordinates?.lng ?? 0,
    },
    {
      enabled: Boolean(selectedCoordinates),
      retry: false,
      refetchOnWindowFocus: false,
    }
  );
  const localTenDayForecastQuery = trpc.features.weather.getTenDayForecast.useQuery(localAirQualityInput, {
    enabled: Boolean(locationCoordinates),
    retry: false,
    refetchOnWindowFocus: false,
  });
  const searchedTenDayForecastQuery = trpc.features.weather.getTenDayForecast.useQuery(searchedAirQualityInput, {
    enabled: Boolean(cityWeatherQuery.data),
    retry: false,
    refetchOnWindowFocus: false,
  });
  const localDaylightQuery = trpc.features.weather.getDaylightTimes.useQuery(localAirQualityInput, {
    enabled: Boolean(locationCoordinates),
    retry: false,
    refetchOnWindowFocus: false,
  });
  const searchedDaylightQuery = trpc.features.weather.getDaylightTimes.useQuery(searchedAirQualityInput, {
    enabled: Boolean(cityWeatherQuery.data),
    retry: false,
    refetchOnWindowFocus: false,
  });

  const handleCitySearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const city = cityInput.trim();
    if (city.length >= 2) {
      setActiveWeatherLocationSource('manual');
      setLocationCoordinates(null);
      setLocationAccuracy(null);
      setLocationUpdatedAt(null);
      setLocationError(null);
      setHourlyLocalWeatherRefreshEnabled(false);
      setCitySearchTerm(city);
    }
  };

  const handleUseMyLocation = (preserveCurrentResult = false) => {
    if (!navigator.geolocation) {
      setLocationError('Location services are not supported by this browser. Search for a city instead.');
      return;
    }

    setLocationError(null);
    setActiveWeatherLocationSource('device');
    setCitySearchTerm(null);
    if (!preserveCurrentResult) {
      setLocationCoordinates(null);
      setLocationAccuracy(null);
      setLocationUpdatedAt(null);
    }
    setIsRequestingLocation(true);

    const applyPosition = ({ coords }: GeolocationPosition) => {
      const { latitude, longitude, accuracy } = coords;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
        setLocationError('Your browser returned an invalid location. Please try again or search for a city.');
        setIsRequestingLocation(false);
        return;
      }
      setLocationCoordinates({ latitude, longitude });
      setLocationAccuracy(Number.isFinite(accuracy) ? Math.round(accuracy) : null);
      setLocationUpdatedAt(new Date());
      setIsRequestingLocation(false);
    };

    const showLocationError = (error: GeolocationPositionError) => {
      const messages: Record<number, string> = {
        1: 'Location permission was denied. You can search for a city instead.',
        2: 'Your location could not be determined. Please try again or search for a city.',
        3: 'Location request timed out. Please try again or search for a city.',
      };
      if (error.code === 1) setHourlyLocalWeatherRefreshEnabled(false);
      setLocationError(messages[error.code] || 'Unable to access your location. Search for a city instead.');
      setIsRequestingLocation(false);
    };

    const retryWithoutGps = (error: GeolocationPositionError) => {
      if (error.code !== 3) {
        showLocationError(error);
        return;
      }
      navigator.geolocation.getCurrentPosition(applyPosition, showLocationError, {
        enableHighAccuracy: false,
        timeout: 10_000,
        maximumAge: 60_000,
      });
    };

    navigator.geolocation.getCurrentPosition(applyPosition, retryWithoutGps, {
      enableHighAccuracy: true,
      timeout: 15_000,
      maximumAge: 0,
    });
  };

  useEffect(() => {
    if (!hourlyLocalWeatherRefreshEnabled || !locationCoordinates || isRequestingLocation) return;

    const timeoutId = window.setTimeout(() => {
      handleUseMyLocation(true);
    }, HOURLY_LOCATION_REFRESH_MS);

    return () => window.clearTimeout(timeoutId);
  }, [hourlyLocalWeatherRefreshEnabled, isRequestingLocation, locationCoordinates, locationError]);

  const saveWeatherLocation = (city: string, query: string) => {
    const id = city.toLocaleLowerCase();
    setSavedWeatherLocations((locations) => {
      if (locations.some((location) => location.id === id)) return locations;
      return [...locations, { id, city, query }].slice(-6);
    });
  };

  const handleSaveWeatherLocation = () => {
    const weather = cityWeatherQuery.data;
    if (!weather || !citySearchTerm) return;
    saveWeatherLocation(weather.city, citySearchTerm);
  };

  const handleSaveCurrentWeatherLocation = () => {
    const city = localWeatherQuery.data?.city;
    if (!city || city === 'Your current location') return;
    saveWeatherLocation(city, city);
  };

  const handleSelectSavedWeatherLocation = (location: SavedWeatherLocation) => {
    setCityInput(location.query);
    setActiveWeatherLocationSource('manual');
    setLocationCoordinates(null);
    setLocationAccuracy(null);
    setLocationUpdatedAt(null);
    setLocationError(null);
    setHourlyLocalWeatherRefreshEnabled(false);
    setCitySearchTerm(location.query);
  };

  const handleRemoveSavedWeatherLocation = (id: string) => {
    setSavedWeatherLocations((locations) => locations.filter((location) => location.id !== id));
  };

  const handleClearSavedWeatherLocations = () => {
    setSavedWeatherLocations([]);
  };

  // Mock weather data - in production, this would call a real weather API
  useEffect(() => {
    const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Clear'];
    const conditionIcons: Record<string, string> = {
      'Sunny': '☀️',
      'Partly Cloudy': '⛅',
      'Cloudy': '☁️',
      'Light Rain': '🌧️',
      'Clear': '🌤️',
    };
    const mockWeatherData: WeatherData[] = attractions.map((attraction) => {
      const condition = conditions[Math.floor(Math.random() * conditions.length)];

      return {
        attractionId: attraction.id,
        attractionName: attraction.name,
        temperature: Math.round(15 + Math.random() * 15),
        condition,
        humidity: Math.round(40 + Math.random() * 40),
        windSpeed: Math.round(5 + Math.random() * 20),
        windDirection: Math.round(Math.random() * 359),
        visibility: Math.round(8 + Math.random() * 2),
        pressure: Math.round(900 + Math.random() * 100),
        feelsLike: Math.round(12 + Math.random() * 15),
        icon: conditionIcons[condition] || '☀️',
        lastUpdated: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
    });

    setTimeout(() => {
      setWeatherData(mockWeatherData);
      setLoading(false);
      if (mockWeatherData.length > 0) {
        setSelectedAttraction(mockWeatherData[0].attractionId);
      }
    }, 500);
  }, [attractions]);

  const getWeatherIcon = (condition: string, compact = false) => {
    const size = compact ? 'h-5 w-5' : 'h-8 w-8';
    switch (condition.toLowerCase()) {
      case 'sunny':
      case 'clear':
        return <Sun className={`${size} text-yellow-500 weather-icon-sun`} aria-hidden="true" />;
      case 'cloudy':
      case 'partly cloudy':
        return <Cloud className={`${size} text-slate-500 weather-icon-cloud`} aria-hidden="true" />;
      case 'light rain':
      case 'rainy':
        return <CloudRain className={`${size} text-blue-600 weather-icon-rain`} aria-hidden="true" />;
      default:
        return <Sun className={`${size} text-yellow-500 weather-icon-sun`} aria-hidden="true" />;
    }
  };

  const getWeatherColor = (condition: string): string => {
    switch (condition.toLowerCase()) {
      case 'sunny':
      case 'clear':
        return 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-100 border-amber-200';
      case 'cloudy':
      case 'partly cloudy':
        return 'bg-gradient-to-br from-slate-50 via-slate-100 to-sky-100 border-slate-200';
      case 'light rain':
      case 'rainy':
        return 'bg-gradient-to-br from-blue-50 via-sky-100 to-cyan-100 border-sky-200';
      default:
        return 'bg-gradient-to-br from-slate-50 via-slate-100 to-sky-50 border-slate-200';
    }
  };

  const selectedWeatherFallback = weatherData.find(w => w.attractionId === selectedAttraction);
  const selectedWeather = selectedWeatherFallback && selectedWeatherQuery.data
    ? {
        ...selectedWeatherFallback,
        temperature: selectedWeatherQuery.data.temperature,
        feelsLike: selectedWeatherQuery.data.feelsLike,
        humidity: selectedWeatherQuery.data.humidity,
        windSpeed: selectedWeatherQuery.data.windSpeed,
        windDirection: selectedWeatherQuery.data.windDirection,
        condition: selectedWeatherQuery.data.condition,
        icon: selectedWeatherQuery.data.icon,
        lastUpdated: new Date(selectedWeatherQuery.data.lastUpdated).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
      }
    : selectedWeatherFallback;
  const selectedAttractionUsesIndiaAqi = aqiStandard === 'india';

  if (loading) {
    return (
      <section
        className="w-full rounded-lg bg-white p-6 shadow-lg"
        aria-busy="true"
        aria-live="polite"
        aria-label="Loading current weather conditions"
      >
        <span className="sr-only">Loading weather conditions for attractions.</span>
        <div className="mb-6 space-y-2">
          <div className="h-6 w-72 max-w-full animate-pulse rounded-md bg-slate-200" />
          <div className="h-4 w-48 animate-pulse rounded-md bg-slate-100" />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="rounded-lg border-2 border-slate-100 bg-slate-50 p-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="space-y-2">
                  <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
                  <div className="h-3 w-16 animate-pulse rounded bg-slate-100" />
                </div>
                <div className="h-9 w-9 animate-pulse rounded-full bg-slate-200" />
              </div>
              <div className="space-y-3">
                <div className="h-8 w-28 animate-pulse rounded bg-slate-200" />
                <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
                  <div className="h-3 animate-pulse rounded bg-slate-100" />
                  <div className="h-3 animate-pulse rounded bg-slate-100" />
                </div>
                <div className="h-3 w-20 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
      <div className="w-full space-y-6">
      {/* Weather Overview Grid */}
      <div className="rounded-lg bg-white p-4 shadow-lg sm:p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-slate-700 sm:text-xl">Real-time weather conditions at popular destinations</h3>
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex w-fit rounded-lg border border-slate-200 bg-slate-50 p-1"
              role="group"
              aria-label="Temperature unit"
            >
              <button
                type="button"
                onClick={() => setTemperatureUnit('celsius')}
                aria-pressed={temperatureUnit === 'celsius'}
                className={`rounded-md px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
                  temperatureUnit === 'celsius'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                °C
              </button>
              <button
                type="button"
                onClick={() => setTemperatureUnit('fahrenheit')}
                aria-pressed={temperatureUnit === 'fahrenheit'}
                className={`rounded-md px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
                  temperatureUnit === 'fahrenheit'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                °F
              </button>
            </div>
            <div
              className="inline-flex w-fit rounded-lg border border-slate-200 bg-slate-50 p-1"
              role="group"
              aria-label="AQI standard"
            >
              <button
                type="button"
                onClick={() => setAqiStandard('india')}
                aria-pressed={aqiStandard === 'india'}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
                  aqiStandard === 'india'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                India AQI
              </button>
              <button
                type="button"
                onClick={() => setAqiStandard('worldwide')}
                aria-pressed={aqiStandard === 'worldwide'}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
                  aqiStandard === 'worldwide'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                Worldwide AQI
              </button>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1"
                  aria-label="Learn about AQI scales"
                >
                  <Info className="h-4 w-4" aria-hidden="true" />
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-[min(22rem,calc(100vw-2rem))] border-sky-200 bg-white p-4 text-slate-700">
                <h4 className="text-sm font-bold text-slate-900">How AQI scales differ</h4>
                <p className="mt-1 text-xs leading-5 text-slate-600">Both options use the same live particulate measurements. Switching changes the AQI scale, category names, and health guidance shown in this widget.</p>
                <div className="mt-3 space-y-3 text-xs leading-5">
                  <section aria-label="India AQI scale" className="rounded-md border border-emerald-100 bg-emerald-50/60 p-3">
                    <p className="font-semibold text-slate-900">India AQI (CPCB)</p>
                    <p className="mt-1 text-slate-700">Good 0–50 · Satisfactory 51–100 · Moderately Polluted 101–200 · Poor 201–300 · Very Poor 301–400 · Severe 401–500.</p>
                  </section>
                  <section aria-label="Worldwide AQI scale" className="rounded-md border border-sky-100 bg-sky-50/60 p-3">
                    <p className="font-semibold text-slate-900">Worldwide AQI (US scale)</p>
                    <p className="mt-1 text-slate-700">Good 0–50 · Moderate 51–100 · Unhealthy for Sensitive Groups 101–150 · Unhealthy 151–200 · Very Unhealthy 201–300 · Hazardous 301–500.</p>
                  </section>
                </div>
                <p className="mt-3 text-xs font-medium text-slate-700">Choose the scale you understand best; it does not change the underlying weather or pollution measurements.</p>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <form onSubmit={handleCitySearch} className="mb-6 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="weather-city-search" className="sr-only">Search weather by city</label>
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="weather-city-search"
              type="search"
              value={cityInput}
              onChange={(event) => setCityInput(event.target.value)}
              placeholder="Search weather in a city, e.g. Delhi"
              minLength={2}
              required
              className="h-10 w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>
          <button
            type="submit"
            disabled={cityInput.trim().length < 2 || cityWeatherQuery.isFetching}
            className="h-10 w-full rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {cityWeatherQuery.isFetching ? 'Searching…' : 'Search'}
          </button>
            <button
              type="button"
              onClick={() => handleUseMyLocation()}
              disabled={isRequestingLocation || localWeatherQuery.isFetching}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-emerald-700 bg-white px-4 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {isRequestingLocation || localWeatherQuery.isFetching ? 'Getting live location…' : 'Use My Location'}
          </button>
        </form>

        {savedWeatherLocations.length > 0 && (
          <div className="mb-6 border-t border-slate-100 pt-4" aria-label="Saved weather locations">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-700">Saved locations</p>
              <button
                type="button"
                onClick={handleClearSavedWeatherLocations}
                className="rounded-md px-2 py-1 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-1"
              >
                Clear All
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {savedWeatherLocations.map((location) => (
                <div key={location.id} className="inline-flex max-w-full items-center rounded-full border border-emerald-200 bg-emerald-50">
                  <button
                    type="button"
                    onClick={() => handleSelectSavedWeatherLocation(location)}
                    className="max-w-52 truncate px-3 py-2 text-sm font-medium text-emerald-900 transition-colors hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-inset"
                    title={`Check weather for ${location.city}`}
                  >
                    {location.city}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveSavedWeatherLocation(location.id)}
                    className="mr-1 rounded-full p-1 text-emerald-800 transition-colors hover:bg-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                    aria-label={`Remove ${location.city} from saved locations`}
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeWeatherLocationSource === 'device' && (isRequestingLocation || locationError || locationCoordinates) && (
          <div aria-live="polite" className="mb-6">
            {(isRequestingLocation || localWeatherQuery.isFetching) && (
              <div className="animate-pulse rounded-lg border border-emerald-100 bg-emerald-50 p-4">
                <div className="h-4 w-44 rounded bg-emerald-100" />
                <div className="mt-3 h-8 w-28 rounded bg-emerald-100" />
              </div>
            )}
            {locationError && !isRequestingLocation && (
              <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                <p>{locationError}</p>
                {locationError.startsWith('Location permission was denied') && (
                  <div className="mt-4 rounded-md border border-amber-200 bg-white/70 p-3 text-slate-700" aria-label="Location permission help">
                    <p className="font-semibold text-slate-900">Allow location access, then try again</p>
                    <div className="mt-3 grid gap-3 text-xs leading-5 sm:grid-cols-3">
                      <p><span className="font-semibold text-slate-900">Chrome or Edge:</span> Select the site-controls icon beside the address bar, set <strong>Location</strong> to <strong>Allow</strong>, then reload.</p>
                      <p><span className="font-semibold text-slate-900">Safari:</span> Open the website settings or device location settings, allow this website to use your location, then return and reload.</p>
                      <p><span className="font-semibold text-slate-900">Firefox:</span> Select the padlock beside the address bar, clear the blocked location permission, then choose <strong>Allow</strong> when prompted.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => document.getElementById('weather-city-search')?.focus()}
                      className="mt-3 min-h-10 rounded-md border border-emerald-700 bg-white px-3 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                    >
                      Search for a city instead
                    </button>
                  </div>
                )}
              </div>
            )}
            {localWeatherQuery.error && !localWeatherQuery.isFetching && !locationError && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {localWeatherQuery.error.message || 'Unable to load weather for your location. Please try again.'}
              </div>
            )}
            {localWeatherQuery.data && !localWeatherQuery.isFetching && (
              <>
              <div className="rounded-lg border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl" aria-hidden="true">{localWeatherQuery.data.icon}</span>
                    <div>
                      <p className="flex items-center gap-1 text-sm font-semibold text-slate-900">
                        <MapPin className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        {localWeatherQuery.data.city && localWeatherQuery.data.city !== 'Your current location'
                          ? `Your current location · ${localWeatherQuery.data.city}`
                          : 'Your current location'}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{localWeatherQuery.data.condition}</p>
                      {locationUpdatedAt && (
                        <p className="mt-1 text-xs text-slate-500">
                          Live location updated {locationUpdatedAt.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                          {locationAccuracy !== null ? ` · accurate to about ${locationAccuracy} m` : ''}
                        </p>
                      )}
                      {locationCoordinates && (
                        <div className="mt-2 space-y-0.5 text-xs text-slate-600" aria-label="Current location coordinates and elevation">
                          <p>Coordinates: {locationCoordinates.latitude.toFixed(5)}, {locationCoordinates.longitude.toFixed(5)}</p>
                          <div className="flex flex-wrap items-center gap-2">
                            <p>Elevation: {formatElevation(typeof localWeatherQuery.data.elevation === 'number' ? localWeatherQuery.data.elevation : null)}</p>
                            <span className="text-slate-400" aria-hidden="true">·</span>
                            <span className="text-[11px] font-medium text-slate-500">{elevationUnit === 'metric' ? 'Metric' : 'Imperial'}</span>
                            <Switch
                              checked={elevationUnit === 'imperial'}
                              onCheckedChange={(checked) => setElevationUnit(checked ? 'imperial' : 'metric')}
                              aria-label="Use imperial feet for elevation"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {getWeatherIcon(localWeatherQuery.data.condition, true)}
                        <p className="text-2xl font-bold text-slate-900">{formatTemperature(localWeatherQuery.data.temperature)}</p>
                      </div>
                      <p className="text-xs text-slate-600">Feels like {formatTemperature(localWeatherQuery.data.feelsLike)}</p>
                    </div>
                    <div className="border-l border-emerald-200 pl-4 text-xs text-slate-600">
                      <p>Humidity {localWeatherQuery.data.humidity}%</p>
                      <p className="mt-1">Wind {localWeatherQuery.data.windSpeed} km/h</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleUseMyLocation(true)}
                      disabled={isRequestingLocation || localWeatherQuery.isFetching}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-white hover:text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
                      aria-label="Refresh live location"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${isRequestingLocation || localWeatherQuery.isFetching ? 'animate-spin' : ''}`} aria-hidden="true" />
                      Refresh location
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveCurrentWeatherLocation}
                      disabled={!localWeatherQuery.data.city || localWeatherQuery.data.city === 'Your current location' || savedWeatherLocations.some((location) => location.id === localWeatherQuery.data.city.toLocaleLowerCase())}
                      className="inline-flex min-h-10 items-center rounded-md border border-emerald-700 bg-white px-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:cursor-default disabled:border-emerald-200 disabled:text-emerald-600"
                    >
                      {savedWeatherLocations.some((location) => location.id === localWeatherQuery.data.city.toLocaleLowerCase()) ? 'Saved' : 'Save location'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLocationCoordinates(null);
                        setLocationAccuracy(null);
                        setLocationUpdatedAt(null);
                        setLocationError(null);
                        setHourlyLocalWeatherRefreshEnabled(false);
                      }}
                      className="rounded-md p-2 text-slate-500 transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      aria-label="Clear local weather result"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-3 rounded-lg border border-emerald-200 bg-white/70 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Hourly local weather refresh</p>
                  <p className="mt-0.5 text-xs text-slate-600">Optional. Rechecks your location and weather every hour while this page stays open.</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-xs font-semibold text-emerald-800" aria-live="polite">{hourlyLocalWeatherRefreshEnabled ? 'On' : 'Off'}</span>
                  <Switch
                    checked={hourlyLocalWeatherRefreshEnabled}
                    onCheckedChange={setHourlyLocalWeatherRefreshEnabled}
                    disabled={isRequestingLocation || localWeatherQuery.isFetching}
                    aria-label="Refresh local weather every hour"
                  />
                </div>
              </div>
              <div className="mt-3">
                <AirQualitySummary
                  label={localWeatherQuery.data.city || 'your current location'}
                  data={localAirQualityQuery.data}
                  isFetching={localAirQualityQuery.isFetching}
                  error={Boolean(localAirQualityQuery.error)}
                  usesIndiaAqi={aqiStandard === 'india'}
                  elevation={typeof localWeatherQuery.data.elevation === 'number' ? localWeatherQuery.data.elevation : null}
                />
                <DayNightForecastSummary
                  label={localWeatherQuery.data.city || 'your current location'}
                  forecast={localTenDayForecastQuery.data}
                  forecastFetching={localTenDayForecastQuery.isFetching}
                  forecastError={Boolean(localTenDayForecastQuery.error)}
                  daylight={localDaylightQuery.data}
                  daylightFetching={localDaylightQuery.isFetching}
                  daylightError={Boolean(localDaylightQuery.error)}
                  temperatureUnit={temperatureUnit}
                />
              </div>
              </>
            )}
          </div>
        )}

        {activeWeatherLocationSource === 'manual' && citySearchTerm && (
          <div aria-live="polite" className="mb-6">
            {cityWeatherQuery.isFetching && (
              <div className="animate-pulse rounded-lg border border-emerald-100 bg-emerald-50 p-4">
                <div className="h-4 w-40 rounded bg-emerald-100" />
                <div className="mt-3 h-8 w-24 rounded bg-emerald-100" />
              </div>
            )}
            {cityWeatherQuery.error && !cityWeatherQuery.isFetching && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {cityWeatherQuery.error.message || 'Unable to load weather for that city. Please try again.'}
              </div>
            )}
            {cityWeatherQuery.data && !cityWeatherQuery.isFetching && (
              <>
              <div className="rounded-lg border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl" aria-hidden="true">{cityWeatherQuery.data.icon}</span>
                    <div>
                      <p className="flex items-center gap-1 text-sm font-semibold text-slate-900">
                        <MapPin className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        Weather for {cityWeatherQuery.data.city}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{cityWeatherQuery.data.condition}</p>
                      <div className="mt-2 space-y-0.5 text-xs text-slate-600" aria-label="Searched location coordinates and elevation">
                        <p>Coordinates: {typeof cityWeatherQuery.data.latitude === 'number' ? cityWeatherQuery.data.latitude.toFixed(5) : 'Unavailable'}, {typeof cityWeatherQuery.data.longitude === 'number' ? cityWeatherQuery.data.longitude.toFixed(5) : 'Unavailable'}</p>
                        <div className="flex flex-wrap items-center gap-2">
                          <p>Elevation: {formatElevation(typeof cityWeatherQuery.data.elevation === 'number' ? cityWeatherQuery.data.elevation : null)} ({elevationUnit === 'metric' ? 'Metric' : 'Imperial'})</p>
                          <Switch
                            checked={elevationUnit === 'imperial'}
                            onCheckedChange={(checked) => setElevationUnit(checked ? 'imperial' : 'metric')}
                            aria-label="Use imperial feet for elevation"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {getWeatherIcon(cityWeatherQuery.data.condition, true)}
                        <p className="text-2xl font-bold text-slate-900">{formatTemperature(cityWeatherQuery.data.temperature)}</p>
                      </div>
                      <p className="text-xs text-slate-600">Feels like {formatTemperature(cityWeatherQuery.data.feelsLike)}</p>
                    </div>
                    <div className="border-l border-emerald-200 pl-4 text-xs text-slate-600">
                      <p>Humidity {cityWeatherQuery.data.humidity}%</p>
                      <p className="mt-1">Wind {cityWeatherQuery.data.windSpeed} km/h</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSaveWeatherLocation}
                      disabled={savedWeatherLocations.some((location) => location.id === cityWeatherQuery.data.city.toLocaleLowerCase())}
                      className="rounded-md border border-emerald-700 px-3 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:cursor-default disabled:border-emerald-200 disabled:text-emerald-600"
                    >
                      {savedWeatherLocations.some((location) => location.id === cityWeatherQuery.data.city.toLocaleLowerCase()) ? 'Saved' : 'Save location'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCityInput('');
                        setCitySearchTerm(null);
                        setActiveWeatherLocationSource(null);
                      }}
                      className="rounded-md p-2 text-slate-500 transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      aria-label="Clear city weather result"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <AirQualitySummary
                  label={cityWeatherQuery.data.city}
                  data={searchedAirQualityQuery.data}
                  isFetching={searchedAirQualityQuery.isFetching}
                  error={Boolean(searchedAirQualityQuery.error)}
                  usesIndiaAqi={aqiStandard === 'india'}
                  elevation={typeof cityWeatherQuery.data.elevation === 'number' ? cityWeatherQuery.data.elevation : null}
                />
                <DayNightForecastSummary
                  label={cityWeatherQuery.data.city}
                  forecast={searchedTenDayForecastQuery.data}
                  forecastFetching={searchedTenDayForecastQuery.isFetching}
                  forecastError={Boolean(searchedTenDayForecastQuery.error)}
                  daylight={searchedDaylightQuery.data}
                  daylightFetching={searchedDaylightQuery.isFetching}
                  daylightError={Boolean(searchedDaylightQuery.error)}
                  temperatureUnit={temperatureUnit}
                />
              </div>
              </>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {weatherData.map((weather) => (
            <button
              key={weather.attractionId}
              type="button"
              onClick={() => setSelectedAttraction(weather.attractionId)}
              aria-pressed={selectedAttraction === weather.attractionId}
              className={`group w-full cursor-pointer rounded-lg border-2 p-4 text-left transform-gpu transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none ${getWeatherColor(weather.condition)} ${
                selectedAttraction === weather.attractionId
                  ? 'border-emerald-600 shadow-md'
                  : 'hover:border-emerald-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 text-sm truncate">
                    {weather.attractionName}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">{weather.condition}</p>
                </div>
                <div className="text-2xl">{weather.icon}</div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  {getWeatherIcon(weather.condition, true)}
                  <span className="text-2xl font-bold text-slate-900">
                    {formatTemperature(weather.temperature)}
                  </span>
                  <span className="text-xs text-slate-600">
                    Feels {formatTemperature(weather.feelsLike)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                  <div className="flex items-center gap-1">
                    <Droplets className="w-3 h-3 text-blue-500" />
                    <span className="text-xs text-slate-600">{weather.humidity}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Wind className="w-3 h-3 text-slate-500" />
                    <span className="text-xs text-slate-600">{weather.windSpeed} km/h</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-2">Updated: {weather.lastUpdated}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Weather Panel */}
      {selectedWeather && (
        <Card className="border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 sm:p-6">
          <div className="space-y-6">
            {selectedWeatherQuery.isFetching && (
              <div role="status" aria-live="polite" className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-white/80 p-3 text-sm text-emerald-900">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-700 border-t-transparent" aria-hidden="true" />
                Refreshing live weather details for {selectedWeather.attractionName}…
              </div>
            )}
            {selectedWeatherQuery.error && !selectedWeatherQuery.isFetching && (
              <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                Live weather details are temporarily unavailable. Showing the latest attraction conditions instead.
              </div>
            )}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {selectedWeather.attractionName}
              </h3>
              <p className="text-slate-600">Detailed weather information</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Temperature */}
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-600">Temperature</span>
                  {getWeatherIcon(selectedWeather.condition, true)}
                </div>
                <p className="text-3xl font-bold text-slate-900">{formatTemperature(selectedWeather.temperature)}</p>
                <p className="text-xs text-slate-600 mt-1">Measured temperature</p>
              </div>

              {/* Feels Like */}
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-600">Feels like</span>
                  <Thermometer className="w-5 h-5 text-rose-500" aria-hidden="true" />
                </div>
                <p className="text-3xl font-bold text-slate-900">{formatTemperature(selectedWeather.feelsLike)}</p>
                <p className="text-xs text-slate-600 mt-1">Perceived outdoor temperature</p>
              </div>

              {/* Condition */}
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-600">Condition</span>
                  {getWeatherIcon(selectedWeather.condition)}
                </div>
                <p className="text-2xl font-bold text-slate-900">{selectedWeather.condition}</p>
                <p className="text-xs text-slate-600 mt-1">Current conditions</p>
              </div>

              {/* Humidity */}
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-600">Humidity</span>
                  <Droplets className="w-5 h-5 text-blue-500" />
                </div>
                <p className="text-3xl font-bold text-slate-900">{selectedWeather.humidity}%</p>
                <p className="text-xs text-slate-600 mt-1">Moisture level</p>
              </div>

              {/* Daylight */}
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-600">Daylight</span>
                  <Sunrise className="w-5 h-5 text-amber-500" aria-hidden="true" />
                </div>
                {daylightQuery.isFetching && <div className="h-8 w-28 animate-pulse rounded bg-slate-100" aria-label="Loading daylight times" />}
                {daylightQuery.data && !daylightQuery.isFetching && (() => {
                  const daylight = getDaylightProgress(daylightQuery.data.sunrise, daylightQuery.data.sunset);
                  return (
                    <div className="flex items-center gap-3">
                      <div
                        role="img"
                        aria-label={daylight.isDaylight ? `${daylight.progress}% of daylight has elapsed` : "It is currently outside daylight hours"}
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
                        style={{ background: `conic-gradient(${daylight.isDaylight ? '#f59e0b' : '#94a3b8'} ${daylight.progress * 3.6}deg, #e2e8f0 0deg)` }}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                          <Sun className={`h-5 w-5 ${daylight.isDaylight ? 'text-amber-500' : 'text-slate-500'}`} aria-hidden="true" />
                        </div>
                      </div>
                      <div className="min-w-0 space-y-1 text-sm">
                        <p className="flex items-center justify-between gap-2 font-semibold text-slate-900"><span className="inline-flex items-center gap-1"><Sunrise className="h-4 w-4 text-amber-500" aria-hidden="true" /> Sunrise</span>{formatDaylightTime(daylightQuery.data.sunrise)}</p>
                        <p className="flex items-center justify-between gap-2 font-semibold text-slate-900"><span className="inline-flex items-center gap-1"><Sunset className="h-4 w-4 text-orange-500" aria-hidden="true" /> Sunset</span>{formatDaylightTime(daylightQuery.data.sunset)}</p>
                        <p className="text-xs text-slate-600">{daylight.isDaylight ? `${daylight.progress}% of daylight elapsed` : 'Night-time'}</p>
                      </div>
                    </div>
                  );
                })()}
                {daylightQuery.error && !daylightQuery.isFetching && <p className="text-xs text-slate-600">Daylight times unavailable</p>}
              </div>

              {/* Wind Speed */}
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-600">Wind Speed</span>
                  <Wind className="w-5 h-5 text-slate-500" />
                </div>
                <p className="text-3xl font-bold text-slate-900">{selectedWeather.windSpeed}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-600">
                  <Navigation className="h-3.5 w-3.5 text-slate-500" style={{ transform: `rotate(${selectedWeather.windDirection}deg)` }} aria-hidden="true" />
                  {getWindDirectionLabel(selectedWeather.windDirection)} ({selectedWeather.windDirection}°) · km/h
                </p>
              </div>

              {/* Visibility */}
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-600">Visibility</span>
                  <Eye className="w-5 h-5 text-purple-500" />
                </div>
                <p className="text-3xl font-bold text-slate-900">{selectedWeather.visibility}</p>
                <p className="text-xs text-slate-600 mt-1">km</p>
              </div>

              {/* Pressure */}
              <div className="bg-white rounded-lg p-4 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-600">Pressure</span>
                  <Gauge className="w-5 h-5 text-orange-500" />
                </div>
                <p className="text-3xl font-bold text-slate-900">{selectedWeather.pressure}</p>
                <p className="text-xs text-slate-600 mt-1">mb</p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4" aria-label="Air quality measurements">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Air quality</p>
                    <p className="mt-1 text-xs text-slate-600">{selectedAttractionUsesIndiaAqi ? 'India AQI · PM2.5 · PM10' : 'US AQI · PM2.5 · PM10'}</p>
                  </div>
                  <ShieldCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                </div>
                {airQualityQuery.isFetching && <p className="mt-4 text-sm text-slate-600" role="status">Loading air quality…</p>}
                {!airQualityQuery.isFetching && airQualityQuery.data && (
                  <>
                    <div className="mt-4 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-3xl font-bold text-slate-900">{selectedAttractionUsesIndiaAqi ? (airQualityQuery.data.indiaAqi ?? '—') : (airQualityQuery.data.usAqi ?? '—')}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2"><p className="text-xs font-semibold text-emerald-800">{selectedAttractionUsesIndiaAqi ? airQualityQuery.data.indiaCategory : airQualityQuery.data.category}</p><AirQualityIndicatorBadge indicator={selectedAttractionUsesIndiaAqi ? getIndiaAqiIndicator(airQualityQuery.data.indiaAqi) : getAqiIndicator(airQualityQuery.data.usAqi)} label={selectedAttractionUsesIndiaAqi ? airQualityQuery.data.indiaCategory : airQualityQuery.data.category} /></div>
                      </div>
                      <div className="text-right text-xs text-slate-600">
                        <p>PM2.5 {airQualityQuery.data.pm25 === null ? '—' : `${airQualityQuery.data.pm25.toFixed(1)} µg/m³`}</p>
                        <p className="mt-1">PM10 {airQualityQuery.data.pm10 === null ? '—' : `${airQualityQuery.data.pm10.toFixed(1)} µg/m³`}</p>
                      </div>
                    </div>
                    <OutdoorActivityGuidancePanel aqi={selectedAttractionUsesIndiaAqi ? airQualityQuery.data.indiaAqi : airQualityQuery.data.usAqi} usesIndiaAqi={selectedAttractionUsesIndiaAqi} />
                    <AltitudeAwareGuidancePanel elevation={typeof selectedWeatherQuery.data?.elevation === 'number' ? selectedWeatherQuery.data.elevation : null} aqi={selectedAttractionUsesIndiaAqi ? airQualityQuery.data.indiaAqi : airQualityQuery.data.usAqi} usesIndiaAqi={selectedAttractionUsesIndiaAqi} />
                  </>
                )}
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-4" aria-label="Pollen types">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Pollen types</p>
                    <p className="mt-1 text-xs text-slate-600">Hourly grains/m³ where available</p>
                  </div>
                  <Leaf className="h-5 w-5 text-amber-700" aria-hidden="true" />
                </div>
                {airQualityQuery.data && (
                  <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-700 sm:grid-cols-5 lg:grid-cols-3">
                    {([
                      ['Alder', airQualityQuery.data.pollen.alder],
                      ['Birch', airQualityQuery.data.pollen.birch],
                      ['Grass', airQualityQuery.data.pollen.grass],
                      ['Mugwort', airQualityQuery.data.pollen.mugwort],
                      ['Ragweed', airQualityQuery.data.pollen.ragweed],
                    ] as const).map(([label, value]) => (
                      <p key={label} className="flex items-center justify-between gap-2"><span>{label}</span><span className="inline-flex items-center gap-2"><span className="font-semibold text-slate-900">{value === null ? '—' : value.toFixed(1)}</span><AirQualityIndicatorBadge indicator={getPollenIndicator(value)} /></span></p>
                    ))}
                  </div>
                )}
                {airQualityQuery.error && !airQualityQuery.isFetching && <p className="mt-4 text-xs leading-5 text-slate-600">Pollen measurements are temporarily unavailable for this location.</p>}
              </div>
            </div>
            <div className="mt-4 bg-white rounded-lg p-4 border border-emerald-200">
              <p className="text-xs text-slate-600">
                Last updated: {selectedWeather.lastUpdated}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Weather data is updated every 30 minutes. For real-time weather, check weather.gov or local meteorological services.
              </p>
            </div>
          </div>
        </Card>
      )}

      {selectedWeather && (
        <Card className="border-slate-200 bg-white p-6">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Ten-day outlook</h3>
              <p className="mt-1 text-sm text-slate-600">Upcoming weather trend for {selectedWeather.attractionName}</p>
            </div>
          </div>
          {tenDayForecastQuery.isFetching && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5" aria-label="Loading ten-day forecast" aria-busy="true">
              {Array.from({ length: 5 }, (_, index) => <div key={index} className="h-32 animate-pulse rounded-lg bg-slate-100" />)}
            </div>
          )}
          {tenDayForecastQuery.error && !tenDayForecastQuery.isFetching && (
            <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">The ten-day forecast is temporarily unavailable.</p>
          )}
          {tenDayForecastQuery.data && !tenDayForecastQuery.isFetching && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {tenDayForecastQuery.data.map((day) => (
                <div key={day.date} className={`rounded-lg border p-3 text-center ${getWeatherColor(day.condition)}`}>
                  <p className="text-xs font-semibold text-slate-700">{new Date(`${day.date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' })}</p>
                  <div className="my-3 flex justify-center">{getWeatherIcon(day.condition, true)}</div>
                  <p className="text-xs text-slate-600">{day.condition}</p>
                  <p className="mt-2 text-sm font-bold text-slate-900">{formatTemperature(day.high)}</p>
                  <p className="text-xs text-slate-600">Low {formatTemperature(day.low)}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Travel Tips Based on Weather */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Weather-Based Travel Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-md bg-blue-500 text-white">
                ✓
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-sm">Best Visiting Hours</h4>
              <p className="text-sm text-slate-600 mt-1">
                Visit attractions early morning (6-9 AM) or late afternoon (4-6 PM) for optimal weather and fewer crowds.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-md bg-emerald-500 text-white">
                ✓
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-sm">What to Carry</h4>
              <p className="text-sm text-slate-600 mt-1">
                Pack sunscreen, hat, and light jacket. Bring umbrella during monsoon season (July-September).
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-md bg-orange-500 text-white">
                ✓
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-sm">Altitude Considerations</h4>
              <p className="text-sm text-slate-600 mt-1">
                Higher altitudes have lower temperatures. Acclimatize for 1-2 hours before strenuous activities.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-md bg-red-500 text-white">
                ✓
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-sm">Road Safety</h4>
              <p className="text-sm text-slate-600 mt-1">
                Check weather forecasts before traveling. Avoid driving during heavy rain or fog.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
