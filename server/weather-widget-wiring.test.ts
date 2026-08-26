import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("AttractionsWeatherWidget live wind wiring", () => {
  it("uses the live coordinate weather query for selected-attraction wind values", () => {
    const source = readFileSync(
      resolve(process.cwd(), "client/src/components/AttractionsWeatherWidget.tsx"),
      "utf8"
    );

    expect(source).toContain("const selectedWeatherQuery = trpc.features.weather.getByCoordinates.useQuery");
    expect(source).toContain("windSpeed: selectedWeatherQuery.data.windSpeed");
    expect(source).toContain("windDirection: selectedWeatherQuery.data.windDirection");
    expect(source).toContain("getWindDirectionLabel(selectedWeather.windDirection)");
  });

  it("exposes live AQI and pollen data for the selected attraction", () => {
    const widgetSource = readFileSync(
      resolve(process.cwd(), "client/src/components/AttractionsWeatherWidget.tsx"),
      "utf8"
    );
    const homepageSource = readFileSync(
      resolve(process.cwd(), "client/src/pages/Home.tsx"),
      "utf8"
    );

    expect(widgetSource).toContain("trpc.features.weather.getAirQuality.useQuery");
    expect(widgetSource).toContain("Air quality measurements");
    expect(widgetSource).toContain("Pollen types");
    expect(homepageSource).toContain("getAirQualityForAttractions.useQuery");
    expect(homepageSource).toContain("Good AQI + Low Pollen");
    expect(homepageSource).toContain("measurement.usAqi <= 50");
    expect(widgetSource).toContain("getAqiIndicator");
    expect(widgetSource).toContain("getPollenIndicator");
    expect(widgetSource).toContain("moderate: { label: 'Moderate'");
    expect(widgetSource).toContain("poor: { label: 'High'");
    expect(widgetSource).toContain("unavailable: { label: 'Unavailable'");
    expect(homepageSource).toContain("attractions.filter(attr => !new Set(['Christ Church', 'Jakhoo Temple', 'The Ridge', 'Kufri', 'Narkanda', 'Thanadhar', 'Kinnaur', 'Lahaul and Spiti']).has(attr.name))");
  });
});
