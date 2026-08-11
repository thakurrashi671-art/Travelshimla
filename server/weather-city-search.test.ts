import { afterEach, describe, expect, it, vi } from "vitest";
import { getCurrentWeatherByCoordinates, weatherCodeDetails } from "./weather-city-search";

describe("city weather search helpers", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("maps weather codes to readable conditions and matching icons", () => {
    expect(weatherCodeDetails(0)).toEqual({ condition: "Clear", icon: "🌤️" });
    expect(weatherCodeDetails(63)).toEqual({ condition: "Rain", icon: "🌧️" });
    expect(weatherCodeDetails(75)).toEqual({ condition: "Snow", icon: "🌨️" });
  });

  it("requests and normalizes current weather for a city coordinate", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 18.6,
          apparent_temperature: 17.2,
          relative_humidity_2m: 58.3,
          weather_code: 2,
          wind_speed_10m: 10.8,
          time: "2026-08-12T10:00",
        },
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getCurrentWeatherByCoordinates(31.1048, 77.1734)).resolves.toEqual({
      temperature: 19,
      feelsLike: 17,
      humidity: 58,
      windSpeed: 11,
      condition: "Partly Cloudy",
      icon: "⛅",
      lastUpdated: "2026-08-12T10:00",
    });
    expect(fetchMock.mock.calls[0][0].toString()).toContain("latitude=31.1048");
  });

  it("reports an unavailable weather service", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await expect(getCurrentWeatherByCoordinates(31.1048, 77.1734)).rejects.toThrow(
      "Weather service is temporarily unavailable"
    );
  });
});
