import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const appSource = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const viteSource = readFileSync(resolve(root, "vite.config.ts"), "utf8");

describe("bundle optimization wiring", () => {
  it("keeps the homepage eager while lazy-loading secondary routes", () => {
    expect(appSource).toContain('import Home from "./pages/Home";');
    expect(appSource).toContain('import("./pages/ItineraryDetails")');
    expect(appSource).toContain('import("./pages/JakhooTempleDetails")');
    expect(appSource).toContain('import("./pages/Products")');
    expect(appSource).toContain("withSuspense");
    expect(appSource).toContain("lazyComponent");
    expect(appSource).not.toContain('import ItineraryDetails from "./pages/ItineraryDetails"');
    expect(appSource).not.toContain('import Products from "./pages/Products"');
  });

  it("splits high-cost dependency families into dedicated vendor chunks", () => {
    expect(viteSource).toContain('return "vendor-3d"');
    expect(viteSource).toContain('return "vendor-charts"');
    expect(viteSource).toContain('return "vendor-radix"');
    expect(viteSource).toContain('return "vendor-icons"');
    expect(viteSource).toContain('return "vendor-data"');
    expect(viteSource).toContain('return "vendor-react"');
    expect(viteSource).toContain("cssCodeSplit: true");
  });
});
