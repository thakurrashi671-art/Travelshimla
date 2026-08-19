import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const page = (file: string) => readFileSync(resolve(root, "client/src/pages", file), "utf8");

const embeddedMapPages = [
  ["NarkandaDetails.tsx", "Narkanda", "31.5225", "77.6245"],
  ["KufriDetails.tsx", "Kufri", "31.097858", "77.267815"],
  ["TheRidgeDetails.tsx", "The Ridge, Shimla", "31.7975", "77.18"],
  ["JakhooTempleDetails.tsx", "Jakhoo Temple", "31.8061", "77.1675"],
  ["ChristChurchDetails.tsx", "Christ Church, Shimla", "31.7975", "77.18"],
] as const;

describe("embedded attraction location maps", () => {
  it("uses a reusable map section with an interactive map, marker, and external directions action", () => {
    const component = readFileSync(resolve(root, "client/src/components/AttractionLocationMap.tsx"), "utf8");
    expect(component).toContain("<MapView");
    expect(component).toContain("new window.google.maps.Marker");
    expect(component).toContain("<OpenInGoogleMapsButton");
    expect(component).toContain("h-72 overflow-hidden");
    expect(component).toContain("sm:h-80 lg:h-96");
  });

  it.each(embeddedMapPages)("embeds a location map for %s", (file, destination, latitude, longitude) => {
    const source = page(file);
    expect(source).toContain("AttractionLocationMap");
    expect(source).toContain(`destination="${destination}"`);
    expect(source).toContain(`latitude={${latitude}}`);
    expect(source).toContain(`longitude={${longitude}}`);
  });

  it("retains existing interactive maps for Kinnaur and Thanadhar", () => {
    const kinnaur = page("KinnaurDetails.tsx");
    const thanadhar = page("ThanadharDetails.tsx");

    expect(kinnaur).toContain("<MapView");
    expect(kinnaur).toContain("Location Map");
    expect(thanadhar).toContain("<MapView");
    expect(thanadhar).toContain("Find Thanadhar");
  });
});
