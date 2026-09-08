import React from "react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MapView } from "./Map";

afterEach(() => {
  cleanup();
  document.head.querySelectorAll('script[src*="/maps/api/js"]').forEach(script => script.remove());
  vi.restoreAllMocks();
});

describe("MapView", () => {
  it("shows an accessible fallback when the maps script fails", async () => {
    render(<MapView initialCenter={{ lat: 31.1, lng: 77.1 }} />);
    const script = document.head.querySelector('script[src*="/maps/api/js"]');
    expect(script).toBeTruthy();

    script?.dispatchEvent(new Event("error"));

    await waitFor(() => {
      expect(screen.getByRole("status", { name: "Map unavailable" })).toBeTruthy();
    });
    expect(screen.getByText("Map temporarily unavailable")).toBeTruthy();
  });
});
