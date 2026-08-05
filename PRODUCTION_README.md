# Travel Shimla - Production Deployment

## Quick Start

The Travel Shimla application is ready for production deployment. This guide covers everything needed to deploy and maintain the application in a production environment.

## Application Overview

**Travel Shimla** is a full-stack web application built with React 19, Node.js/Express, and MySQL. It provides a comprehensive platform for exploring Shimla's attractions, booking tours, managing itineraries, and sharing reviews.

### Key Features

- **Attraction Discovery**: Browse 50+ attractions with detailed information
- **Itinerary Planning**: Create and manage custom travel itineraries
- **Booking System**: Book tours and accommodations with payment processing
- **Review System**: Share and read reviews from other travelers
- **Weather Information**: Real-time weather and seasonal information
- **Notification System**: Multi-channel notifications for bookings and reminders
- **User Authentication**: Secure OAuth and email/password authentication
- **Payment Integration**: Stripe and PhonePe payment processing

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Tailwind CSS 4, TypeScript |
| Backend | Node.js, Express 4, tRPC 11 |
| Database | MySQL/TiDB with Drizzle ORM |
| Authentication | Manus OAuth, JWT |
| Payment | Stripe API |
| Storage | AWS S3 |
| Deployment | Manus Hosting |

## Deployment Architecture

```
┌─────────────────────────────────────────┐
│         Client (React + Vite)           │
│  - Single Page Application (SPA)        │
│  - Code splitting & lazy loading        │
│  - Performance optimized                │
└──────────────┬──────────────────────────┘
               │ HTTPS
┌──────────────▼──────────────────────────┐
│      API Gateway / Load Balancer        │
│  - Route /api/trpc → Backend            │
│  - Route / → Frontend                   │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      Express Server (Node.js)           │
│  - tRPC API endpoints                   │
│  - OAuth callback handler               │
│  - Webhook handlers (Stripe)            │
│  - File upload endpoints                │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│      Database (MySQL)                   │
│  - User & Auth data                     │
│  - Attractions & Itineraries            │
│  - Bookings & Payments                  │
│  - Reviews & Ratings                    │
│  - Notifications                        │
└─────────────────────────────────────────┘
```

## Deployment Process

### Step 1: Environment Setup

1. Copy `.env.production.example` to `.env.production`
2. Fill in all required environment variables
3. Verify all secrets are correct

### Step 2: Pre-Deployment Checks

```bash
# Run tests
pnpm test

# Build the application
pnpm build

# Verify no build errors
npm run build:analyze
```

### Step 3: Database Migration

```bash
# Run database migrations
pnpm db:push

# Verify database connection
pnpm db:verify
```

### Step 4: Deploy to Production

Using Manus Hosting:

1. Navigate to Management UI → Dashboard
2. Click "Publish" button
3. Select production environment
4. Confirm deployment
5. Monitor deployment logs

### Step 5: Post-Deployment Verification

```bash
# Check site health
curl -I https://yourdomain.com

# Verify API endpoints
curl https://yourdomain.com/api/trpc/auth.me

# Check performance metrics
# Open browser console and check Web Vitals
```

## Configuration

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | MySQL connection string | `mysql://user:pass@host/db` |
| `JWT_SECRET` | JWT signing secret | 32+ character random string |
| `VITE_APP_ID` | Manus OAuth app ID | From Manus dashboard |
| `STRIPE_SECRET_KEY` | Stripe secret key | `sk_live_...` |
| `GMAIL_USER` | Gmail address for emails | `noreply@example.com` |

### Optional Configuration

- **Redis**: For session caching and rate limiting
- **Sentry**: For error tracking and monitoring
- **Datadog**: For performance monitoring
- **CloudFlare**: For DDoS protection and CDN

## Monitoring & Maintenance

### Key Metrics to Monitor

- **Uptime**: Target 99.9%
- **API Response Time**: Target < 200ms
- **Error Rate**: Target < 0.1%
- **Database Query Time**: Target < 100ms
- **Page Load Time**: Target < 2s

### Daily Tasks

- Check error logs
- Monitor database performance
- Verify backup completion
- Review user feedback

