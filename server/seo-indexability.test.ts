import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const sitemap = readFileSync(resolve(root, "client/public/sitemap.xml"), "utf8");
const robots = readFileSync(resolve(root, "client/public/robots.txt"), "utf8");
const indexHtml = readFileSync(resolve(root, "client/index.html"), "utf8");
const seoComponent = readFileSync(resolve(root, "client/src/components/SEO.tsx"), "utf8");
const publicPages = {
  gallery: readFileSync(resolve(root, "client/src/pages/GalleryPage.tsx"), "utf8"),
  products: readFileSync(resolve(root, "client/src/pages/Products.tsx"), "utf8"),
  productDetail: readFileSync(resolve(root, "client/src/pages/ProductDetail.tsx"), "utf8"),
  reviews: readFileSync(resolve(root, "client/src/pages/ReviewsPage.tsx"), "utf8"),
  contact: readFileSync(resolve(root, "client/src/pages/ContactPage.tsx"), "utf8"),
  policy: readFileSync(resolve(root, "client/src/pages/PolicyPages.tsx"), "utf8"),
  christChurch: readFileSync(resolve(root, "client/src/pages/ChristChurchDetails.tsx"), "utf8"),
  itinerary: readFileSync(resolve(root, "client/src/pages/ItineraryDetails.tsx"), "utf8"),
  notFound: readFileSync(resolve(root, "client/src/pages/NotFound.tsx"), "utf8"),
  galleryGrid: readFileSync(resolve(root, "client/src/components/GalleryGrid.tsx"), "utf8"),
};

describe("public SEO indexability", () => {
  it("uses real public canonical paths in the sitemap and does not index visitor-specific routes", () => {
    expect(sitemap).toContain("/attraction/christ-church");
    expect(sitemap).toContain("/attraction/thanadhar");
    expect(sitemap).toContain("/itinerary/3-day-classic");
    expect(sitemap).toContain("/gallery");
    expect(sitemap).toContain("/privacy-policy");
    expect(sitemap).toContain("/cookie-policy");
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

  it("provides unique SEO metadata for important public content routes", () => {
    expect(publicPages.gallery).toContain('canonicalPath="/gallery"');
    expect(publicPages.products).toContain('canonicalPath="/products"');
    expect(publicPages.productDetail).toContain('canonicalPath={`/product/${product.id}`}');
    expect(publicPages.reviews).toContain('canonicalPath="/reviews"');
    expect(publicPages.contact).toContain('canonicalPath="/contact"');
    expect(publicPages.notFound).toContain('robots="noindex, follow"');
    expect(publicPages.galleryGrid).toContain('loading="lazy"');
    expect(publicPages.policy).toContain('canonicalPath={title === "Privacy Policy" ? "/privacy-policy" : "/cookie-policy"}');
  });

  it("keeps canonical URLs aligned with actual singular attraction and itinerary routes", () => {
    expect(publicPages.christChurch).toContain('canonicalPath="/attraction/christ-church"');
    expect(publicPages.itinerary).toContain('canonicalPath="/itinerary/3-day-classic"');
  });

  it("provides a stable HTML title plus rich canonical and social metadata", () => {
    expect(indexHtml).toContain("<title>Travel Shimla | Explore the Queen of Hills</title>");
    expect(indexHtml).toContain('property="og:image"');
    expect(seoComponent).toContain('max-image-preview:large');
    expect(seoComponent).toContain('property="og:image" content={socialImage}');
    expect(seoComponent).toContain('name="twitter:url"');
  });
});
