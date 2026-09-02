import { afterEach, describe, expect, it, vi } from "vitest";
import { airQualityCategory, calculateIndiaAqi, getAirQualityByCoordinates, getCurrentWeatherByCoordinates, getDaylightTimesByCoordinates, getFiveDayForecastByCoordinates, getReverseGeocodedLocationName, getTenDayForecastByCoordinates, indiaAqiCategory, weatherCodeDetails } from "./weather-city-search";
import { makeRequest } from "./_core/map";

vi.mock("./_core/map", () => ({ makeRequest: vi.fn() }));

describe("city weather search helpers", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("maps weather codes to readable conditions and matching icons", () => {
    expect(weatherCodeDetails(0)).toEqual({ condition: "Clear", icon: "🌤️" });
    expect(weatherCodeDetails(63)).toEqual({ condition: "Rain", icon: "🌧️" });
    expect(weatherCodeDetails(75)).toEqual({ condition: "Snow", icon: "🌨️" });
  });

  it("returns a city and region from a coordinate reverse-geocoding result", async () => {
    vi.mocked(makeRequest).mockResolvedValueOnce({
      results: [{
        formatted_address: "Mall Road, Shimla, Himachal Pradesh, India",
        address_components: [
          { long_name: "Shimla", short_name: "Shimla", types: ["locality", "political"] },
          { long_name: "Himachal Pradesh", short_name: "HP", types: ["administrative_area_level_1", "political"] },
        ],
      }],
    } as never);

    await expect(getReverseGeocodedLocationName(31.1048, 77.1734)).resolves.toBe("Shimla, Himachal Pradesh");
    expect(makeRequest).toHaveBeenCalledWith("/maps/api/geocode/json", {
      latlng: "31.1048,77.1734",
      language: "en",
    });
  });

  it("requests and normalizes current weather for a city coordinate", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        elevation: 2205.7,
        current: {
          temperature_2m: 18.6,
          apparent_temperature: 17.2,
          relative_humidity_2m: 58.3,
          weather_code: 2,
          wind_speed_10m: 10.8,
          wind_direction_10m: 225.4,
          time: "2026-08-12T10:00",
        },
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getCurrentWeatherByCoordinates(31.1048, 77.1734)).resolves.toEqual({
      elevation: 2205.7,
      temperature: 19,
      feelsLike: 17,
      humidity: 58,
      windSpeed: 11,
      windDirection: 225,
      condition: "Partly Cloudy",
      icon: "⛅",
      lastUpdated: "2026-08-12T10:00",
    });
    expect(fetchMock.mock.calls[0][0].toString()).toContain("latitude=31.1048");
  });

  it("normalizes AQI, particulate matter, and pollen types from the air-quality service", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        hourly: {
          time: ["2026-08-13T10:00"],
          us_aqi: [42],
          pm2_5: [7.4],
          pm10: [12.8],
          alder_pollen: [1.1],
          birch_pollen: [2.2],
          grass_pollen: [3.3],
          mugwort_pollen: [null],
          ragweed_pollen: [0],
        },
      }),
    }));

    await expect(getAirQualityByCoordinates(31.1048, 77.1734)).resolves.toEqual({
      usAqi: 42,
      category: "Good",
      indiaAqi: 13,
      indiaCategory: "Good",
      pm25: 7.4,
      pm10: 12.8,
      pollen: { alder: 1.1, birch: 2.2, grass: 3.3, mugwort: null, ragweed: 0 },
      lastUpdated: "2026-08-13T10:00",
    });
    expect(airQualityCategory(155)).toBe("Unhealthy");
  });

  it("calculates model-based India AQI from CPCB PM2.5 and PM10 breakpoints", () => {
    expect(calculateIndiaAqi(45, 20)).toBe(75);
    expect(indiaAqiCategory(calculateIndiaAqi(45, 20))).toBe("Satisfactory");
    expect(calculateIndiaAqi(150, 80)).toBe(323);
    expect(indiaAqiCategory(calculateIndiaAqi(150, 80))).toBe("Very Poor");
    expect(calculateIndiaAqi(null, null)).toBeNull();
  });

  it("prefers current Open-Meteo values over the midnight hourly series for live India AQI", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        current: { time: "2026-08-13T15:15", us_aqi: 160, pm2_5: 45, pm10: 20 },
        hourly: { time: ["2026-08-13T00:00"], us_aqi: [12], pm2_5: [3], pm10: [5] },
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getAirQualityByCoordinates(28.6139, 77.2090)).resolves.toMatchObject({
      usAqi: 160,
      indiaAqi: 75,
      indiaCategory: "Satisfactory",
      pm25: 45,
      pm10: 20,
      lastUpdated: "2026-08-13T15:15",
    });
    expect(fetchMock.mock.calls[0][0].toString()).toContain("current=us_aqi%2Cpm2_5%2Cpm10");
  });

  it("returns unavailable fields when the air-quality provider cannot respond", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(getAirQualityByCoordinates(31.1048, 77.1734)).resolves.toMatchObject({
      usAqi: null,
      category: "Unavailable",
      indiaAqi: null,
      indiaCategory: "Unavailable",
      pm25: null,
      pm10: null,
    });
  });

  it("retries a transient weather-service failure before reporting an unavailable service", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false });
    vi.stubGlobal("fetch", fetchMock);
    await expect(getCurrentWeatherByCoordinates(31.1048, 77.1734)).rejects.toThrow(
      "Weather service is temporarily unavailable"
    );
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("shares one in-flight Open-Meteo request across current weather, forecast, and daylight data", async () => {
    let resolveResponse!: (response: unknown) => void;
    const fetchMock = vi.fn().mockReturnValue(new Promise((resolve) => { resolveResponse = resolve; }));
    vi.stubGlobal("fetch", fetchMock);

    const current = getCurrentWeatherByCoordinates(31.1048, 77.1734);
    const forecast = getFiveDayForecastByCoordinates(31.1048, 77.1734);
    const daylight = getDaylightTimesByCoordinates(31.1048, 77.1734);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    resolveResponse({
      ok: true,
      json: async () => ({
        current: { temperature_2m: 18, apparent_temperature: 17, relative_humidity_2m: 58, weather_code: 2, wind_speed_10m: 11, wind_direction_10m: 225, time: "2026-08-13T10:00" },
        daily: { time: ["2026-08-13", "2026-08-14", "2026-08-15", "2026-08-16", "2026-08-17"], weather_code: [0, 2, 3, 63, 71], temperature_2m_max: [24, 23, 21, 20, 18], temperature_2m_min: [13, 13, 12, 10, 9], sunrise: ["2026-08-13T05:44"], sunset: ["2026-08-13T18:56"] },
      }),
    });

    await expect(Promise.all([current, forecast, daylight])).resolves.toHaveLength(3);
  });

  it("normalizes a five-day forecast from Open-Meteo", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        daily: {
          time: ["2026-08-13", "2026-08-14", "2026-08-15", "2026-08-16", "2026-08-17"],
          weather_code: [0, 2, 3, 63, 71],
          temperature_2m_max: [24.4, 23.5, 21.2, 19.8, 17.6],
          temperature_2m_min: [13.2, 12.5, 11.7, 10.3, 8.9],
        },
      }),
    }));

    await expect(getFiveDayForecastByCoordinates(31.1048, 77.1734)).resolves.toEqual([
      { date: "2026-08-13", high: 24, low: 13, condition: "Clear", icon: "🌤️" },
      { date: "2026-08-14", high: 24, low: 13, condition: "Partly Cloudy", icon: "⛅" },
      { date: "2026-08-15", high: 21, low: 12, condition: "Cloudy", icon: "☁️" },
      { date: "2026-08-16", high: 20, low: 10, condition: "Rain", icon: "🌧️" },
      { date: "2026-08-17", high: 18, low: 9, condition: "Snow", icon: "🌨️" },
    ]);
  });

  it("normalizes up to a ten-day forecast from Open-Meteo", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ daily: {
        time: Array.from({ length: 10 }, (_, index) => `2026-08-${String(13 + index).padStart(2, '0')}`),
        weather_code: Array.from({ length: 10 }, () => 0),
        temperature_2m_max: Array.from({ length: 10 }, (_, index) => 24 + index),
        temperature_2m_min: Array.from({ length: 10 }, (_, index) => 13 + index),
      } }),
    }));

    const forecast = await getTenDayForecastByCoordinates(31.1048, 77.1734);
    expect(forecast).toHaveLength(10);
    expect(forecast[9]).toMatchObject({ date: "2026-08-22", high: 33, low: 22, condition: "Clear" });
  });

  it("returns local sunrise and sunset timestamps for a coordinate", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ daily: { sunrise: ["2026-08-13T05:44"], sunset: ["2026-08-13T18:56"] } }),
    }));

    await expect(getDaylightTimesByCoordinates(31.1048, 77.1734)).resolves.toEqual({
      sunrise: "2026-08-13T05:44",
      sunset: "2026-08-13T18:56",
    });
  });
});