### Weekly Tasks

- Analyze performance metrics
- Review security logs
- Check for dependency updates
- Verify backup integrity

### Monthly Tasks

- Performance optimization
- Security audit
- Capacity planning
- Feature planning

## Troubleshooting

### Common Issues

**High API Response Times**
- Check database query performance
- Verify connection pool settings
- Implement query caching

**Memory Leaks**
- Monitor Node.js heap usage
- Profile application
- Check for event listener leaks

**Database Connection Failures**
- Verify connection string
- Check database availability
- Review connection pool settings

**Static Asset Issues**
- Verify S3 configuration
- Check CDN settings
- Review asset paths

### Getting Help

- Check `.manus-logs/` for application logs
- Review error tracking dashboard
- Contact support: https://help.manus.im

## Security Best Practices

### Implemented Security Measures

- ✅ HTTPS/TLS encryption
- ✅ JWT-based authentication
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS protection (Content Security Policy)
- ✅ CSRF token validation
- ✅ Rate limiting on API endpoints
- ✅ Secure password hashing (bcrypt)
- ✅ Environment variable isolation

### Recommended Additional Measures

- Implement Web Application Firewall (WAF)
- Enable DDoS protection
- Set up API key rotation
- Configure security headers
- Enable audit logging
- Conduct regular penetration testing

## Scaling Strategy

### Horizontal Scaling

For increased traffic:
1. Add more server instances
2. Configure load balancer
3. Use database read replicas
4. Implement Redis caching

### Vertical Scaling

For increased load:
1. Upgrade server resources
2. Increase database capacity
3. Optimize database queries
4. Implement query result caching

## Backup & Recovery

### Backup Strategy

- **Database**: Daily automated backups (30-day retention)
- **Code**: Git repository with tags
- **Static Assets**: S3 with versioning
- **Configuration**: Secure environment variable backup

### Recovery Procedures

1. **Database Recovery**: Restore from latest backup
2. **Code Recovery**: Redeploy from git tag
3. **Asset Recovery**: Restore from S3 versioning
4. **Full Recovery**: Redeploy entire application

## Performance Optimization

### Implemented Optimizations

- Code splitting for faster initial load
- Image lazy loading and optimization
- Database query optimization with indexes
- API response caching with React Query
- CSS code splitting
- JavaScript minification and compression

### Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| First Contentful Paint | < 1.5s | ✅ |
| Largest Contentful Paint | < 2.5s | ✅ |
| Cumulative Layout Shift | < 0.1 | ✅ |
| Time to Interactive | < 3.5s | ✅ |
| Bundle Size | < 200KB | ✅ |

## Rollback Procedure

If issues occur after deployment:

1. **Identify Issue**: Check error logs and metrics
2. **Determine Root Cause**: Review recent changes
3. **Rollback**: Use version history in Management UI
4. **Verify**: Test all critical features
5. **Post-Mortem**: Document what went wrong

## Support & Documentation

### Available Resources

- **Deployment Guide**: See `DEPLOYMENT_GUIDE.md`
- **Performance Guide**: See `PERFORMANCE_OPTIMIZATIONS.md`
- **API Documentation**: See `server/routers.ts`
- **Database Schema**: See `drizzle/schema.ts`

### Getting Help

- **Manus Support**: https://help.manus.im
- **GitHub Issues**: Create issue in repository
- **Email Support**: support@example.com

## Success Criteria

Your deployment is successful when:

- ✅ All pages load without errors
- ✅ User authentication works correctly
- ✅ Booking system functions properly
- ✅ Payments process successfully
- ✅ Notifications are delivered
- ✅ Performance metrics are within targets
- ✅ No error logs in console
- ✅ All tests pass

## Next Steps

1. **Monitor**: Watch metrics for first 24 hours
2. **Optimize**: Fine-tune based on real usage
3. **Scale**: Add resources as needed
4. **Improve**: Implement user feedback
5. **Maintain**: Keep dependencies updated

---

**Deployment Date**: [To be filled]
**Version**: [To be filled]
**Status**: Ready for Production
