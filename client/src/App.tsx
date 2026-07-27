import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { BookingCartProvider } from "./contexts/BookingCartContext";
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
import HeritageNatureDetails from "./pages/HeritageNatureDetails";
import { ChajohliBhuttiDetails } from "./pages/ChajohliBhuttiDetails";
import LahaulSpitiDetails from "./pages/LahaulSpitiDetails";
import { ResetPassword } from "./pages/ResetPassword";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Favorites from "./pages/Favorites";
import AdminDashboard from "./pages/AdminDashboard";
import MyBookings from "./pages/MyBookings";
import ToursListing from "./pages/ToursListing";
import CartCheckout from "./pages/CartCheckout";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <BookingCartProvider>
      <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/auth"} component={Auth} />

      <Route path={"/itinerary/3-day-classic"} component={ItineraryDetails} />
      <Route path={"/attraction/jakhoo-temple"} component={JakhooTempleDetails} />
      <Route path={"/itinerary/5-day-adventure"} component={AdventureExplorerDetails} />
      <Route path={"/attraction/christ-church"} component={ChristChurchDetails} />
      <Route path={"/attraction/the-ridge"} component={TheRidgeDetails} />
      <Route path={"/attraction/kufri"} component={KufriDetails} />
      <Route path={"/attraction/narkanda"} component={NarkandaDetails} />
      <Route path={"/attraction/chajohli-bhutti"} component={ChajohliBhuttiDetails} />
      <Route path={"/attraction/lahaul-spiti"} component={LahaulSpitiDetails} />
      <Route path={"/itinerary/7-day-heritage"} component={HeritageNatureDetails} />
      <Route path={"/products"} component={Products} />
      <Route path={"/product/:id"} component={ProductDetail} />
      <Route path={"/cart"} component={Cart} />
      <Route path={"/checkout"} component={Checkout} />
      <Route path={"/checkout-success"} component={CheckoutSuccess} />
      <Route path={"/orders"} component={Orders} />
      <Route path={"/order/:id"} component={OrderDetail} />
      <Route path={"/favorites"} component={Favorites} />
      <Route path={"/admin/dashboard"} component={AdminDashboard} />
      <Route path={"/my-bookings"} component={MyBookings} />
      <Route path={"/tours"} component={ToursListing} />
      <Route path={"/cart-checkout"} component={CartCheckout} />
      <Route path={"/reset-password"} component={ResetPassword} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
    </BookingCartProvider>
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
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
