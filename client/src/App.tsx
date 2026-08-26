import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import WhatsAppChatBot from "./components/WhatsAppChatBot";

import ItineraryDetails from "./pages/ItineraryDetails";
import JakhooTempleDetails from "./pages/JakhooTempleDetails";
import AdventureExplorerDetails from "./pages/AdventureExplorerDetails";
import ChristChurchDetails from "./pages/ChristChurchDetails";
import TheRidgeDetails from "./pages/TheRidgeDetails";
import KufriDetails from "./pages/KufriDetails";
import NarkandaDetails from "./pages/NarkandaDetails";
import ThanadharDetails from "./pages/ThanadharDetails";
import HeritageNatureDetails from "./pages/HeritageNatureDetails";
import { ChajohliBhuttiDetails } from "./pages/ChajohliBhuttiDetails";
import LahaulSpitiDetails from "./pages/LahaulSpitiDetails";
import KinnaurDetails from "./pages/KinnaurDetails";
import { ResetPassword } from "./pages/ResetPassword";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Favorites from "./pages/Favorites";
import BookingConfirmation from "./pages/BookingConfirmation";
import PhonePeCheckoutPage from "./pages/PhonePeCheckoutPage";
import StreamlinedCheckout from "./pages/StreamlinedCheckout";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";
import { GalleryPage } from "./pages/GalleryPage";
import { ContactPage } from "./pages/ContactPage";
import UserPreferences from "./pages/UserPreferences";
import BookingDashboard from "./pages/BookingDashboard";
import ReviewsPage from "./pages/ReviewsPage";
import ProductReviewsPage from "./pages/ProductReviewsPage";
import HotelReviewsPage from "./pages/HotelReviewsPage";
import SpinLottery from "./pages/SpinLottery";
import { CookieConsent } from "./components/CookieConsent";
import NotificationCenter from "./components/NotificationCenter";
import { CookiePolicyPage, PrivacyPolicyPage } from "./pages/PolicyPages";

function Router() {
  // make sure to consider if you need authentication for certain routes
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
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook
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
