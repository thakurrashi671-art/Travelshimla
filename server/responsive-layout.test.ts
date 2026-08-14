import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const homePagePath = resolve(process.cwd(), "client/src/pages/Home.tsx");
const homePage = readFileSync(homePagePath, "utf8");
const weatherWidget = readFileSync(resolve(process.cwd(), "client/src/components/AttractionsWeatherWidget.tsx"), "utf8");
const itineraryPage = readFileSync(resolve(process.cwd(), "client/src/pages/ItineraryDetails.tsx"), "utf8");
const cartPage = readFileSync(resolve(process.cwd(), "client/src/pages/Cart.tsx"), "utf8");
const checkoutPage = readFileSync(resolve(process.cwd(), "client/src/pages/Checkout.tsx"), "utf8");
const authPage = readFileSync(resolve(process.cwd(), "client/src/pages/Auth.tsx"), "utf8");
const productsPage = readFileSync(resolve(process.cwd(), "client/src/pages/Products.tsx"), "utf8");
const christChurchPage = readFileSync(resolve(process.cwd(), "client/src/pages/ChristChurchDetails.tsx"), "utf8");

describe("homepage responsive layout contract", () => {
  it("uses compact mobile header sizing while preserving desktop navigation", () => {
    expect(homePage).toContain("min-h-16 items-center justify-between gap-3 py-3 sm:py-4");
    expect(homePage).toContain("hidden md:flex items-center gap-8");
    expect(homePage).toContain("hidden text-sm text-muted-foreground lg:inline");
  });

  it("uses mobile-first hero spacing, typography, and a desktop two-column layout", () => {
    expect(homePage).toContain("min-h-[520px] overflow-hidden pt-16 sm:pt-20 md:min-h-[560px]");
    expect(homePage).toContain("grid items-center gap-8 lg:grid-cols-2 lg:gap-12");
    expect(homePage).toContain("text-4xl font-bold text-white sm:mb-4 sm:text-5xl lg:text-6xl");
  });

  it("keeps quick facts and attraction controls responsive on narrow screens", () => {
    expect(homePage).toContain("grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4");
    expect(homePage).toContain("flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between");
    expect(homePage).toContain("flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap");
  });
});

describe("critical flow responsive layout contract", () => {
  it("keeps weather search controls and condition cards usable on narrow screens", () => {
    expect(weatherWidget).toContain("h-10 w-full rounded-lg bg-emerald-700");
    expect(weatherWidget).toContain("sm:w-auto");
    expect(weatherWidget).toContain("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4");
  });

  it("stacks itinerary booking actions before moving to desktop columns", () => {
    expect(itineraryPage).toContain("flex flex-col gap-3 sm:flex-row");
    expect(itineraryPage).toContain("grid gap-5 sm:grid-cols-2 lg:grid-cols-3");
    expect(itineraryPage).toContain("truncate text-base font-bold text-foreground sm:text-xl");
  });

  it("keeps cart and checkout summaries single-column until large screens", () => {
    expect(cartPage).toContain("grid gap-8 lg:grid-cols-3 lg:gap-12");
    expect(cartPage).toContain("lg:sticky lg:top-24");
    expect(checkoutPage).toContain("grid gap-8 lg:grid-cols-3 lg:gap-12");
  });

  it("uses a compact responsive authentication header and form shell", () => {
    expect(authPage).toContain("min-h-16 items-center justify-between gap-3 py-3 sm:py-4");
    expect(authPage).toContain("flex min-h-screen items-center justify-center pb-10 pt-20 sm:pb-16 sm:pt-24");
    expect(authPage).toContain("border-border p-5 shadow-lg sm:p-8");
  });

  it("moves product filters and product cards through mobile-first column counts", () => {
    expect(productsPage).toContain("grid gap-6 lg:grid-cols-4 lg:gap-8");
    expect(productsPage).toContain("lg:sticky lg:top-24");
    expect(productsPage).toContain("grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6");
  });

  it("keeps the representative attraction detail hero and gallery compact on narrow screens", () => {
    expect(christChurchPage).toContain("relative overflow-hidden pb-8 pt-20 sm:pb-12 sm:pt-24");
    expect(christChurchPage).toContain("flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4");
    expect(christChurchPage).toContain("h-64 w-full object-cover sm:h-80 lg:h-96");
  });
});
