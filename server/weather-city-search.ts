import { makeRequest, type GeocodingResult } from "./_core/map";

export type CityWeather = {
  city: string;
  latitude: number;
  longitude: number;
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

type OpenMeteoResponse = {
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

const inFlightWeatherRequests = new Map<string, Promise<OpenMeteoResponse>>();

function createOpenMeteoUrl(latitude: number, longitude: number) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", latitude.toString());
  url.searchParams.set("longitude", longitude.toString());
  url.searchParams.set(
    "current",
    "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m"
  );
  url.searchParams.set("daily", "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset");
  url.searchParams.set("forecast_days", "5");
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
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: Math.round(current.relative_humidity_2m),
    windSpeed: Math.round(current.wind_speed_10m),
    windDirection: Math.round(current.wind_direction_10m ?? 0),
    ...weatherCodeDetails(current.weather_code),
    lastUpdated: current.time || new Date().toISOString(),
  };
}

export async function getFiveDayForecastByCoordinates(latitude: number, longitude: number): Promise<ForecastDay[]> {
  const daily = (await getOpenMeteoWeather(latitude, longitude)).daily;
  const dates = daily?.time ?? [];
  const codes = daily?.weather_code ?? [];
  const highs = daily?.temperature_2m_max ?? [];
  const lows = daily?.temperature_2m_min ?? [];

  if (dates.length < 5 || codes.length < 5 || highs.length < 5 || lows.length < 5) {
    throw new Error("Five-day forecast data was unavailable for this location");
  }

  return dates.slice(0, 5).map((date, index) => ({
    date,
    high: Math.round(highs[index]),
    low: Math.round(lows[index]),
    ...weatherCodeDetails(codes[index]),
  }));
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
