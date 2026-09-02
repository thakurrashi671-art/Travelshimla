import { makeRequest, type GeocodingResult } from "./_core/map";

export type CityWeather = {
  city: string;
  latitude: number;
  longitude: number;
  elevation: number | null;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  condition: string;
  icon: string;
  lastUpdated: string;
};

export async function getReverseGeocodedLocationName(latitude: number, longitude: number) {
  try {
    const geocoding = await makeRequest<GeocodingResult>("/maps/api/geocode/json", {
      latlng: `${latitude},${longitude}`,
      language: "en",
    });
    const result = geocoding.results[0];
    if (!result) return "Your current location";

    const component = (type: string) =>
      result.address_components.find((address) => address.types.includes(type))?.long_name;
    const city = component("locality") || component("postal_town") || component("administrative_area_level_2");
    const region = component("administrative_area_level_1");
    const locality = [city, region].filter(Boolean).join(", ");

    return locality || result.formatted_address || "Your current location";
  } catch {
    return "Your current location";
  }
}

export type PollenLevels = {
  alder: number | null;
  birch: number | null;
  grass: number | null;
  mugwort: number | null;
  ragweed: number | null;
};

export type AirQualityData = {
  usAqi: number | null;
  category: string;
  indiaAqi: number | null;
  indiaCategory: string;
  pm25: number | null;
  pm10: number | null;
  pollen: PollenLevels;
  lastUpdated: string | null;
};

type OpenMeteoResponse = {
  elevation?: number;
  current?: {
    temperature_2m?: number;
    apparent_temperature?: number;
    relative_humidity_2m?: number;
    weather_code?: number;
    wind_speed_10m?: number;
    wind_direction_10m?: number;
    time?: string;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    sunrise?: string[];
    sunset?: string[];
  };
};

type OpenMeteoAirQualityResponse = {
  current?: {
    time?: string;
    us_aqi?: number | null;
    pm2_5?: number | null;
    pm10?: number | null;
    alder_pollen?: number | null;
    birch_pollen?: number | null;
    grass_pollen?: number | null;
    mugwort_pollen?: number | null;
    ragweed_pollen?: number | null;
  };
  hourly?: {
    time?: string[];
    us_aqi?: Array<number | null>;
    pm2_5?: Array<number | null>;
    pm10?: Array<number | null>;
    alder_pollen?: Array<number | null>;
    birch_pollen?: Array<number | null>;
    grass_pollen?: Array<number | null>;
    mugwort_pollen?: Array<number | null>;
    ragweed_pollen?: Array<number | null>;
  };
};

const inFlightWeatherRequests = new Map<string, Promise<OpenMeteoResponse>>();
const inFlightAirQualityRequests = new Map<string, Promise<OpenMeteoAirQualityResponse>>();

function createOpenMeteoAirQualityUrl(latitude: number, longitude: number) {
  const url = new URL("https://air-quality-api.open-meteo.com/v1/air-quality");
  url.searchParams.set("latitude", latitude.toString());
  url.searchParams.set("longitude", longitude.toString());
  url.searchParams.set(
    "hourly",
    "us_aqi,pm2_5,pm10,alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,ragweed_pollen"
  );
  url.searchParams.set(
    "current",
    "us_aqi,pm2_5,pm10,alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,ragweed_pollen"
  );
  url.searchParams.set("forecast_days", "1");
  url.searchParams.set("timezone", "auto");
  return url;
}

function createOpenMeteoUrl(latitude: number, longitude: number) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", latitude.toString());
  url.searchParams.set("longitude", longitude.toString());
  url.searchParams.set(
    "current",
    "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m"
  );
  url.searchParams.set("daily", "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset");
  url.searchParams.set("forecast_days", "10");
  url.searchParams.set("timezone", "auto");
  return url;
}

async function requestOpenMeteoWeather(url: URL): Promise<OpenMeteoResponse> {
  let lastError: unknown;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return (await response.json()) as OpenMeteoResponse;
      lastError = new Error(`Weather service responded with ${response.status || "an unavailable status"}`);
    } catch (error) {
      lastError = error;
    }

    if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 200));
  }

  throw new Error("Weather service is temporarily unavailable. Please try again shortly.", { cause: lastError });
}

async function getOpenMeteoAirQuality(latitude: number, longitude: number): Promise<OpenMeteoAirQualityResponse> {
  const key = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
  const existingRequest = inFlightAirQualityRequests.get(key);
  if (existingRequest) return existingRequest;

  const request = requestOpenMeteoWeather(createOpenMeteoAirQualityUrl(latitude, longitude)) as Promise<OpenMeteoAirQualityResponse>;
  inFlightAirQualityRequests.set(key, request);
  request.then(
    () => inFlightAirQualityRequests.delete(key),
    () => inFlightAirQualityRequests.delete(key)
  );
  return request;
}

