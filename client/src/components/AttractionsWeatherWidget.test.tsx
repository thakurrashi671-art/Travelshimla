import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const weatherQueryState = vi.hoisted(() => ({
  error: null as { message: string } | null,
  isFetching: false,
}));

const cityWeatherState = vi.hoisted(() => ({
  data: undefined as typeof liveWeather | undefined,
  isFetching: false,
  error: null as { message: string } | null,
}));

const airQualityState = vi.hoisted(() => ({
  data: {
    usAqi: 42,
    category: 'Good',
    indiaAqi: 65,
    indiaCategory: 'Satisfactory',
    pm25: 7.4,
    pm10: 12.8,
    pollen: { alder: 1.1, birch: 2.2, grass: 3.3, mugwort: null, ragweed: 0 },
  },
  isFetching: false,
  error: null as { message: string } | null,
}));

const liveWeather = {
  city: "Shimla, Himachal Pradesh",
  latitude: 31.1048,
  longitude: 77.1734,
  elevation: 2205.7,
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
        searchCity: {
          useQuery: () => ({
            data: cityWeatherState.data,
            isLoading: cityWeatherState.isFetching,
            isFetching: cityWeatherState.isFetching,
            error: cityWeatherState.error,
          }),
        },
        getByCoordinates: {
          useQuery: () => ({
            data: weatherQueryState.error ? undefined : liveWeather,
            isLoading: weatherQueryState.isFetching,
            isFetching: weatherQueryState.isFetching,
            error: weatherQueryState.error,
          }),
        },
        getAirQuality: { useQuery: () => airQualityState },
        getFiveDayForecast: { useQuery: () => ({ data: [], isLoading: false, isFetching: false, error: null }) },
        getTenDayForecast: { useQuery: () => ({ data: [], isLoading: false, isFetching: false, error: null }) },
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

import AttractionsWeatherWidget, { getAltitudeGuidance, getOutdoorActivityGuidance } from "./AttractionsWeatherWidget";

const originalGeolocation = Object.getOwnPropertyDescriptor(navigator, "geolocation");

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  window.localStorage.clear();
  weatherQueryState.error = null;
  weatherQueryState.isFetching = false;
  cityWeatherState.data = undefined;
  cityWeatherState.isFetching = false;
  cityWeatherState.error = null;
  if (originalGeolocation) {
    Object.defineProperty(navigator, "geolocation", originalGeolocation);
  } else {
    delete (navigator as { geolocation?: Geolocation }).geolocation;
  }
});

