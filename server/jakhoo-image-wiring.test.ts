import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(
  resolve(process.cwd(), "client/src/pages/Home.tsx"),
  "utf8"
);
const detailSource = readFileSync(
  resolve(process.cwd(), "client/src/pages/JakhooTempleDetails.tsx"),
  "utf8"
);

const heroImage = "jakhoo-temple-ai-hero_b63f642a.jpg";
const springImage = "jakhoo-spring-GSNe2uVKrQ7TjGbyHUyxQK.webp";
const winterImage = "jakhoo-temple-shimla-WACzNV3oXqdxSJzirPxrUb.webp";
const autumnImage = "jakhoo-autumn-VdMheN4TZYaMRwLEEmmanA.webp";

describe("Jakhoo Temple image wiring", () => {
  it("uses the spring seasonal image for the homepage attraction card and detail hero", () => {
    expect(homeSource).toContain(heroImage);
    expect(detailSource).toContain(`src=\"/manus-storage/${heroImage}\"`);
  });

  it("preserves distinct winter, spring, and autumn gallery seasons", () => {
    expect(detailSource).toContain(winterImage);
    expect(detailSource).toContain(springImage);
    expect(detailSource).toContain(autumnImage);
    expect(detailSource).toContain("Jakhoo Through the Seasons");
    expect(detailSource).toContain('aria-label="Previous image"');
    expect(detailSource).toContain('aria-label="Next image"');
  });
});