async function getOpenMeteoWeather(latitude: number, longitude: number): Promise<OpenMeteoResponse> {
  const key = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
  const existingRequest = inFlightWeatherRequests.get(key);
  if (existingRequest) return existingRequest;

  const request = requestOpenMeteoWeather(createOpenMeteoUrl(latitude, longitude));
  inFlightWeatherRequests.set(key, request);
  request.then(
    () => inFlightWeatherRequests.delete(key),
    () => inFlightWeatherRequests.delete(key)
  );
  return request;
}

function firstAirQualityValue(values: Array<number | null> | undefined): number | null {
  const value = values?.find((entry) => typeof entry === "number");
  return typeof value === "number" ? value : null;
}

export function airQualityCategory(usAqi: number | null) {
  if (usAqi === null) return "Unavailable";
  if (usAqi <= 50) return "Good";
  if (usAqi <= 100) return "Moderate";
  if (usAqi <= 150) return "Unhealthy for sensitive groups";
  if (usAqi <= 200) return "Unhealthy";
  if (usAqi <= 300) return "Very unhealthy";
  return "Hazardous";
}

type IndiaAqiBreakpoint = { concentrationLow: number; concentrationHigh: number; indexLow: number; indexHigh: number };

const INDIA_PM25_BREAKPOINTS: IndiaAqiBreakpoint[] = [
  { concentrationLow: 0, concentrationHigh: 30, indexLow: 0, indexHigh: 50 },
  { concentrationLow: 31, concentrationHigh: 60, indexLow: 51, indexHigh: 100 },
  { concentrationLow: 61, concentrationHigh: 90, indexLow: 101, indexHigh: 200 },
  { concentrationLow: 91, concentrationHigh: 120, indexLow: 201, indexHigh: 300 },
  { concentrationLow: 121, concentrationHigh: 250, indexLow: 301, indexHigh: 400 },
];

const INDIA_PM10_BREAKPOINTS: IndiaAqiBreakpoint[] = [
  { concentrationLow: 0, concentrationHigh: 50, indexLow: 0, indexHigh: 50 },
  { concentrationLow: 51, concentrationHigh: 100, indexLow: 51, indexHigh: 100 },
  { concentrationLow: 101, concentrationHigh: 250, indexLow: 101, indexHigh: 200 },
  { concentrationLow: 251, concentrationHigh: 350, indexLow: 201, indexHigh: 300 },
  { concentrationLow: 351, concentrationHigh: 430, indexLow: 301, indexHigh: 400 },
];

function calculateIndiaPollutantSubIndex(value: number | null, breakpoints: IndiaAqiBreakpoint[], severeThreshold: number): number | null {
  if (value === null || !Number.isFinite(value) || value < 0) return null;
  if (value > severeThreshold) return 500;
  const breakpoint = breakpoints.find(({ concentrationHigh }) => value <= concentrationHigh);
  if (!breakpoint) return 500;
  const index = breakpoint.indexLow + ((value - breakpoint.concentrationLow) * (breakpoint.indexHigh - breakpoint.indexLow)) /
    (breakpoint.concentrationHigh - breakpoint.concentrationLow);
  return Math.max(0, Math.min(500, Math.round(index)));
}

/** Model-based IND-AQI estimate from CPCB PM2.5 and PM10 health breakpoints. */
export function calculateIndiaAqi(pm25: number | null, pm10: number | null): number | null {
  const indices = [
    calculateIndiaPollutantSubIndex(pm25, INDIA_PM25_BREAKPOINTS, 250),
    calculateIndiaPollutantSubIndex(pm10, INDIA_PM10_BREAKPOINTS, 430),
  ].filter((value): value is number => value !== null);
  return indices.length > 0 ? Math.max(...indices) : null;
}

export function indiaAqiCategory(indiaAqi: number | null) {
  if (indiaAqi === null) return "Unavailable";
  if (indiaAqi <= 50) return "Good";
  if (indiaAqi <= 100) return "Satisfactory";
  if (indiaAqi <= 200) return "Moderately Polluted";
  if (indiaAqi <= 300) return "Poor";
  if (indiaAqi <= 400) return "Very Poor";
  return "Severe";
}

export async function getAirQualityByCoordinates(latitude: number, longitude: number): Promise<AirQualityData> {
  try {
    const response = await getOpenMeteoAirQuality(latitude, longitude);
    const hourly = response.hourly;
    const current = response.current;
    const times = hourly?.time ?? [];
    const pm25 = current?.pm2_5 ?? firstAirQualityValue(hourly?.pm2_5);
    const pm10 = current?.pm10 ?? firstAirQualityValue(hourly?.pm10);
    const usAqi = current?.us_aqi ?? firstAirQualityValue(hourly?.us_aqi);
    const indiaAqi = calculateIndiaAqi(pm25, pm10);
    return {
      usAqi,
      category: airQualityCategory(usAqi),
      indiaAqi,
      indiaCategory: indiaAqiCategory(indiaAqi),
      pm25,
      pm10,
      pollen: {
        alder: current?.alder_pollen ?? firstAirQualityValue(hourly?.alder_pollen),
        birch: current?.birch_pollen ?? firstAirQualityValue(hourly?.birch_pollen),
        grass: current?.grass_pollen ?? firstAirQualityValue(hourly?.grass_pollen),
        mugwort: current?.mugwort_pollen ?? firstAirQualityValue(hourly?.mugwort_pollen),
        ragweed: current?.ragweed_pollen ?? firstAirQualityValue(hourly?.ragweed_pollen),
      },
      lastUpdated: current?.time ?? times[0] ?? null,
    };
  } catch {
    return {
      usAqi: null,
      category: "Unavailable",
      indiaAqi: null,
      indiaCategory: "Unavailable",
      pm25: null,
      pm10: null,
      pollen: { alder: null, birch: null, grass: null, mugwort: null, ragweed: null },
      lastUpdated: null,
    };
  }
}

