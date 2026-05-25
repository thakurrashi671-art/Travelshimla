import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

import Login from "./pages/Login";
import ItineraryDetails from "./pages/ItineraryDetails";
import JakhooTempleDetails from "./pages/JakhooTempleDetails";
import AdventureExplorerDetails from "./pages/AdventureExplorerDetails";
import ChristChurchDetails from "./pages/ChristChurchDetails";
import TheRidgeDetails from "./pages/TheRidgeDetails";
import KufriDetails from "./pages/KufriDetails";
import HeritageNatureDetails from "./pages/HeritageNatureDetails";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/login"} component={Login} />

      <Route path={"/itinerary/3-day-classic"} component={ItineraryDetails} />
      <Route path={"/attraction/jakhoo-temple"} component={JakhooTempleDetails} />
      <Route path={"/itinerary/5-day-adventure"} component={AdventureExplorerDetails} />
      <Route path={"/attraction/christ-church"} component={ChristChurchDetails} />
      <Route path={"/attraction/the-ridge"} component={TheRidgeDetails} />
      <Route path={"/attraction/kufri"} component={KufriDetails} />
      <Route path={"/itinerary/7-day-heritage"} component={HeritageNatureDetails} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
