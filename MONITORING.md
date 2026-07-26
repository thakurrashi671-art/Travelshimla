# Travel Shimla - Monitoring & Analytics Documentation

## Overview

The Travel Shimla website includes comprehensive monitoring, analytics, and performance tracking systems to ensure optimal user experience and system health.

## Monitoring Endpoints

All monitoring endpoints are available at `/api/monitoring/`

### Health Check

**Endpoint:** `GET /health`

Returns the overall health status of the system including chat API and performance metrics.

```json
{
  "status": "healthy",
  "chatApi": {
    "healthy": true,
    "stats": {
      "totalRequests": 150,
      "successfulRequests": 148,
      "failedRequests": 2,
      "averageResponseTime": 245,
      "maxResponseTime": 1200,
      "minResponseTime": 50,
      "errorRate": 1.33,
      "lastUpdated": 1690000000000
    }
  },
  "performance": {
    "healthy": true,
    "stats": {
      "averagePageLoadTime": 1200,
      "averageApiResponseTime": 300,
      "averageDatabaseQueryTime": 150,
      "averageRenderTime": 200,
      "p95ResponseTime": 800,
      "p99ResponseTime": 1500,
      "slowRequests": 5,
      "failedRequests": 0,
      "lastUpdated": 1690000000000
    }
  },
  "timestamp": 1690000000000
}
```

## Chat Performance Monitoring

### Overall Chat Stats

**Endpoint:** `GET /api/monitoring/chat/performance`

Returns overall chat API performance metrics.

**Query Parameters:**
- `minutes` (optional): Number of recent minutes to include (default: 5)

```json
{
  "stats": {
    "totalRequests": 500,
    "successfulRequests": 495,
    "failedRequests": 5,
    "averageResponseTime": 200,
    "maxResponseTime": 2000,
    "minResponseTime": 30,
    "errorRate": 1.0,
    "lastUpdated": 1690000000000
  },
  "recentMetrics": [
    {
      "timestamp": 1690000000000,
      "endpoint": "/api/chat/send",
      "responseTime": 150,
      "statusCode": 200,
      "success": true
    }
  ],
  "timestamp": 1690000000000
}
```

### Endpoint-Specific Performance

**Endpoint:** `GET /api/monitoring/chat/performance/:endpoint`

Returns performance stats for a specific chat endpoint.

**Example:** `GET /api/monitoring/chat/performance/send`

## Analytics & Engagement

### Engagement Metrics

**Endpoint:** `GET /api/monitoring/analytics/engagement`

Returns user engagement and chat usage statistics.

```json
{
  "engagement": {
    "totalPageViews": 5000,
    "uniqueUsers": 1200,
    "totalChatSessions": 450,
    "totalMessagesExchanged": 2300,
    "averageSessionDuration": 300000,
    "chatEngagementRate": 9.0,
    "mostVisitedPages": [
      { "page": "/", "count": 2500 },
      { "page": "/attraction/christ-church", "count": 800 },
      { "page": "/attraction/jakhoo-temple", "count": 700 }
    ],
    "lastUpdated": 1690000000000
  },
  "chat": {
    "totalChatOpens": 450,
    "totalMessages": 2300,
    "averageMessagesPerSession": 5.1,
    "quickRepliesUsed": 680
  },
  "timestamp": 1690000000000
}
```

### Page-Specific Analytics

**Endpoint:** `GET /api/monitoring/analytics/page/:page`

Returns analytics for a specific page.

**Example:** `GET /api/monitoring/analytics/page/christ-church`

```json
{
  "page": "christ-church",
  "stats": {
    "views": 800,
    "uniqueUsers": 650,
    "lastViewed": 1690000000000
  },
  "timestamp": 1690000000000
}
```

## Performance Monitoring

### Overall Performance Metrics

**Endpoint:** `GET /api/monitoring/performance/metrics`

Returns overall system performance metrics.

**Query Parameters:**
- `minutes` (optional): Number of recent minutes to include (default: 5)

```json
{
  "stats": {
    "averagePageLoadTime": 1200,
    "averageApiResponseTime": 300,
    "averageDatabaseQueryTime": 150,
    "averageRenderTime": 200,
    "p95ResponseTime": 800,
    "p99ResponseTime": 1500,
    "slowRequests": 5,
    "failedRequests": 0,
    "lastUpdated": 1690000000000
  },
  "recentMetrics": [...],
  "timestamp": 1690000000000
}
```

### Performance by Metric Type

