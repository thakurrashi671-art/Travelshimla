import { lazy, useEffect, type ComponentType } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import WhatsAppChatBot from "./components/WhatsAppChatBot";
import { lazyComponent, withSuspense } from "./utils/lazyLoad";
import { CookieConsent } from "./components/CookieConsent";
import NotificationCenter from "./components/NotificationCenter";
import { markPrefetchRouteConsumed, type PrefetchRoute } from "./lib/routePrefetch";

const lazyPage = (
  importFunc: () => Promise<{ default: ComponentType<any> }>,
  displayName: string
) => withSuspense(lazyComponent(importFunc, displayName));

const Auth = lazyPage(() => import("./pages/Auth"), "Auth");
const SpinLottery = lazyPage(() => import("./pages/SpinLottery"), "SpinLottery");
const ItineraryDetails = lazyPage(() => import("./pages/ItineraryDetails"), "ItineraryDetails");
const JakhooTempleDetails = lazyPage(() => import("./pages/JakhooTempleDetails"), "JakhooTempleDetails");
const AdventureExplorerDetails = lazyPage(() => import("./pages/AdventureExplorerDetails"), "AdventureExplorerDetails");
const ChristChurchDetails = lazyPage(() => import("./pages/ChristChurchDetails"), "ChristChurchDetails");
const TheRidgeDetails = lazyPage(() => import("./pages/TheRidgeDetails"), "TheRidgeDetails");
const KufriDetails = lazyPage(() => import("./pages/KufriDetails"), "KufriDetails");
const NarkandaDetails = lazyPage(() => import("./pages/NarkandaDetails"), "NarkandaDetails");
const ThanadharDetails = lazyPage(() => import("./pages/ThanadharDetails"), "ThanadharDetails");
const ChajohliBhuttiDetails = lazyPage(
  () => import("./pages/ChajohliBhuttiDetails").then((module) => ({ default: module.ChajohliBhuttiDetails })),
  "ChajohliBhuttiDetails"
);
const LahaulSpitiDetails = lazyPage(() => import("./pages/LahaulSpitiDetails"), "LahaulSpitiDetails");
const KinnaurDetails = lazyPage(() => import("./pages/KinnaurDetails"), "KinnaurDetails");
const HeritageNatureDetails = lazyPage(() => import("./pages/HeritageNatureDetails"), "HeritageNatureDetails");
const Products = lazyPage(() => import("./pages/Products"), "Products");
const ProductDetail = lazyPage(() => import("./pages/ProductDetail"), "ProductDetail");
const Cart = lazyPage(() => import("./pages/Cart"), "Cart");
const Checkout = lazyPage(() => import("./pages/Checkout"), "Checkout");
const CheckoutSuccess = lazyPage(() => import("./pages/CheckoutSuccess"), "CheckoutSuccess");
const Orders = lazyPage(() => import("./pages/Orders"), "Orders");
const OrderDetail = lazyPage(() => import("./pages/OrderDetail"), "OrderDetail");
const Favorites = lazyPage(() => import("./pages/Favorites"), "Favorites");
const ResetPassword = lazyPage(
  () => import("./pages/ResetPassword").then((module) => ({ default: module.ResetPassword })),
  "ResetPassword"
);
const BookingConfirmation = lazyPage(() => import("./pages/BookingConfirmation"), "BookingConfirmation");
const PhonePeCheckoutPage = lazyPage(() => import("./pages/PhonePeCheckoutPage"), "PhonePeCheckoutPage");
const StreamlinedCheckout = lazyPage(() => import("./pages/StreamlinedCheckout"), "StreamlinedCheckout");
const PaymentSuccessPage = lazyPage(() => import("./pages/PaymentSuccessPage"), "PaymentSuccessPage");
const GalleryPage = lazyPage(
  () => import("./pages/GalleryPage").then((module) => ({ default: module.GalleryPage })),
  "GalleryPage"
);
const PrivacyPolicyPage = lazyPage(
  () => import("./pages/PolicyPages").then((module) => ({ default: module.PrivacyPolicyPage })),
  "PrivacyPolicyPage"
);
const CookiePolicyPage = lazyPage(
  () => import("./pages/PolicyPages").then((module) => ({ default: module.CookiePolicyPage })),
  "CookiePolicyPage"
);
const ContactPage = lazyPage(
  () => import("./pages/ContactPage").then((module) => ({ default: module.ContactPage })),
  "ContactPage"
);
const UserPreferences = lazyPage(() => import("./pages/UserPreferences"), "UserPreferences");
const BookingDashboard = lazyPage(() => import("./pages/BookingDashboard"), "BookingDashboard");
const ReviewsPage = lazyPage(() => import("./pages/ReviewsPage"), "ReviewsPage");
const ProductReviewsPage = lazyPage(() => import("./pages/ProductReviewsPage"), "ProductReviewsPage");
const HotelReviewsPage = lazyPage(() => import("./pages/HotelReviewsPage"), "HotelReviewsPage");

