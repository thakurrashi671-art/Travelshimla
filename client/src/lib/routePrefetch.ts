export type PrefetchRoute = "attractions" | "itineraries" | "tips" | "booking";

type RouteLoader = () => Promise<unknown>;

export interface PrefetchRouteMetrics {
  attempts: number;
  started: number;
  successes: number;
  failures: number;
  duplicateRequests: number;
  consumed: number;
  navigationsWithoutPrefetch: number;
  hitRate: number;
}

export type PrefetchMetrics = Readonly<{
  total: PrefetchRouteMetrics;
  byRoute: Readonly<Record<PrefetchRoute, PrefetchRouteMetrics>>;
}>;

const routeLoaders: Record<PrefetchRoute, RouteLoader> = {
  attractions: () => import("../pages/JakhooTempleDetails"),
  itineraries: () => import("../pages/ItineraryDetails"),
  tips: () => import("../pages/GalleryPage"),
  booking: () => import("../pages/StreamlinedCheckout"),
};

const prefetchedRoutes = new Set<PrefetchRoute>();
const pendingRoutes = new Map<PrefetchRoute, Promise<unknown>>();
const emptyMetrics = (): PrefetchRouteMetrics => ({
  attempts: 0,
  started: 0,
  successes: 0,
  failures: 0,
  duplicateRequests: 0,
  consumed: 0,
  navigationsWithoutPrefetch: 0,
  hitRate: 0,
});
const routeMetrics: Record<PrefetchRoute, PrefetchRouteMetrics> = {
  attractions: emptyMetrics(),
  itineraries: emptyMetrics(),
  tips: emptyMetrics(),
  booking: emptyMetrics(),
};

const getHitRate = (metrics: PrefetchRouteMetrics) => {
  const navigations = metrics.consumed + metrics.navigationsWithoutPrefetch;
  return navigations === 0 ? 0 : metrics.consumed / navigations;
};

const updateHitRate = (route: PrefetchRoute) => {
  routeMetrics[route].hitRate = getHitRate(routeMetrics[route]);
};

const incrementAttempt = (route: PrefetchRoute) => {
  routeMetrics[route].attempts += 1;
};

/**
 * Warm a route chunk after an intentional hover or keyboard focus.
 * Failed prefetches are deliberately ignored so navigation still works normally.
 *
 * The optional loader exists to keep the behavior testable without downloading
 * page chunks. Application callers should omit it and use the registered loader.
 */
export function prefetchRoute(route: PrefetchRoute, loader: RouteLoader = routeLoaders[route]): void {
  incrementAttempt(route);

  if (prefetchedRoutes.has(route)) {
    routeMetrics[route].duplicateRequests += 1;
    return;
  }

  const pending = pendingRoutes.get(route);
  if (pending) {
    routeMetrics[route].duplicateRequests += 1;
    return;
  }

  routeMetrics[route].started += 1;
  const request = loader().then(
    (module) => {
      prefetchedRoutes.add(route);
      routeMetrics[route].successes += 1;
      pendingRoutes.delete(route);
      return module;
    },
    () => {
      routeMetrics[route].failures += 1;
      pendingRoutes.delete(route);
    }
  );
  pendingRoutes.set(route, request);
}

/**
 * Record a navigation to a route whose chunk may have been warmed already.
 * No URL, user identifier, or navigation detail is retained.
 */
export function markPrefetchRouteConsumed(route: PrefetchRoute): void {
  if (prefetchedRoutes.has(route)) {
    routeMetrics[route].consumed += 1;
  } else {
    routeMetrics[route].navigationsWithoutPrefetch += 1;
  }
  updateHitRate(route);
}

/**
 * Return a defensive, read-only snapshot for diagnostics or development tools.
 * Metrics are intentionally session-scoped and are never persisted or sent.
 */
export function getPrefetchMetrics(): PrefetchMetrics {
  const copyMetrics = (metrics: PrefetchRouteMetrics): PrefetchRouteMetrics => ({ ...metrics });
  const byRoute = {
    attractions: copyMetrics(routeMetrics.attractions),
    itineraries: copyMetrics(routeMetrics.itineraries),
    tips: copyMetrics(routeMetrics.tips),
    booking: copyMetrics(routeMetrics.booking),
  } satisfies Record<PrefetchRoute, PrefetchRouteMetrics>;

  const total = (Object.keys(byRoute) as PrefetchRoute[]).reduce(
    (aggregate, route) => {
      const metrics = byRoute[route];
      aggregate.attempts += metrics.attempts;
      aggregate.started += metrics.started;
      aggregate.successes += metrics.successes;
      aggregate.failures += metrics.failures;
      aggregate.duplicateRequests += metrics.duplicateRequests;
      aggregate.consumed += metrics.consumed;
      aggregate.navigationsWithoutPrefetch += metrics.navigationsWithoutPrefetch;
      return aggregate;
    },
    emptyMetrics(),
  );
  total.hitRate = getHitRate(total);

  return { total, byRoute };
}

export function resetPrefetchedRoutesForTests(): void {
  prefetchedRoutes.clear();
  pendingRoutes.clear();
  (Object.keys(routeMetrics) as PrefetchRoute[]).forEach((route) => {
    routeMetrics[route] = emptyMetrics();
  });
}
