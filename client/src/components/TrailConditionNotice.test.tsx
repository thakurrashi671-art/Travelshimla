import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const queryState = vi.hoisted(() => ({
  data: null as any,
  isLoading: false,
  isError: false,
}));

vi.mock("@/lib/trpc", () => ({
  trpc: {
    trailConditions: {
      get: { useQuery: () => queryState },
    },
  },
}));

import { TrailConditionNotice } from "./TrailConditionNotice";

afterEach(() => {
  cleanup();
  queryState.data = null;
  queryState.isLoading = false;
  queryState.isError = false;
});

describe("TrailConditionNotice", () => {
  it("renders a matched official closure notice with source attribution", () => {
    queryState.data = {
      status: "notice",
      checkedAt: "2026-09-08T06:00:00.000Z",
      notices: [{ title: "Kufri road closed after snowfall", url: "https://hpshimla.nic.in/notice/kufri", sourceLabel: "Shimla District Administration", severity: "closure" }],
      sources: [{ label: "Shimla District Administration", url: "https://hpshimla.nic.in/", reachable: true }],
    };

    render(<TrailConditionNotice trailId="charabra-kufri" />);

    expect(screen.getByRole("alert", { name: "Current trail condition notices" })).toBeTruthy();
    expect(screen.getByText("Kufri road closed after snowfall")).toBeTruthy();
    expect(screen.getByText(/Read the original notice/i)).toBeTruthy();
  });

  it("uses cautious wording when no matching official notice is found", () => {
    queryState.data = { status: "no_current_notice", checkedAt: "2026-09-08T06:00:00.000Z", notices: [], sources: [] };

    render(<TrailConditionNotice trailId="jakhoo" />);

    expect(screen.getByLabelText("Current trail condition check")).toBeTruthy();
    expect(screen.getByText("No matching closure notice found")).toBeTruthy();
    expect(screen.getByText(/not confirmation that the trail is open/i)).toBeTruthy();
  });

  it("does not infer an open or closed status when official sources fail", () => {
    queryState.isError = true;

    render(<TrailConditionNotice trailId="hatu-peak" />);

    expect(screen.getByRole("alert", { name: "Official trail condition sources unavailable" })).toBeTruthy();
    expect(screen.getByText(/No closure status is being inferred/i)).toBeTruthy();
  });
});
