/**
 * Performance monitoring and optimization utilities
 * Tracks Web Vitals and application performance metrics
 */

export interface PerformanceMetrics {
  fcp?: number; // First Contentful Paint
  lcp?: number; // Largest Contentful Paint
  cls?: number; // Cumulative Layout Shift
  tti?: number; // Time to Interactive
  ttfb?: number; // Time to First Byte
  domContentLoaded?: number;
  pageLoadTime?: number;
}

/**
 * Collect Web Vitals metrics
 */
export function collectWebVitals(callback: (metrics: PerformanceMetrics) => void) {
  const metrics: PerformanceMetrics = {};

  // First Contentful Paint
  if ('PerformanceObserver' in window) {
    try {
      const paintObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === 'first-contentful-paint') {
            metrics.fcp = entry.startTime;
          }
        }
      });
      paintObserver.observe({ entryTypes: ['paint'] });
    } catch (e) {
      console.warn('Paint observer not supported', e);
    }

    // Largest Contentful Paint
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length > 0) {
          metrics.lcp = entries[entries.length - 1].startTime;
        }
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      console.warn('LCP observer not supported', e);
    }

    // Cumulative Layout Shift
    try {
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
            metrics.cls = clsValue;
          }
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      console.warn('CLS observer not supported', e);
    }
  }

  // Page load time and DOM metrics
  window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    metrics.pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    metrics.domContentLoaded = perfData.domContentLoadedEventEnd - perfData.navigationStart;
    metrics.ttfb = perfData.responseStart - perfData.navigationStart;
    callback(metrics);
  });
}

/**
 * Measure component render time
 */
export function measureComponentRender(componentName: string) {
  const startTime = performance.now();
  
  return () => {
    const endTime = performance.now();
    const duration = endTime - startTime;
    
    if (duration > 16.67) { // More than one frame (60fps)
      console.warn(`${componentName} render took ${duration.toFixed(2)}ms`);
    }
    
    return duration;
  };
}

/**
 * Measure API call duration
 */
export function measureAPICall(endpoint: string) {
  const startTime = performance.now();
  
  return () => {
    const endTime = performance.now();
    const duration = endTime - startTime;
    
    console.log(`API call to ${endpoint} took ${duration.toFixed(2)}ms`);
    
    return duration;
  };
}

/**
 * Get memory usage (if available)
 */
export function getMemoryUsage() {
  if ((performance as any).memory) {
    return {
      usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
      totalJSHeapSize: (performance as any).memory.totalJSHeapSize,
      jsHeapSizeLimit: (performance as any).memory.jsHeapSizeLimit,
    };
  }
  return null;
}

/**
 * Report performance metrics to analytics
 */
export function reportPerformanceMetrics(metrics: PerformanceMetrics) {
  // Send to analytics service
  if (navigator.sendBeacon) {
    const data = new FormData();
    Object.entries(metrics).forEach(([key, value]) => {
      if (value !== undefined) {
        data.append(key, String(value));
      }
    });
    
    navigator.sendBeacon('/api/metrics', data);
  }
}

/**
 * Check if performance is degraded
 */
export function isPerformanceDegraded(metrics: PerformanceMetrics): boolean {
  return (
    (metrics.fcp !== undefined && metrics.fcp > 1500) ||
    (metrics.lcp !== undefined && metrics.lcp > 2500) ||
    (metrics.cls !== undefined && metrics.cls > 0.1) ||
    (metrics.pageLoadTime !== undefined && metrics.pageLoadTime > 3500)
  );
}

/**
 * Get performance score (0-100)
 */
export function getPerformanceScore(metrics: PerformanceMetrics): number {
  let score = 100;
  
  if (metrics.fcp !== undefined) {
    if (metrics.fcp > 1500) score -= 20;
    else if (metrics.fcp > 1000) score -= 10;
  }
  
  if (metrics.lcp !== undefined) {
    if (metrics.lcp > 2500) score -= 20;
    else if (metrics.lcp > 1500) score -= 10;
  }
  
  if (metrics.cls !== undefined) {
    if (metrics.cls > 0.1) score -= 15;
    else if (metrics.cls > 0.05) score -= 5;
  }
  
  if (metrics.pageLoadTime !== undefined) {
    if (metrics.pageLoadTime > 3500) score -= 15;
    else if (metrics.pageLoadTime > 2000) score -= 5;
  }
  
  return Math.max(0, Math.min(100, score));
}
