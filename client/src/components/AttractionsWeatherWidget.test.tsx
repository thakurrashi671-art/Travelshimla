import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const liveWeather = {
  temperature: 18,
  feelsLike: 16,
  humidity: 62,
  windSpeed: 14,
  windDirection: 225,
  visibility: 10,
  pressure: 1008,
  condition: "Cloudy",
  icon: "☁️",
  lastUpdated: "10:30 AM",
};

vi.mock("@/lib/trpc", () => ({
  trpc: {
    features: {
      weather: {
        searchCity: { useQuery: () => ({ data: undefined, isLoading: false, error: null }) },
        getByCoordinates: { useQuery: () => ({ data: liveWeather, isLoading: false, error: null }) },
        getFiveDayForecast: { useQuery: () => ({ data: [], isLoading: false, error: null }) },
        getDaylightTimes: {
          useQuery: () => ({
            data: { sunrise: "2026-08-14T05:45", sunset: "2026-08-14T19:05" },
            isLoading: false,
            error: null,
          }),
        },
      },
    },
  },
}));

import AttractionsWeatherWidget from "./AttractionsWeatherWidget";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("AttractionsWeatherWidget", () => {
  it("shows an accessible skeleton before attraction weather is available", () => {
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    expect(screen.getByLabelText("Loading current weather conditions")).toBeTruthy();
  });

  it("renders the selected attraction's live wind speed and compass direction", async () => {
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByText(/SW \(225°\)/)).toBeTruthy();
    expect(screen.getByText("14")).toBeTruthy();
  });
});
