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
const bookingDashboardPage = readFileSync(resolve(process.cwd(), "client/src/pages/BookingDashboard.tsx"), "utf8");
const heroValidationScript = readFileSync(resolve(process.cwd(), "scripts/validate-mobile-hero-chat.mjs"), "utf8");
const kinnaurDetailsPage = readFileSync(resolve(process.cwd(), "client/src/pages/KinnaurDetails.tsx"), "utf8");
const lahaulSpitiDetailsPage = readFileSync(resolve(process.cwd(), "client/src/pages/LahaulSpitiDetails.tsx"), "utf8");
const shoppingCart = readFileSync(resolve(process.cwd(), "client/src/components/ShoppingCart.tsx"), "utf8");
const criticalFlowValidationScript = readFileSync(resolve(process.cwd(), "scripts/validate-mobile-critical-flows.mjs"), "utf8");
const ordersPage = readFileSync(resolve(process.cwd(), "client/src/pages/Orders.tsx"), "utf8");
const orderDetailPage = readFileSync(resolve(process.cwd(), "client/src/pages/OrderDetail.tsx"), "utf8");
const productReviewsPage = readFileSync(resolve(process.cwd(), "client/src/pages/ProductReviewsPage.tsx"), "utf8");
const hotelReviewsPage = readFileSync(resolve(process.cwd(), "client/src/pages/HotelReviewsPage.tsx"), "utf8");
const quickBookingSection = readFileSync(resolve(process.cwd(), "client/src/components/QuickBookingSection.tsx"), "utf8");
const thanadharDetailsPage = readFileSync(resolve(process.cwd(), "client/src/pages/ThanadharDetails.tsx"), "utf8");
const appRoutes = readFileSync(resolve(process.cwd(), "client/src/App.tsx"), "utf8");
const spinLotteryPage = readFileSync(resolve(process.cwd(), "client/src/pages/SpinLottery.tsx"), "utf8");
const productReviewsList = readFileSync(resolve(process.cwd(), "client/src/components/ProductReviewsList.tsx"), "utf8");
const cinematicSlideshow = readFileSync(resolve(process.cwd(), "client/src/components/CinematicSlideshow.tsx"), "utf8");
const communitySlideshow = readFileSync(resolve(process.cwd(), "client/src/components/CommunitySlideshow.tsx"), "utf8");
const cookieConsent = readFileSync(resolve(process.cwd(), "client/src/components/CookieConsent.tsx"), "utf8");
const commentSection = readFileSync(resolve(process.cwd(), "client/src/components/CommentSection.tsx"), "utf8");

