import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const conditionQueryState = vi.hoisted(() => ({
  data: {
    status: "no_current_notice",
    checkedAt: "2026-09-08T06:00:00.000Z",
    notices: [],
    sources: [{ label: "Shimla District Administration", url: "https://hpshimla.nic.in/", reachable: true }],
  },
  isLoading: false,
  isError: false,
}));

vi.mock("@/lib/trpc", () => ({
  trpc: {
    trailConditions: {
      get: { useQuery: () => conditionQueryState },
    },
  },
}));
import { TrailStats } from "./TrailStats";

describe("TrailStats", () => {
  it("renders sourced route metrics and difficulty for a verified trail", () => {
    render(
      <TrailStats
        trailName="Hatu Peak Top out-and-back"
        distance="7.2 km"
        elevationGain="390 m"
        estimatedTime="2.5–3 hr"
        routeType="Out and back"
        difficulty="Moderate"
        notes="Steep sections"
        sourceLabel="AllTrails"
        sourceUrl="https://www.alltrails.com/trail/india/himachal-pradesh/hatu-peak-top"
        trailId="hatu-peak"
      />,
    );

    expect(screen.getByRole("heading", { name: "Hatu Peak Top out-and-back" })).toBeTruthy();
    expect(screen.getByText("7.2 km")).toBeTruthy();
    expect(screen.getByText("390 m")).toBeTruthy();
    expect(screen.getByText("2.5–3 hr")).toBeTruthy();
    expect(screen.getByText("Moderate")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Route source: AllTrails" }).getAttribute("href")).toBe("https://www.alltrails.com/trail/india/himachal-pradesh/hatu-peak-top");
  });

  it("makes unpublished elevation gain explicit instead of inventing a value", () => {
    render(
      <TrailStats
        trailName="Ridge to Jakhoo Temple uphill walk"
        distance="2 km"
        elevationGain="Not published"
        estimatedTime="30–45 min"
        routeType="Uphill walk"
        difficulty="Moderate uphill walk"
        notes="2,438 m hill"
        sourceLabel="District Administration Shimla"
        sourceUrl="https://hpshimla.nic.in/tourist-place/jakhoo-temple/"
        trailId="jakhoo"
      />,
    );

    expect(screen.getByText("Not published")).toBeTruthy();
    expect(screen.getByText("Moderate uphill walk")).toBeTruthy();
    expect(screen.getAllByText(/Verify current conditions before departure/i).length).toBeGreaterThan(0);
  });
});