**Endpoint:** `GET /api/monitoring/performance/metrics/:type`

Returns performance stats for a specific metric type.

**Valid Types:**
- `page_load` - Page load times
- `api_response` - API response times
- `database_query` - Database query times
- `render_time` - Component render times

```json
{
  "metricType": "api_response",
  "stats": {
    "count": 1500,
    "average": 300,
    "min": 50,
    "max": 2000,
    "p95": 800
  },
  "timestamp": 1690000000000
}
```

### Resource-Specific Performance

**Endpoint:** `GET /api/monitoring/performance/resource/:resource`

Returns performance stats for a specific resource.

**Example:** `GET /api/monitoring/performance/resource/chat-api`

## Backup Management

### Backup Schedules

**Endpoint:** `GET /api/monitoring/backup/schedules`

Returns all configured backup schedules and their statuses.

```json
{
  "schedules": [
    {
      "name": "Daily Backup",
      "frequency": "daily",
      "time": "02:00",
      "retention": 7,
      "enabled": true
    },
    {
      "name": "Weekly Backup",
      "frequency": "weekly",
      "time": "03:00",
      "retention": 30,
      "enabled": true
    },
    {
      "name": "Monthly Backup",
      "frequency": "monthly",
      "time": "04:00",
      "retention": 365,
      "enabled": true
    }
  ],
  "statuses": {
    "daily": {
      "lastBackupTime": 1689913200000,
      "nextBackupTime": 1689999600000,
      "backupCount": 45,
      "totalBackupSize": 5368709120,
      "lastBackupSuccess": true
    }
  },
  "timestamp": 1690000000000
}
```

### Backup Status

**Endpoint:** `GET /api/monitoring/backup/status/:schedule`

Returns status for a specific backup schedule.

**Example:** `GET /api/monitoring/backup/status/daily`

```json
{
  "schedule": "daily",
  "status": {
    "lastBackupTime": 1689913200000,
    "nextBackupTime": 1689999600000,
    "backupCount": 45,
    "totalBackupSize": 5368709120,
    "lastBackupSuccess": true
  },
  "isOverdue": false,
  "timestamp": 1690000000000
}
```

### Backup Summary

**Endpoint:** `GET /api/monitoring/backup/summary`

Returns overall backup statistics.

```json
{
  "summary": {
    "totalBackups": 135,
    "successfulBackups": 133,
    "failedBackups": 2,
    "totalBackupSize": 16106127360,
    "overdueBackups": 0
  },
  "timestamp": 1690000000000
}
```

## Combined Dashboard

**Endpoint:** `GET /api/monitoring/dashboard`

Returns comprehensive monitoring data for a dashboard.

```json
{
  "health": {
    "chat": true,
    "performance": true
  },
  "chat": {...},
  "performance": {...},
  "analytics": {...},
  "chatStats": {...},
  "backup": {...},
  "timestamp": 1690000000000
}
```

## Health Thresholds

The system is considered **healthy** when:

- **Chat API**: Error rate < 5% AND average response time < 2000ms
- **Performance**: Average API response < 500ms AND p95 response time < 2000ms
- **Backups**: No overdue backups AND success rate > 95%

## Monitoring Best Practices

1. **Regular Monitoring**: Check `/api/monitoring/health` every 5 minutes
2. **Alert Thresholds**: Set up alerts for:
   - Error rate > 5%
   - Average response time > 1000ms
   - Backup overdue > 24 hours
3. **Performance Tracking**: Review performance metrics daily
4. **Analytics Review**: Analyze user engagement weekly
5. **Backup Verification**: Test backup restoration monthly

## Integration Examples

### JavaScript/Node.js

```javascript
// Check system health
async function checkHealth() {
  const response = await fetch('/api/monitoring/health');
  const data = await response.json();
  console.log('System Status:', data.status);
}

// Get dashboard data
async function getDashboard() {
  const response = await fetch('/api/monitoring/dashboard');
  const data = await response.json();
  console.log('Dashboard:', data);
}
```

### Python

```python
import requests

# Check system health
response = requests.get('https://shimlaguide.click/api/monitoring/health')
data = response.json()
print(f"System Status: {data['status']}")

# Get performance metrics
response = requests.get('https://shimlaguide.click/api/monitoring/performance/metrics')
data = response.json()
print(f"Avg API Response Time: {data['stats']['averageApiResponseTime']}ms")
```

## Support & Troubleshooting

For monitoring issues or questions, contact the development team or refer to the main README documentation.