describe("homepage responsive layout contract", () => {
  it("uses compact mobile header sizing while preserving desktop navigation", () => {
    expect(homePage).toContain("sticky top-0 z-50 w-full");
    expect(homePage).toContain("min-h-16 items-center justify-between gap-2 py-3 sm:gap-3 sm:py-4");
    expect(homePage).toContain("hidden lg:flex items-center gap-8");
    expect(homePage).toContain("hidden text-sm text-muted-foreground lg:inline");
    expect(homePage).toContain("max-[430px]:hidden");
    expect(homePage).toContain("max-[360px]:w-9 max-[360px]:justify-center max-[360px]:px-0");
    expect(homePage).toContain("<CalendarDays");
    expect(homePage).toContain("max-[360px]:hidden sm:hidden");
    expect(readFileSync(resolve(process.cwd(), "client/src/components/InstallAppButton.tsx"), "utf8")).toContain("aria-label=\"Install App\"");
  });

  it("provides a responsive Quick Book Now menu for flights, hotels, and tours", () => {
    expect(homePage).toContain("<DropdownMenu>");
    expect(homePage).toContain('aria-label="Open quick booking menu"');
    expect(homePage).toContain("Quick Book Now");
    expect(homePage).toContain('<span className="max-[360px]:hidden sm:hidden">Book</span>');
    expect(homePage).toContain("Flights");
    expect(homePage).toContain("Hotels");
    expect(homePage).toContain("Tours");
    expect(homePage).toContain('scrollToBooking("quick-booking-hotels")');
    expect(homePage).toContain('scrollToBooking("quick-booking")');
    expect(quickBookingSection).toContain('id="quick-booking"');
    expect(quickBookingSection).toContain("scroll-mt-24");
    expect(quickBookingSection).toContain('id="quick-booking-hotels"');
  });

  it("uses mobile-first hero spacing, typography, and a desktop two-column layout", () => {
    expect(homePage).toContain("min-h-[520px] overflow-hidden md:min-h-[560px]");
    expect(homePage).toContain("grid items-center gap-8 lg:grid-cols-2 lg:gap-12");
    expect(homePage).toContain("text-4xl font-bold text-white sm:mb-4 sm:text-5xl lg:text-6xl");
  });

  it("retains checked-in browser validation for both hero states at the main responsive breakpoints", () => {
    expect(heroValidationScript).toContain("for (const width of [390, 768, 1280])");
    expect(heroValidationScript).toContain('for (const requestedState of ["signed-out", "signed-in"])');
    expect(heroValidationScript).toContain("Chat launcher overlaps ${requestedState} homepage controls at ${width}px");
  });

  it("retains targeted 390px checks for weather search and cart or checkout page content", () => {
    expect(criticalFlowValidationScript).toContain('name: "weather homepage", path: "/", selectors: ["#weather-city-search"]');
    expect(criticalFlowValidationScript).toContain('name: "cart", path: "/cart", selectors: ["h1"]');
    expect(criticalFlowValidationScript).toContain('name: "checkout", path: "/checkout", selectors: ["h1"]');
    expect(criticalFlowValidationScript).toContain('name: "spin surprise", path: "/spin-lottery?demo=3", selectors: ["#spin-result-heading"]');
    expect(criticalFlowValidationScript).toContain("targetOutOfBounds");
    expect(criticalFlowValidationScript).toContain('name: "compact mobile", width: 320');
    expect(criticalFlowValidationScript).toContain('name: "tablet portrait", width: 768');
    expect(criticalFlowValidationScript).toContain('name: "wide desktop", width: 1920');
    expect(criticalFlowValidationScript).toContain("representativeRoutes");
  });

  it("keeps quick facts and attraction controls responsive on narrow screens", () => {
    expect(homePage).toContain("grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4");
    expect(homePage).toContain("flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between");
    expect(homePage).toContain("flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap");
  });

  it("adds Thanadhar to the attraction collection with a discoverable detail route", () => {
    expect(homePage).toContain('name: "Thanadhar"');
    expect(homePage).toContain('route: "/attraction/thanadhar"');
    expect(homePage).toContain("'thanadhar'");
    expect(appRoutes).toContain('path={"/attraction/thanadhar"}');
  });
});

