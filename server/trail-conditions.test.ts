import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearTrailConditionCache,
  extractConditionNotices,
  getTrailConditionNotices,
  TRAIL_DEFINITIONS,
  CONDITION_SOURCES,
} from "./routers-trail-conditions";

describe("trail condition notices", () => {
  afterEach(() => {
    clearTrailConditionCache();
    vi.restoreAllMocks();
  });

  it("extracts only same-origin, route-matching official closure notices", () => {
    const html = `
      <a href="/notice/kufri-road-closed">Road status: Kufri road closed after snowfall</a>
      <a href="/notice/general-event">Shimla cultural event advisory</a>
      <a href="https://example.com/fake">Kufri road closed</a>
    `;

    const notices = extractConditionNotices(html, TRAIL_DEFINITIONS[2], CONDITION_SOURCES[0]);

    expect(notices).toHaveLength(1);
    expect(notices[0].title).toMatch(/Kufri road closed/i);
    expect(notices[0].severity).toBe("closure");
    expect(notices[0].url).toBe("https://hpshimla.nic.in/notice/kufri-road-closed");
  });

  it("returns no_current_notice when official pages are reachable without a matching notice", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html><a href='/notice/general'>Shimla cultural event</a></html>", { status: 200 })));

    const result = await getTrailConditionNotices("jakhoo");

    expect(result.status).toBe("no_current_notice");
    expect(result.notices).toHaveLength(0);
    expect(result.sources.every(source => source.reachable)).toBe(true);
  });

  it("returns source_unavailable without claiming the trail is closed or open", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("network unavailable"); }));

    const result = await getTrailConditionNotices("hatu-peak");

    expect(result.status).toBe("source_unavailable");
    expect(result.notices).toHaveLength(0);
    expect(result.sources.every(source => source.reachable === false)).toBe(true);
  });
});
