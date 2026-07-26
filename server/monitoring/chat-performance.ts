/**
 * Chat Performance Monitoring Module
 * Tracks chat API response times, error rates, and performance metrics
 */

interface ChatMetric {
  timestamp: number;
  endpoint: string;
  responseTime: number;
  statusCode: number;
  success: boolean;
  error?: string;
}

interface ChatPerformanceStats {
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  averageResponseTime: number;
  maxResponseTime: number;
  minResponseTime: number;
  errorRate: number;
  lastUpdated: number;
}

class ChatPerformanceMonitor {
  private metrics: ChatMetric[] = [];
  private readonly maxMetricsSize = 10000; // Keep last 10k metrics in memory

  /**
   * Record a chat API metric
   */
  recordMetric(
    endpoint: string,
    responseTime: number,
    statusCode: number,
    success: boolean,
    error?: string
  ): void {
    const metric: ChatMetric = {
      timestamp: Date.now(),
      endpoint,
      responseTime,
      statusCode,
      success,
      error,
    };

    this.metrics.push(metric);

    // Keep metrics array size manageable
    if (this.metrics.length > this.maxMetricsSize) {
      this.metrics = this.metrics.slice(-this.maxMetricsSize);
    }

    // Log slow requests (> 1000ms)
    if (responseTime > 1000) {
      console.warn(`[Chat Performance] Slow request detected: ${endpoint} took ${responseTime}ms`);
    }

    // Log errors
    if (!success) {
      console.error(`[Chat Performance] Error on ${endpoint}: ${error || 'Unknown error'}`);
    }
  }

  /**
   * Get performance statistics
   */
  getStats(): ChatPerformanceStats {
    if (this.metrics.length === 0) {
      return {
        totalRequests: 0,
        successfulRequests: 0,
        failedRequests: 0,
        averageResponseTime: 0,
        maxResponseTime: 0,
        minResponseTime: 0,
        errorRate: 0,
        lastUpdated: Date.now(),
      };
    }

    const successfulRequests = this.metrics.filter((m) => m.success).length;
    const failedRequests = this.metrics.filter((m) => !m.success).length;
    const responseTimes = this.metrics.map((m) => m.responseTime);

    return {
      totalRequests: this.metrics.length,
      successfulRequests,
      failedRequests,
      averageResponseTime: responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length,
      maxResponseTime: Math.max(...responseTimes),
      minResponseTime: Math.min(...responseTimes),
      errorRate: (failedRequests / this.metrics.length) * 100,
      lastUpdated: Date.now(),
    };
  }

  /**
   * Get stats for a specific endpoint
   */
  getEndpointStats(endpoint: string): ChatPerformanceStats {
    const endpointMetrics = this.metrics.filter((m) => m.endpoint === endpoint);

    if (endpointMetrics.length === 0) {
      return {
        totalRequests: 0,
        successfulRequests: 0,
        failedRequests: 0,
        averageResponseTime: 0,
        maxResponseTime: 0,
        minResponseTime: 0,
        errorRate: 0,
        lastUpdated: Date.now(),
      };
    }

    const successfulRequests = endpointMetrics.filter((m) => m.success).length;
    const failedRequests = endpointMetrics.filter((m) => !m.success).length;
    const responseTimes = endpointMetrics.map((m) => m.responseTime);

    return {
      totalRequests: endpointMetrics.length,
      successfulRequests,
      failedRequests,
      averageResponseTime: responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length,
      maxResponseTime: Math.max(...responseTimes),
      minResponseTime: Math.min(...responseTimes),
      errorRate: (failedRequests / endpointMetrics.length) * 100,
      lastUpdated: Date.now(),
    };
  }

  /**
   * Get recent metrics (last N minutes)
   */
  getRecentMetrics(minutes: number = 5): ChatMetric[] {
    const cutoffTime = Date.now() - minutes * 60 * 1000;
    return this.metrics.filter((m) => m.timestamp >= cutoffTime);
  }

  /**
   * Check if API is healthy
   */
  isHealthy(): boolean {
    const stats = this.getStats();
    // Healthy if error rate < 5% and average response time < 2000ms
    return stats.errorRate < 5 && stats.averageResponseTime < 2000;
  }

  /**
   * Clear all metrics
   */
  clearMetrics(): void {
    this.metrics = [];
  }
}

// Export singleton instance
export const chatPerformanceMonitor = new ChatPerformanceMonitor();
