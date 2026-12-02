import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import {
  getPrefetchMetrics,
  markPrefetchRouteConsumed,
  prefetchRoute,
  resetPrefetchedRoutesForTests,
} from "../client/src/lib/routePrefetch";

const root = process.cwd();
const homeSource = readFileSync(resolve(root, "client/src/pages/Home.tsx"), "utf8");
const prefetchSource = readFileSync(resolve(root, "client/src/lib/routePrefetch.ts"), "utf8");
const appSource = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");

describe("major navigation prefetching", () => {
  beforeEach(() => resetPrefetchedRoutesForTests());

  it("prefetches destination chunks on pointer hover and keyboard focus", () => {
    expect(homeSource).toContain('prefetchRoute("attractions")');
    expect(homeSource).toContain('prefetchRoute("itineraries")');
    expect(homeSource).toContain('prefetchRoute("tips")');
    expect(homeSource).toContain('prefetchRoute("booking")');
    expect(homeSource.match(/onMouseEnter=\{\(\) => prefetchRoute/g)?.length).toBe(4);
    expect(homeSource.match(/onFocus=\{\(\) => prefetchRoute/g)?.length).toBe(4);
  });

  it("deduplicates pending and completed prefetch requests and ignores failures", () => {
    expect(prefetchSource).toContain("prefetchedRoutes");
    expect(prefetchSource).toContain("pendingRoutes");
    expect(prefetchSource).toContain("pendingRoutes.get(route)");
    expect(prefetchSource).toContain("prefetchedRoutes.has(route)");
    expect(prefetchSource).toContain("pendingRoutes.delete(route)");
  });

  it("exposes privacy-safe metrics and records navigation consumption in the router", () => {
    expect(prefetchSource).toContain("getPrefetchMetrics");
    expect(prefetchSource).toContain("markPrefetchRouteConsumed");
    expect(prefetchSource).toContain("navigationsWithoutPrefetch");
    expect(appSource).toContain("markPrefetchRouteConsumed(route)");
    expect(appSource).toContain('location === "/gallery"');
    expect(appSource).toContain('location === "/streamlined-checkout"');
  });

  it("tracks successful prefetches, duplicate requests, and warmed-route hit rate", async () => {
    const loader = () => Promise.resolve({});

    prefetchRoute("itineraries", loader);
    prefetchRoute("itineraries", loader);
    await Promise.resolve();
    prefetchRoute("itineraries", loader);
    markPrefetchRouteConsumed("itineraries");

    const metrics = getPrefetchMetrics();
    expect(metrics.byRoute.itineraries).toMatchObject({
      attempts: 3,
      started: 1,
      successes: 1,
      failures: 0,
      duplicateRequests: 2,
      consumed: 1,
      navigationsWithoutPrefetch: 0,
      hitRate: 1,
    });
  });

  it("tracks failed prefetches and navigations that were not warmed", async () => {
    prefetchRoute("tips", () => Promise.reject(new Error("chunk unavailable")));
    await Promise.resolve();
    markPrefetchRouteConsumed("tips");

    const metrics = getPrefetchMetrics().byRoute.tips;
    expect(metrics).toMatchObject({
      attempts: 1,
      started: 1,
      successes: 0,
      failures: 1,
      consumed: 0,
      navigationsWithoutPrefetch: 1,
      hitRate: 0,
    });
  });

  it("calculates aggregate hit rate across warmed and unwarmed navigations", async () => {
    prefetchRoute("booking", () => Promise.resolve({}));
    await Promise.resolve();
    markPrefetchRouteConsumed("booking");
    markPrefetchRouteConsumed("attractions");

    expect(getPrefetchMetrics().total).toMatchObject({
      consumed: 1,
      navigationsWithoutPrefetch: 1,
      hitRate: 0.5,
    });
  });
});
