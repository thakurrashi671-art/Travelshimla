import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const sitemap = readFileSync(resolve(root, "client/public/sitemap.xml"), "utf8");
const robots = readFileSync(resolve(root, "client/public/robots.txt"), "utf8");
const indexHtml = readFileSync(resolve(root, "client/index.html"), "utf8");
const seoComponent = readFileSync(resolve(root, "client/src/components/SEO.tsx"), "utf8");

describe("public SEO indexability", () => {
  it("uses real public canonical paths in the sitemap and does not index visitor-specific routes", () => {
    expect(sitemap).toContain("/attraction/christ-church");
    expect(sitemap).toContain("/attraction/thanadhar");
    expect(sitemap).toContain("/itinerary/3-day-classic");
    expect(sitemap).toContain("/gallery");
    expect(sitemap).not.toContain("/attractions/");
    expect(sitemap).not.toContain("/itineraries/");
    expect(sitemap).not.toContain("/favorites");
  });

  it("keeps private checkout and account surfaces out of crawler discovery", () => {
    expect(robots).toContain("Disallow: /cart");
    expect(robots).toContain("Disallow: /checkout");
    expect(robots).toContain("Disallow: /auth");
    expect(robots).toContain("Disallow: /orders");
  });

  it("provides a stable HTML title plus rich canonical and social metadata", () => {
    expect(indexHtml).toContain("<title>Travel Shimla | Explore the Queen of Hills</title>");
    expect(indexHtml).toContain('property="og:image"');
    expect(seoComponent).toContain('max-image-preview:large');
    expect(seoComponent).toContain('property="og:image" content={socialImage}');
    expect(seoComponent).toContain('name="twitter:url"');
  });
});