export async function getAirQualityForAttractions(attractions: Array<{ id: string; latitude: number; longitude: number }>) {
  const results = await Promise.all(
    attractions.map(async (attraction) => ({
      id: attraction.id,
      ...(await getAirQualityByCoordinates(attraction.latitude, attraction.longitude)),
    }))
  );
  return results;
}

export type ForecastDay = {
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
};

export function weatherCodeDetails(code: number) {
  if (code === 0) return { condition: "Clear", icon: "🌤️" };
  if ([1, 2].includes(code)) return { condition: "Partly Cloudy", icon: "⛅" };
  if (code === 3) return { condition: "Cloudy", icon: "☁️" };
  if ([45, 48].includes(code)) return { condition: "Fog", icon: "🌫️" };
  if ([51, 53, 55, 56, 57].includes(code)) return { condition: "Drizzle", icon: "🌦️" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { condition: "Rain", icon: "🌧️" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { condition: "Snow", icon: "🌨️" };
  if ([95, 96, 99].includes(code)) return { condition: "Thunderstorm", icon: "⛈️" };
  return { condition: "Weather unavailable", icon: "🌡️" };
}

export async function getCurrentWeatherByCoordinates(latitude: number, longitude: number) {
  const payload = await getOpenMeteoWeather(latitude, longitude);
  const current = payload.current;
  if (
    !current ||
    typeof current.temperature_2m !== "number" ||
    typeof current.apparent_temperature !== "number" ||
    typeof current.relative_humidity_2m !== "number" ||
    typeof current.weather_code !== "number" ||
    typeof current.wind_speed_10m !== "number"
  ) {
    throw new Error("Weather data was unavailable for this location");
  }

  return {
    elevation: typeof payload.elevation === "number" && Number.isFinite(payload.elevation) ? payload.elevation : null,
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: Math.round(current.relative_humidity_2m),
    windSpeed: Math.round(current.wind_speed_10m),
    windDirection: Math.round(current.wind_direction_10m ?? 0),
    ...weatherCodeDetails(current.weather_code),
    lastUpdated: current.time || new Date().toISOString(),
  };
}

async function getForecastByCoordinates(latitude: number, longitude: number, days: number, label: string): Promise<ForecastDay[]> {
  const daily = (await getOpenMeteoWeather(latitude, longitude)).daily;
  const dates = daily?.time ?? [];
  const codes = daily?.weather_code ?? [];
  const highs = daily?.temperature_2m_max ?? [];
  const lows = daily?.temperature_2m_min ?? [];

  if (dates.length < days || codes.length < days || highs.length < days || lows.length < days) {
    throw new Error(`${label} forecast data was unavailable for this location`);
  }

  return dates.slice(0, days).map((date, index) => ({
    date,
    high: Math.round(highs[index]),
    low: Math.round(lows[index]),
    ...weatherCodeDetails(codes[index]),
  }));
}

export async function getTenDayForecastByCoordinates(latitude: number, longitude: number): Promise<ForecastDay[]> {
  return getForecastByCoordinates(latitude, longitude, 10, "Ten-day");
}

export async function getFiveDayForecastByCoordinates(latitude: number, longitude: number): Promise<ForecastDay[]> {
  return getForecastByCoordinates(latitude, longitude, 5, "Five-day");
}

export async function getDaylightTimesByCoordinates(latitude: number, longitude: number) {
  const daily = (await getOpenMeteoWeather(latitude, longitude)).daily;
  const sunrise = daily?.sunrise?.[0];
  const sunset = daily?.sunset?.[0];
  if (!sunrise || !sunset) throw new Error("Sunrise and sunset data was unavailable for this location");

  return { sunrise, sunset };
}

export async function getCityWeather(cityQuery: string): Promise<CityWeather> {
  const geocoding = await makeRequest<GeocodingResult>("/maps/api/geocode/json", {
    address: cityQuery,
    language: "en",
  });
  const location = geocoding.results[0];

  if (!location) {
    throw new Error("We could not find that city. Please try a different name.");
  }

  const { lat: latitude, lng: longitude } = location.geometry.location;
  const weather = await getCurrentWeatherByCoordinates(latitude, longitude);

  return {
    city: location.formatted_address,
    latitude,
    longitude,
    ...weather,
  };
}