describe("critical flow responsive layout contract", () => {
  it("keeps weather search controls and condition cards usable on narrow screens", () => {
    expect(weatherWidget).toContain("h-10 w-full rounded-lg bg-emerald-700");
    expect(weatherWidget).toContain("sm:w-auto");
    expect(weatherWidget).toContain("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4");
    expect(weatherWidget).toContain("grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4");
    expect(weatherWidget).toContain("Five-day outlook");
  });

  it("stacks itinerary booking actions before moving to desktop columns", () => {
    expect(itineraryPage).toContain("flex flex-col gap-3 sm:flex-row");
    expect(itineraryPage).toContain("min-h-11 w-full sm:flex-1");
    expect(itineraryPage).toContain("grid gap-5 sm:grid-cols-2 lg:grid-cols-3");
    expect(itineraryPage).toContain("truncate text-base font-bold text-foreground sm:text-xl");
  });

  it("keeps itinerary cards and the booking call-to-action compact and touch-friendly on mobile", () => {
    expect(itineraryPage).toContain("border-border p-4 transition-shadow hover:shadow-md sm:p-6");
    expect(itineraryPage).toContain("min-h-11 w-full bg-primary hover:bg-primary/90");
    expect(itineraryPage).toContain("min-h-11 w-full bg-white text-primary hover:bg-white/90 sm:w-auto");
  });

  it("keeps cart and checkout summaries single-column until large screens", () => {
    expect(cartPage).toContain("grid gap-8 lg:grid-cols-3 lg:gap-12");
    expect(cartPage).toContain("lg:sticky lg:top-24");
    expect(cartPage).toContain("flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between");
    expect(cartPage).toContain("flex items-center justify-between gap-3 sm:block sm:text-right");
    expect(shoppingCart).toContain("grid grid-cols-1 items-center gap-4 md:grid-cols-4");
    expect(shoppingCart).toContain("border-border bg-muted/30 p-4 sm:p-6");
    expect(checkoutPage).toContain("grid gap-8 lg:grid-cols-3 lg:gap-12");
    expect(checkoutPage).toContain("flex flex-col gap-1 border-b border-border pb-3 text-sm text-muted-foreground min-[420px]:flex-row min-[420px]:items-start min-[420px]:justify-between");
    expect(checkoutPage).toContain("border-border p-4 lg:sticky lg:top-24 sm:p-6");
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

  it("keeps order history, order details, and review controls mobile-first", () => {
    expect(ordersPage).toContain("flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between");
    expect(ordersPage).toContain("grid grid-cols-2 gap-4 text-sm sm:grid-cols-3");
    expect(orderDetailPage).toContain("grid gap-6 md:grid-cols-3 md:gap-8");
    expect(orderDetailPage).toContain("border-border p-4 sm:p-6 md:sticky md:top-24");
    expect(productReviewsPage).toContain("grid h-auto w-full grid-cols-2 gap-1 p-1");
    expect(productReviewsPage).toContain("min-h-11 w-full bg-primary hover:bg-primary/90 sm:w-auto");
    expect(hotelReviewsPage).toContain("grid grid-cols-1 gap-6 md:grid-cols-3");
    expect(hotelReviewsPage).toContain("grid grid-cols-1 gap-8 lg:grid-cols-3");
    expect(hotelReviewsPage).toContain("lg:sticky lg:top-4");
    expect(hotelReviewsPage).toContain("break-words text-3xl font-bold text-foreground sm:text-4xl");
    expect(productReviewsList).toContain("mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between");
    expect(productReviewsList).toContain("flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:gap-4");
    expect(productReviewsList).toContain("flex flex-wrap items-center gap-2");
  });

  it("keeps the representative attraction detail hero and gallery compact on narrow screens", () => {
    expect(christChurchPage).toContain("relative overflow-hidden pb-8 pt-20 sm:pb-12 sm:pt-24");
    expect(christChurchPage).toContain("flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4");
    expect(christChurchPage).toContain("h-64 w-full object-cover sm:h-80 lg:h-96");
  });

  it("keeps Kinnaur detail navigation inside a dedicated horizontal scroller on mobile", () => {
    expect(kinnaurDetailsPage).toContain("flex max-w-full gap-3 overflow-x-auto overscroll-x-contain sm:gap-6");
    expect(kinnaurDetailsPage).toContain("min-h-11 shrink-0 border-b-2 px-2 py-3 text-sm font-medium whitespace-nowrap");
  });

  it("provides responsive Back to Attractions controls on the Kinnaur and Lahaul–Spiti detail pages", () => {
    expect(kinnaurDetailsPage).toContain('href="/#attractions"');
    expect(kinnaurDetailsPage).toContain("Back to Attractions");
    expect(kinnaurDetailsPage).toContain("absolute left-5 top-5 inline-flex min-h-11");
    expect(lahaulSpitiDetailsPage).toContain('href="/#attractions"');
    expect(lahaulSpitiDetailsPage).toContain("Back to Attractions");
    expect(lahaulSpitiDetailsPage).toContain("mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between");
  });

  it("keeps the Thanadhar detail route mobile-first with gallery, map, and clear return access", () => {
    expect(thanadharDetailsPage).toContain('setLocation("/#attractions")');
    expect(thanadharDetailsPage).toContain("Back to Attractions");
    expect(thanadharDetailsPage).toContain("grid gap-4 sm:grid-cols-3");
    expect(thanadharDetailsPage).toContain("grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]");
    expect(thanadharDetailsPage).toContain("ImageGallery images={galleryImages}");
    expect(thanadharDetailsPage).toContain("<MapView");
  });

  it("keeps booking dashboard controls, map, details, and actions accessible on mobile", () => {
    expect(bookingDashboardPage).toContain("h-64 w-full overflow-hidden rounded-lg sm:h-80 lg:h-[500px]");
    expect(bookingDashboardPage).toContain("min-h-10 capitalize px-3 text-xs sm:min-h-11 sm:px-4 sm:text-sm");
    expect(bookingDashboardPage).toContain("grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-4");
    expect(bookingDashboardPage).toContain("flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3");
  });

  it("keeps the Spin Surprise wheel, legend, and result actions mobile-first", () => {
    expect(spinLotteryPage).toContain("w-full max-w-[520px]");
    expect(spinLotteryPage).toContain("grid max-w-[520px] grid-cols-2 gap-2 text-xs sm:grid-cols-4");
    expect(spinLotteryPage).toContain("flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between");
    expect(spinLotteryPage).toContain("flex shrink-0 flex-col gap-3 sm:min-w-48");
    expect(spinLotteryPage).toContain("flex flex-wrap items-center gap-4");
    expect(spinLotteryPage).toContain("min-h-11 items-center gap-2");
  });

  it("keeps the homepage cinematic video responsive and accessible", () => {
    expect(homePage).toContain("<CinematicSlideshow />");
    expect(cinematicSlideshow).toContain("relative aspect-video");
    expect(cinematicSlideshow).toContain("preload=\"metadata\"");
    expect(cinematicSlideshow).toContain("playsInline");
    expect(cinematicSlideshow).toContain("controls");
    expect(cinematicSlideshow).toContain("Play film");
    expect(cinematicSlideshow).toContain("Sound on");
  });

  it("keeps the community slideshow touch-friendly and mobile-first", () => {
    expect(communitySlideshow).toContain("aspect-[16/10] min-h-72");
    expect(communitySlideshow).toContain("sm:aspect-video");
    expect(communitySlideshow).toContain("flex flex-wrap gap-2");
    expect(communitySlideshow).toContain("Like ${activeImage.title}");
    expect(communitySlideshow).toContain("views</span>");
    expect(communitySlideshow).toContain("prefers-reduced-motion: reduce");
  });

  it("places the community discussion prominently on the homepage before the final call-to-action", () => {
    expect(homePage).toContain('id="community-discussion"');
    expect(homePage).toContain('<CommentSection />');
    expect(homePage).toContain('import { CommentSection } from "@/components/CommentSection"');
  });

  it("keeps the community photo-upload feature visible on the homepage", () => {
    expect(homePage).toContain('id="community-photo-upload"');
    expect(homePage).toContain('<ImageUpload />');
    expect(homePage).toContain("You can upload without signing in");
    expect(homePage).toContain('import { ImageUpload } from "@/components/ImageUpload"');
  });

  it("keeps the approved community slideshow visible on the homepage with engagement controls", () => {
    expect(homePage).toContain('id="community-slideshow"');
    expect(homePage).toContain('<CommunitySlideshow />');
    expect(homePage).toContain("like the moments you love");
    expect(homePage).toContain('import { CommunitySlideshow } from "@/components/CommunitySlideshow"');
  });

  it("keeps community comments cards, composer, and nested replies mobile-friendly", () => {
    expect(commentSection).toContain("rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6");
    expect(commentSection).toContain("grid gap-3 sm:grid-cols-[minmax(0,180px)_1fr]");
    expect(commentSection).toContain("flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between");
    expect(commentSection).toContain("flex flex-wrap items-center gap-1");
    expect(commentSection).toContain("sm:ml-13");
  });

  it("keeps cookie consent actions mobile-friendly and keyboard-accessible", () => {
    expect(cookieConsent).toContain("fixed inset-x-3 bottom-3");
    expect(cookieConsent).toContain("max-h-[min(30rem,calc(100dvh-5rem))]");
    expect(cookieConsent).toContain("overflow-y-auto overscroll-contain");
    expect(cookieConsent).toContain("sm:grid-cols-3");
    expect(cookieConsent).toContain("flex flex-col-reverse gap-2 sm:flex-row");
    expect(cookieConsent).toContain('role="dialog"');
  });
});
