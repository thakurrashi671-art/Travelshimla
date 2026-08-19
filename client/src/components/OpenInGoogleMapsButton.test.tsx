import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OpenInGoogleMapsButton } from "./OpenInGoogleMapsButton";

describe("OpenInGoogleMapsButton", () => {
  it("opens a precise, secure Google Maps destination link in a new tab", () => {
    render(<OpenInGoogleMapsButton destination="Thanadhar" latitude={31.32239} longitude={77.490671} />);

    const link = screen.getByRole("link", { name: "Open Thanadhar in Google Maps" });
    expect(link.getAttribute("href")).toBe("https://www.google.com/maps/search/?api=1&query=31.32239%2C77.490671");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });
});
