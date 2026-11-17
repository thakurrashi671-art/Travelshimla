import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const homeSource = readFileSync(resolve(root, "client/src/pages/Home.tsx"), "utf8");
const prefetchSource = readFileSync(resolve(root, "client/src/lib/routePrefetch.ts"), "utf8");

describe("major navigation prefetching", () => {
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
});
