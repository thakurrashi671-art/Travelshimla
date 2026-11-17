type PrefetchRoute = "attractions" | "itineraries" | "tips" | "booking";

const routeLoaders: Record<PrefetchRoute, () => Promise<unknown>> = {
  attractions: () => import("../pages/JakhooTempleDetails"),
  itineraries: () => import("../pages/ItineraryDetails"),
  tips: () => import("../pages/GalleryPage"),
  booking: () => import("../pages/StreamlinedCheckout"),
};

const prefetchedRoutes = new Set<PrefetchRoute>();
const pendingRoutes = new Map<PrefetchRoute, Promise<unknown>>();

/**
 * Warm a route chunk after an intentional hover or keyboard focus.
 * Failed prefetches are deliberately ignored so navigation still works normally.
 */
export function prefetchRoute(route: PrefetchRoute): void {
  if (prefetchedRoutes.has(route)) return;

  const pending = pendingRoutes.get(route);
  if (pending) return;

  const request = routeLoaders[route]().then(
    (module) => {
      prefetchedRoutes.add(route);
      pendingRoutes.delete(route);
      return module;
    },
    () => {
      pendingRoutes.delete(route);
    }
  );
  pendingRoutes.set(route, request);
}

export function resetPrefetchedRoutesForTests(): void {
  prefetchedRoutes.clear();
  pendingRoutes.clear();
}
