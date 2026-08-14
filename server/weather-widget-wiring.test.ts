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
});
