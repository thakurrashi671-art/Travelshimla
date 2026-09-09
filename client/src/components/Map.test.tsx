import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MapView } from "./Map";

afterEach(() => {
  cleanup();
  document.head.querySelectorAll('script[src*="/maps/api/js"]').forEach(script => script.remove());
  window.google = undefined as unknown as typeof google;
  vi.restoreAllMocks();
});

function getMapScripts() {
  return document.head.querySelectorAll('script[src*="/maps/api/js"]');
}

describe("MapView", () => {
  it("shows a fallback, retries after failure, and recovers without a page refresh", async () => {
    render(<MapView initialCenter={{ lat: 31.1, lng: 77.1 }} />);
    await waitFor(() => expect(getMapScripts()).toHaveLength(1));
    getMapScripts()[0].dispatchEvent(new Event("error"));

    await waitFor(() => {
      expect(screen.getByRole("status", { name: "Map unavailable" })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: "Retry map" }));
    await waitFor(() => expect(getMapScripts()).toHaveLength(2));
    getMapScripts()[1].dispatchEvent(new Event("error"));
    await waitFor(() => {
      expect(screen.getByRole("status", { name: "Map unavailable" })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: "Retry map" }));
    await waitFor(() => expect(getMapScripts()).toHaveLength(3));
    window.google = {
      maps: { Map: vi.fn(() => ({})) },
    } as unknown as typeof google;
    getMapScripts()[2].dispatchEvent(new Event("load"));

    await waitFor(() => {
      expect(screen.queryByRole("status", { name: "Map unavailable" })).toBeNull();
    });
  });
});
