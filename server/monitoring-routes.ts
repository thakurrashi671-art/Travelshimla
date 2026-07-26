/**
 * Monitoring API Routes
 * Provides endpoints for accessing monitoring and analytics data
 */

import { Router } from 'express';
import { chatPerformanceMonitor } from './monitoring/chat-performance';
import { analyticsTracker } from './monitoring/analytics';
import { performanceMonitor } from './monitoring/performance';
import { backupConfigManager } from './monitoring/backup-config';

const router = Router();

/**
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  const chatHealth = chatPerformanceMonitor.isHealthy();
  const perfHealth = performanceMonitor.isHealthy();

  res.json({
    status: chatHealth && perfHealth ? 'healthy' : 'degraded',
    chatApi: {
      healthy: chatHealth,
      stats: chatPerformanceMonitor.getStats(),
    },
    performance: {
      healthy: perfHealth,
      stats: performanceMonitor.getStats(),
    },
    timestamp: Date.now(),
  });
});

/**
 * Chat performance metrics endpoint
 */
router.get('/chat/performance', (req, res) => {
  const stats = chatPerformanceMonitor.getStats();
  const recentMetrics = chatPerformanceMonitor.getRecentMetrics(
    parseInt(req.query.minutes as string) || 5
  );

  res.json({
    stats,
    recentMetrics,
    timestamp: Date.now(),
  });
});

/**
 * Chat endpoint-specific performance
 */
router.get('/chat/performance/:endpoint', (req, res) => {
  const endpoint = req.params.endpoint;
  const stats = chatPerformanceMonitor.getEndpointStats(endpoint);

  res.json({
    endpoint,
    stats,
    timestamp: Date.now(),
  });
});

/**
 * Analytics engagement metrics endpoint
 */
router.get('/analytics/engagement', (req, res) => {
  const metrics = analyticsTracker.getEngagementMetrics();
  const chatStats = analyticsTracker.getChatStats();

  res.json({
    engagement: metrics,
    chat: chatStats,
    timestamp: Date.now(),
  });
});

/**
 * Page-specific analytics
 */
router.get('/analytics/page/:page', (req, res) => {
  const page = req.params.page;
  const stats = analyticsTracker.getPageStats(page);

  res.json({
    page,
    stats,
    timestamp: Date.now(),
  });
});

/**
 * Performance metrics endpoint
 */
router.get('/performance/metrics', (req, res) => {
  const stats = performanceMonitor.getStats();
  const recentMetrics = performanceMonitor.getRecentMetrics(
    parseInt(req.query.minutes as string) || 5
  );

  res.json({
    stats,
    recentMetrics,
    timestamp: Date.now(),
  });
});

/**
 * Performance by metric type
 */
router.get('/performance/metrics/:type', (req, res) => {
  const type = req.params.type as any;
  const validTypes = ['page_load', 'api_response', 'database_query', 'render_time'];

  if (!validTypes.includes(type)) {
    return res.status(400).json({ error: 'Invalid metric type' });
  }

  const stats = performanceMonitor.getMetricTypeStats(type);

  res.json({
    metricType: type,
    stats,
    timestamp: Date.now(),
  });
});

/**
 * Resource-specific performance
 */
router.get('/performance/resource/:resource', (req, res) => {
  const resource = req.params.resource;
  const stats = performanceMonitor.getResourceStats(resource);

  res.json({
    resource,
    stats,
    timestamp: Date.now(),
  });
});

/**
 * Backup configuration endpoints
 */
router.get('/backup/schedules', (req, res) => {
  const schedules = backupConfigManager.getSchedules();
  const statuses = backupConfigManager.getAllBackupStatuses();

  res.json({
    schedules,
    statuses,
    timestamp: Date.now(),
  });
});

router.get('/backup/status/:schedule', (req, res) => {
  const scheduleName = req.params.schedule;
  const status = backupConfigManager.getBackupStatus(scheduleName);

  if (!status) {
    return res.status(404).json({ error: 'Backup schedule not found' });
  }

  res.json({
    schedule: scheduleName,
    status,
    isOverdue: backupConfigManager.isBackupOverdue(scheduleName),
    timestamp: Date.now(),
  });
});

router.get('/backup/summary', (req, res) => {
  const summary = backupConfigManager.getBackupSummary();

  res.json({
    summary,
    timestamp: Date.now(),
  });
});

/**
 * Combined dashboard data
 */
router.get('/dashboard', (req, res) => {
  res.json({
    health: {
      chat: chatPerformanceMonitor.isHealthy(),
      performance: performanceMonitor.isHealthy(),
    },
    chat: chatPerformanceMonitor.getStats(),
    performance: performanceMonitor.getStats(),
    analytics: analyticsTracker.getEngagementMetrics(),
    chatStats: analyticsTracker.getChatStats(),
    backup: backupConfigManager.getBackupSummary(),
    timestamp: Date.now(),
  });
});

export default router;
