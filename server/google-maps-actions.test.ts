import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const requestedPages = [
  ["LahaulSpitiDetails.tsx", "Lahaul and Spiti", "32.7597", "77.5770"],
  ["KinnaurDetails.tsx", "Kinnaur", "kinnaur.coordinates.lat", "kinnaur.coordinates.lng"],
  ["ThanadharDetails.tsx", "Thanadhar", "thanadhar.coordinates.lat", "thanadhar.coordinates.lng"],
  ["NarkandaDetails.tsx", "Narkanda", "31.5225", "77.6245"],
  ["KufriDetails.tsx", "Kufri", "31.097858", "77.267815"],
  ["TheRidgeDetails.tsx", "The Ridge, Shimla", "31.7975", "77.18"],
  ["JakhooTempleDetails.tsx", "Jakhoo Temple", "31.8061", "77.1675"],
  ["ChristChurchDetails.tsx", "Christ Church, Shimla", "31.7975", "77.18"],
] as const;

describe("attraction Google Maps actions", () => {
  it("builds a secure Maps search URL from supplied coordinates", () => {
    const component = readFileSync(resolve(root, "client/src/components/OpenInGoogleMapsButton.tsx"), "utf8");
    expect(component).toContain("https://www.google.com/maps/search/?api=1&query=${query}");
    expect(component).toContain('target="_blank"');
    expect(component).toContain('rel="noopener noreferrer"');
  });

  it.each(requestedPages)("adds the Google Maps action to %s", (file, destination, latitude, longitude) => {
    const page = readFileSync(resolve(root, "client/src/pages", file), "utf8");
    expect(page).toContain('OpenInGoogleMapsButton');
    expect(page).toContain(`destination="${destination}"`);
    expect(page).toContain(`latitude={${latitude}}`);
    expect(page).toContain(`longitude={${longitude}}`);
  });

  it("uses the official Kufri direction coordinates consistently in homepage attraction data and the detail action", () => {
    const home = readFileSync(resolve(root, "client/src/pages/Home.tsx"), "utf8");
    const kufri = readFileSync(resolve(root, "client/src/pages/KufriDetails.tsx"), "utf8");

    expect(home).toContain("lat: 31.097858");
    expect(home).toContain("lng: 77.267815");
    expect(kufri).toContain("latitude={31.097858}");
    expect(kufri).toContain("longitude={77.267815}");
  });
});