describe("AttractionsWeatherWidget", () => {
  it("provides altitude-aware guidance across destination elevation bands", () => {
    expect(getAltitudeGuidance(null).level).toBe("unavailable");
    expect(getAltitudeGuidance(1200).title).toBe("Standard hiking preparation");
    expect(getAltitudeGuidance(2000).title).toBe("Elevated destination");
    expect(getAltitudeGuidance(2700).title).toBe("High-altitude planning recommended");
    expect(getAltitudeGuidance(3200).title).toBe("Very high-altitude caution");
    expect(getAltitudeGuidance(3200).message).toMatch(/gradual acclimatization/i);
  });

  it("provides activity guidance that respects India and worldwide AQI breakpoints", () => {
    expect(getOutdoorActivityGuidance(null, true).title).toBe("Check again before outdoor plans");
    expect(getOutdoorActivityGuidance(45, true).title).toBe("Great for outdoor plans");
    expect(getOutdoorActivityGuidance(150, true).title).toBe("Sensitive visitors should take care");
    expect(getOutdoorActivityGuidance(201, true).title).toBe("Reduce prolonged outdoor effort");
    expect(getOutdoorActivityGuidance(401, true).title).toBe("Stay indoors where possible");
    expect(getOutdoorActivityGuidance(150, false).title).toBe("Sensitive visitors should take care");
    expect(getOutdoorActivityGuidance(151, false).title).toBe("Reduce prolonged outdoor effort");
    expect(getOutdoorActivityGuidance(301, false).title).toBe("Stay indoors where possible");
  });

  it("shows an accessible skeleton before attraction weather is available", () => {
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    expect(screen.getByLabelText("Loading current weather conditions")).toBeTruthy();
  });

  it("renders AQI measurements and named pollen types for the selected attraction", () => {
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByLabelText("Air quality measurements")).toBeTruthy();
    expect(screen.getByLabelText("Altitude-aware hiking guidance")).toBeTruthy();
    expect(screen.getByText("65")).toBeTruthy();
    expect(screen.getAllByText("Satisfactory").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/India AQI/).length).toBeGreaterThan(0);
    expect(screen.getByLabelText("Pollen types")).toBeTruthy();
    expect(screen.getByText("Birch")).toBeTruthy();
  });

  it("switches between India AQI and worldwide AQI without refetching weather data", () => {
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });

    expect(screen.getByRole("button", { name: "India AQI" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("65")).toBeTruthy();
    expect(screen.getByText("Good for most outdoor plans")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Worldwide AQI" }));

    expect(screen.getByRole("button", { name: "Worldwide AQI" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("42")).toBeTruthy();
    expect(screen.getByText("Great for outdoor plans")).toBeTruthy();
    expect(screen.getAllByText(/Worldwide AQI/).length).toBeGreaterThan(0);
    expect(window.localStorage.getItem("travel-shimla-aqi-standard")).toBe("worldwide");
  });

  it("opens an accessible explanation of the India and worldwide AQI scales", () => {
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });

    fireEvent.click(screen.getByRole("button", { name: "Learn about AQI scales" }));

    expect(screen.getByText("How AQI scales differ")).toBeTruthy();
    expect(screen.getByLabelText("India AQI scale")).toBeTruthy();
    expect(screen.getByLabelText("Worldwide AQI scale")).toBeTruthy();
    expect(screen.getByText(/same live particulate measurements/i)).toBeTruthy();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByText("How AQI scales differ")).toBeNull();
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

  it("renders the selected-attraction forecast panel after mobile weather content loads", () => {
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByText("Ten-day outlook")).toBeTruthy();
  });

  it("announces when selected-attraction live weather falls back to the latest card conditions", () => {
    weatherQueryState.error = { message: "Weather provider unavailable" };
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByRole("alert").textContent).toMatch(/Live weather details are temporarily unavailable/i);
  });

  it("shows an explicit loading state while selected-attraction live weather refreshes", () => {
    weatherQueryState.isFetching = true;
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByRole("status").textContent).toMatch(/Refreshing live weather details for The Ridge/i);
  });

  it("requests a fresh, high-accuracy current location before loading local weather", () => {
    const getCurrentPosition = vi.fn((success: PositionCallback) => {
      success({
        coords: { latitude: 31.1048, longitude: 77.1734, accuracy: 18 },
      } as GeolocationPosition);
    });
    Object.defineProperty(navigator, "geolocation", {
      configurable: true,
      value: { getCurrentPosition },
    });

    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => {
      vi.advanceTimersByTime(500);
    });

    fireEvent.click(screen.getByRole("button", { name: /Use My Location/i }));

    expect(getCurrentPosition).toHaveBeenCalledWith(
      expect.any(Function),
      expect.any(Function),
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 0 }
    );
    expect(screen.getByText(/Live location updated/i)).toBeTruthy();
    expect(screen.getByText(/accurate to about 18 m/i)).toBeTruthy();
    expect(screen.getByText(/Your current location · Shimla, Himachal Pradesh/i)).toBeTruthy();
    expect(screen.getByText(/Live Open-Meteo measurements for Shimla, Himachal Pradesh/i)).toBeTruthy();
  });

  it("switches and persists the live elevation unit between metric and imperial", () => {
    const getCurrentPosition = vi.fn((success: PositionCallback) => {
      success({ coords: { latitude: 31.1048, longitude: 77.1734, accuracy: 18 } } as GeolocationPosition);
    });
    Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition } });

    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.click(screen.getByRole("button", { name: /Use My Location/i }));

    expect(screen.getByText(/Elevation: 2,206 m/i)).toBeTruthy();
    const toggle = screen.getByRole("switch", { name: "Use imperial feet for elevation" });
    fireEvent.click(toggle);

    expect(screen.getByText(/Elevation: 7,237 ft/i)).toBeTruthy();
    expect(window.localStorage.getItem("travel-shimla-elevation-unit")).toBe("imperial");
  });

  it("falls back to network location when high-accuracy GPS times out", () => {
    const getCurrentPosition = vi.fn()
      .mockImplementationOnce((_success: PositionCallback, error: PositionErrorCallback) => {
        error({ code: 3, message: "timeout" } as GeolocationPositionError);
      })
      .mockImplementationOnce((success: PositionCallback) => {
        success({ coords: { latitude: 28.6139, longitude: 77.2090, accuracy: 120 } } as GeolocationPosition);
      });
    Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition } });

    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.click(screen.getByRole("button", { name: /Use My Location/i }));

    expect(getCurrentPosition).toHaveBeenCalledTimes(2);
    expect(getCurrentPosition.mock.calls[1][2]).toEqual({ enableHighAccuracy: false, timeout: 10_000, maximumAge: 60_000 });
    expect(screen.getByText(/accurate to about 120 m/i)).toBeTruthy();
  });

  it("refreshes live location without clearing the current weather result", () => {
    const getCurrentPosition = vi.fn()
      .mockImplementationOnce((success: PositionCallback) => {
        success({ coords: { latitude: 31.1048, longitude: 77.1734, accuracy: 18 } } as GeolocationPosition);
      })
      .mockImplementationOnce((success: PositionCallback) => {
        success({ coords: { latitude: 31.1050, longitude: 77.1736, accuracy: 9 } } as GeolocationPosition);
      });
    Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition } });

    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.click(screen.getByRole("button", { name: /Use My Location/i }));

    expect(screen.getByText(/Your current location · Shimla, Himachal Pradesh/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Refresh live location/i }));

    expect(getCurrentPosition).toHaveBeenCalledTimes(2);
    expect(screen.getByText(/Your current location · Shimla, Himachal Pradesh/i)).toBeTruthy();
    expect(screen.getByText(/accurate to about 9 m/i)).toBeTruthy();
  });

  it("optionally refreshes active local weather every hour while the widget remains open", () => {
    const getCurrentPosition = vi.fn()
      .mockImplementationOnce((success: PositionCallback) => {
        success({ coords: { latitude: 31.1048, longitude: 77.1734, accuracy: 18 } } as GeolocationPosition);
      })
      .mockImplementationOnce((success: PositionCallback) => {
        success({ coords: { latitude: 31.1051, longitude: 77.1738, accuracy: 7 } } as GeolocationPosition);
      });
    Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition } });

    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.click(screen.getByRole("button", { name: /Use My Location/i }));

    const hourlyToggle = screen.getByRole("switch", { name: /Refresh local weather every hour/i });
    expect(hourlyToggle.getAttribute("data-state")).toBe("unchecked");
    fireEvent.click(hourlyToggle);
    expect(hourlyToggle.getAttribute("data-state")).toBe("checked");

    act(() => { vi.advanceTimersByTime(60 * 60 * 1000); });

    expect(getCurrentPosition).toHaveBeenCalledTimes(2);
    expect(screen.getByText(/accurate to about 7 m/i)).toBeTruthy();
    expect(screen.getByText("On")).toBeTruthy();
  });

  it("cancels the pending hourly refresh when the visitor turns the toggle off", () => {
    const getCurrentPosition = vi.fn((success: PositionCallback) => {
      success({ coords: { latitude: 31.1048, longitude: 77.1734, accuracy: 18 } } as GeolocationPosition);
    });
    Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition } });

    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.click(screen.getByRole("button", { name: /Use My Location/i }));

    const hourlyToggle = screen.getByRole("switch", { name: /Refresh local weather every hour/i });
    fireEvent.click(hourlyToggle);
    fireEvent.click(hourlyToggle);
    act(() => { vi.advanceTimersByTime(60 * 60 * 1000); });

    expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Off")).toBeTruthy();
  });

  it("rejects invalid coordinates returned by the browser", () => {
    const getCurrentPosition = vi.fn((success: PositionCallback) => {
      success({ coords: { latitude: 999, longitude: 77.1734, accuracy: 18 } } as GeolocationPosition);
    });
    Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition } });

    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.click(screen.getByRole("button", { name: /Use My Location/i }));

    expect(screen.getByRole("alert").textContent).toMatch(/invalid location/i);
  });

  it("shows browser-specific help and city-search fallback when location permission is denied", () => {
    const getCurrentPosition = vi.fn((_success: PositionCallback, error: PositionErrorCallback) => {
      error({ code: 1, message: "permission denied" } as GeolocationPositionError);
    });
    Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition } });

    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.click(screen.getByRole("button", { name: /Use My Location/i }));

    expect(screen.getByLabelText("Location permission help")).toBeTruthy();
    expect(screen.getByText(/Chrome or Edge/i)).toBeTruthy();
    expect(screen.getByText(/^Safari:/i)).toBeTruthy();
    expect(screen.getByText(/^Firefox:/i)).toBeTruthy();

    const citySearch = screen.getByLabelText("Search weather by city");
    fireEvent.click(screen.getByRole("button", { name: /Search for a city instead/i }));
    expect(document.activeElement).toBe(citySearch);
  });

  it("applies the selected elevation unit to searched and saved weather locations", () => {
    cityWeatherState.data = { ...liveWeather, city: "Manali, Himachal Pradesh" };
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });

    fireEvent.change(screen.getByLabelText("Search weather by city"), { target: { value: "Manali" } });
    fireEvent.submit(screen.getByRole("button", { name: "Search" }).closest("form")!);
    expect(screen.getByLabelText("Searched location coordinates and elevation")).toBeTruthy();
    expect(screen.getByText(/Elevation: 2,206 m \(Metric\)/i)).toBeTruthy();

    fireEvent.click(screen.getByRole("switch", { name: "Use imperial feet for elevation" }));
    expect(screen.getByText(/Elevation: 7,237 ft \(Imperial\)/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Save location" }));
    fireEvent.click(screen.getByRole("button", { name: "Manali, Himachal Pradesh" }));
    expect(screen.getByText(/Elevation: 7,237 ft \(Imperial\)/i)).toBeTruthy();
  });

  it("makes a searched city the active weather display", () => {
    cityWeatherState.data = { ...liveWeather, city: "Manali, Himachal Pradesh" };
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => {
      vi.advanceTimersByTime(500);
    });

    fireEvent.change(screen.getByLabelText("Search weather by city"), { target: { value: "Manali" } });
    fireEvent.submit(screen.getByRole("button", { name: "Search" }).closest("form")!);

    expect(screen.getByText("Weather for Manali, Himachal Pradesh")).toBeTruthy();
    expect(screen.getByText(/Live Open-Meteo measurements for Manali, Himachal Pradesh/i)).toBeTruthy();
    expect(screen.getAllByText("Air quality and pollen").length).toBeGreaterThan(0);
  });

  it("saves, selects, and removes a favorite searched weather location", () => {
    cityWeatherState.data = { ...liveWeather, city: "Manali, Himachal Pradesh" };
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => {
      vi.advanceTimersByTime(500);
    });

    fireEvent.change(screen.getByLabelText("Search weather by city"), { target: { value: "Manali" } });
    fireEvent.submit(screen.getByRole("button", { name: "Search" }).closest("form")!);
    fireEvent.click(screen.getByRole("button", { name: "Save location" }));

    expect(screen.getByLabelText("Saved weather locations")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Manali, Himachal Pradesh" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Remove Manali, Himachal Pradesh from saved locations" }));
    expect(screen.queryByLabelText("Saved weather locations")).toBeNull();
  });

  it("saves the reverse-geocoded live device location for later weather checks", () => {
    const getCurrentPosition = vi.fn((success: PositionCallback) => {
      success({ coords: { latitude: 31.1048, longitude: 77.1734, accuracy: 22 } } as GeolocationPosition);
    });
    Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition } });
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => { vi.advanceTimersByTime(500); });

    fireEvent.click(screen.getByRole("button", { name: "Use My Location" }));
    fireEvent.click(screen.getByRole("button", { name: "Save location" }));

    expect(screen.getByLabelText("Saved weather locations")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Shimla, Himachal Pradesh" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Saved" })).toBeTruthy();
  });

  it("clears all saved weather locations at once", () => {
    window.localStorage.setItem("travel-shimla-saved-weather-locations", JSON.stringify([
      { id: "manali", city: "Manali, Himachal Pradesh", query: "Manali" },
      { id: "delhi", city: "Delhi, India", query: "Delhi" },
    ]));
    vi.useFakeTimers();
    render(<AttractionsWeatherWidget attractions={[{ id: "ridge", name: "The Ridge", coordinates: { lat: 31.1048, lng: 77.1734 } }]} />);
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByLabelText("Saved weather locations")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear All" }));

    expect(screen.queryByLabelText("Saved weather locations")).toBeNull();
    expect(window.localStorage.getItem("travel-shimla-saved-weather-locations")).toBe("[]");
  });
});
