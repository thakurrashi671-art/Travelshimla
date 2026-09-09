import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AttractionLocationMap } from "./AttractionLocationMap";

const mapViewSpy = vi.fn();

vi.mock("@/components/Map", () => ({
  MapView: (props: { key?: number; initialCenter: { lat: number; lng: number } }) => {
    mapViewSpy(props);
    return <div data-testid="map-view">Map preview</div>;
  },
}));

vi.mock("./OpenInGoogleMapsButton", () => ({
  OpenInGoogleMapsButton: () => <button type="button">Open in Google Maps</button>,
}));

describe("AttractionLocationMap", () => {
  it("always shows Retry map and remounts the map when clicked", () => {
    render(<AttractionLocationMap destination="Jakhoo Temple" latitude={31.1} longitude={77.1} />);
    const retryButton = screen.getByRole("button", { name: "Retry map" });
    expect(retryButton).toBeTruthy();
    expect(screen.getByTestId("map-view")).toBeTruthy();
    expect(mapViewSpy).toHaveBeenCalledTimes(1);

    fireEvent.click(retryButton);

    expect(mapViewSpy).toHaveBeenCalledTimes(2);
    expect(screen.getByTestId("map-view")).toBeTruthy();
  });
});