function Router() {
  // make sure to consider if you need authentication for certain routes
  const [location] = useLocation();

  useEffect(() => {
    const route: PrefetchRoute | null =
      location === "/gallery"
        ? "tips"
        : location.startsWith("/itinerary/")
          ? "itineraries"
          : location === "/streamlined-checkout"
            ? "booking"
            : location.startsWith("/attraction/")
              ? "attractions"
              : null;

    if (route) markPrefetchRouteConsumed(route);
  }, [location]);

  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/spin-lottery"} component={SpinLottery} />
      <Route path={"/auth"} component={Auth} />

      <Route path={"/itinerary/3-day-classic"} component={ItineraryDetails} />
      <Route path={"/attraction/jakhoo-temple"} component={JakhooTempleDetails} />
      <Route path={"/itinerary/5-day-adventure"} component={AdventureExplorerDetails} />
      <Route path={"/attraction/christ-church"} component={ChristChurchDetails} />
      <Route path={"/attraction/the-ridge"} component={TheRidgeDetails} />
      <Route path={"/attraction/kufri"} component={KufriDetails} />
      <Route path={"/attraction/narkanda"} component={NarkandaDetails} />
      <Route path={"/attraction/thanadhar"} component={ThanadharDetails} />
      <Route path={"/attraction/chajohli-bhutti"} component={ChajohliBhuttiDetails} />
      <Route path={"/attraction/lahaul-spiti"} component={LahaulSpitiDetails} />
      <Route path={"/attraction/kinnaur"} component={KinnaurDetails} />
      <Route path={"/itinerary/7-day-heritage"} component={HeritageNatureDetails} />
      <Route path={"/products"} component={Products} />
      <Route path={"/product/:id"} component={ProductDetail} />
      <Route path={"/cart"} component={Cart} />
      <Route path={"/checkout"} component={Checkout} />
      <Route path={"/checkout-success"} component={CheckoutSuccess} />
      <Route path={"/orders"} component={Orders} />
      <Route path={"/order/:id"} component={OrderDetail} />
      <Route path={"/favorites"} component={Favorites} />
      <Route path={"/reset-password"} component={ResetPassword} />
      <Route path={"/booking-confirmation"} component={BookingConfirmation} />
      <Route path={"/phonepe-checkout"} component={PhonePeCheckoutPage} />
      <Route path={"/streamlined-checkout"} component={StreamlinedCheckout} />
      <Route path={"/payment-success"} component={PaymentSuccessPage} />
      <Route path={"/gallery"} component={GalleryPage} />
      <Route path="/privacy-policy" component={PrivacyPolicyPage} />
      <Route path="/cookie-policy" component={CookiePolicyPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/preferences" component={UserPreferences} />
      <Route path="/bookings" component={BookingDashboard} />
      <Route path="/reviews" component={ReviewsPage} />
      <Route path="/product/:id/reviews" component={ProductReviewsPage} />
      <Route path="/hotel/:id/reviews" component={HotelReviewsPage} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass switchable ThemeProvider and use useTheme hook
// - Theme context is used to persist theme preference in localStorage

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Router />
          <WhatsAppChatBot />
          <div className="fixed right-4 top-20 z-40 sm:right-6">
            <NotificationCenter />
          </div>
          <CookieConsent />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
