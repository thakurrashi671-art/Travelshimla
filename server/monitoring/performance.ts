/**
 * Performance Monitoring Module
 * Tracks page load times, API response times, and overall system performance
 */

interface PerformanceMetric {
  timestamp: number;
  metricType: 'page_load' | 'api_response' | 'database_query' | 'render_time';
  duration: number;
  resource?: string;
  success: boolean;
  error?: string;
}

interface PerformanceStats {
  averagePageLoadTime: number;
  averageApiResponseTime: number;
  averageDatabaseQueryTime: number;
  averageRenderTime: number;
  p95ResponseTime: number;
  p99ResponseTime: number;
  slowRequests: number;
  failedRequests: number;
  lastUpdated: number;
}

class PerformanceMonitor {
  private metrics: PerformanceMetric[] = [];
  private readonly maxMetricsSize = 10000;
  private readonly slowThreshold = 1000; // 1 second

  /**
   * Record a performance metric
   */
  recordMetric(
    metricType: PerformanceMetric['metricType'],
    duration: number,
    success: boolean,
    resource?: string,
    error?: string
  ): void {
    const metric: PerformanceMetric = {
      timestamp: Date.now(),
      metricType,
      duration,
      resource,
      success,
      error,
    };

    this.metrics.push(metric);

    if (this.metrics.length > this.maxMetricsSize) {
      this.metrics = this.metrics.slice(-this.maxMetricsSize);
    }

    // Log slow requests
    if (duration > this.slowThreshold) {
      console.warn(
        `[Performance] Slow ${metricType} detected: ${resource || 'unknown'} took ${duration}ms`
      );
    }

    // Log errors
    if (!success) {
      console.error(`[Performance] Error in ${metricType}: ${error || 'Unknown error'}`);
    }
  }

  /**
   * Get performance statistics
   */
  getStats(): PerformanceStats {
    if (this.metrics.length === 0) {
      return {
        averagePageLoadTime: 0,
        averageApiResponseTime: 0,
        averageDatabaseQueryTime: 0,
        averageRenderTime: 0,
        p95ResponseTime: 0,
        p99ResponseTime: 0,
        slowRequests: 0,
        failedRequests: 0,
        lastUpdated: Date.now(),
      };
    }

    const pageLoadMetrics = this.metrics.filter((m) => m.metricType === 'page_load');
    const apiMetrics = this.metrics.filter((m) => m.metricType === 'api_response');
    const dbMetrics = this.metrics.filter((m) => m.metricType === 'database_query');
    const renderMetrics = this.metrics.filter((m) => m.metricType === 'render_time');

    const allDurations = this.metrics.map((m) => m.duration).sort((a, b) => a - b);
    const slowRequests = this.metrics.filter((m) => m.duration > this.slowThreshold).length;
    const failedRequests = this.metrics.filter((m) => !m.success).length;

    const calculateAverage = (metrics: PerformanceMetric[]): number => {
      if (metrics.length === 0) return 0;
      return metrics.reduce((sum, m) => sum + m.duration, 0) / metrics.length;
    };

    const calculatePercentile = (percentile: number): number => {
      const index = Math.ceil((percentile / 100) * allDurations.length) - 1;
      return allDurations[Math.max(0, index)] || 0;
    };

    return {
      averagePageLoadTime: calculateAverage(pageLoadMetrics),
      averageApiResponseTime: calculateAverage(apiMetrics),
      averageDatabaseQueryTime: calculateAverage(dbMetrics),
      averageRenderTime: calculateAverage(renderMetrics),
      p95ResponseTime: calculatePercentile(95),
      p99ResponseTime: calculatePercentile(99),
      slowRequests,
      failedRequests,
      lastUpdated: Date.now(),
    };
  }

  /**
   * Get stats for a specific metric type
   */
  getMetricTypeStats(metricType: PerformanceMetric['metricType']): {
    count: number;
    average: number;
    min: number;
    max: number;
    p95: number;
  } {
    const typeMetrics = this.metrics.filter((m) => m.metricType === metricType);

    if (typeMetrics.length === 0) {
      return { count: 0, average: 0, min: 0, max: 0, p95: 0 };
    }

    const durations = typeMetrics.map((m) => m.duration).sort((a, b) => a - b);
    const average = durations.reduce((a, b) => a + b, 0) / durations.length;
    const p95Index = Math.ceil((95 / 100) * durations.length) - 1;

    return {
      count: typeMetrics.length,
      average,
      min: Math.min(...durations),
      max: Math.max(...durations),
      p95: durations[Math.max(0, p95Index)] || 0,
    };
  }

  /**
   * Get resource-specific stats
   */
  getResourceStats(resource: string): {
    count: number;
    average: number;
    slowCount: number;
    errorCount: number;
  } {
    const resourceMetrics = this.metrics.filter((m) => m.resource === resource);

    if (resourceMetrics.length === 0) {
      return { count: 0, average: 0, slowCount: 0, errorCount: 0 };
    }

    const durations = resourceMetrics.map((m) => m.duration);
    const average = durations.reduce((a, b) => a + b, 0) / durations.length;
    const slowCount = resourceMetrics.filter((m) => m.duration > this.slowThreshold).length;
    const errorCount = resourceMetrics.filter((m) => !m.success).length;

    return {
      count: resourceMetrics.length,
      average,
      slowCount,
      errorCount,
    };
  }

  /**
   * Get recent metrics (last N minutes)
   */
  getRecentMetrics(minutes: number = 5): PerformanceMetric[] {
    const cutoffTime = Date.now() - minutes * 60 * 1000;
    return this.metrics.filter((m) => m.timestamp >= cutoffTime);
  }

  /**
   * Check if performance is healthy
   */
  isHealthy(): boolean {
    const stats = this.getStats();
    // Healthy if average API response < 500ms and p95 < 2000ms
    return stats.averageApiResponseTime < 500 && stats.p95ResponseTime < 2000;
  }

  /**
   * Clear all metrics
   */
  clearMetrics(): void {
    this.metrics = [];
  }
}

// Export singleton instance
export const performanceMonitor = new PerformanceMonitor();
