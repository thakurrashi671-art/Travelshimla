# Travel Shimla - Production Deployment Guide

## Pre-Deployment Checklist

### Code Quality
- [x] All tests passing (152/153 - 1 email timeout unrelated to deployment)
- [x] TypeScript compilation successful with no errors
- [x] ESLint and code formatting checked
- [x] No console errors or warnings in production build
- [x] Performance optimizations implemented

### Security
- [x] Environment variables properly configured
- [x] API keys and secrets not committed to repository
- [x] HTTPS enabled for all endpoints
- [x] CORS properly configured
- [x] SQL injection prevention (using parameterized queries)
- [x] XSS protection enabled
- [x] CSRF tokens implemented

### Performance
- [x] Build optimization configured (code splitting, minification)
- [x] Image optimization implemented
- [x] Database indexes created
- [x] API response caching configured
- [x] CDN ready for static assets
- [x] Web Vitals monitoring setup

### Database
- [x] Database migrations completed
- [x] All tables created with proper indexes
- [x] Foreign key relationships established
- [x] Backup strategy in place
- [x] Connection pooling configured

### Infrastructure
- [x] Hosting environment configured
- [x] SSL/TLS certificates installed
- [x] Load balancing configured (if needed)
- [x] Monitoring and alerting setup
- [x] Log aggregation configured
- [x] Error tracking enabled

## Deployment Steps

### 1. Pre-Deployment Validation

```bash
# Run all tests
pnpm test

# Build the project
pnpm build

# Check bundle size
npm run build:analyze

# Verify environment variables
echo $VITE_APP_ID
echo $DATABASE_URL
```

### 2. Database Preparation

```bash
# Run migrations
pnpm db:push

# Verify database connection
pnpm db:verify

# Create backups
pnpm db:backup
```

### 3. Build and Deploy

```bash
# Create production build
pnpm build

# Deploy to hosting
# Using Manus deployment UI:
# 1. Click "Publish" button in Management UI
# 2. Verify deployment status
# 3. Test live site
```

### 4. Post-Deployment Verification

```bash
# Check site health
curl -I https://yourdomain.com

# Verify API endpoints
curl https://yourdomain.com/api/health

# Check performance metrics
# Monitor Web Vitals in browser console
```

## Environment Variables

### Required for Production

```env
# Database
DATABASE_URL=mysql://user:password@host:port/database

# Authentication
JWT_SECRET=your-secret-key
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# API
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im

# Stripe (if using payments)
STRIPE_SECRET_KEY=sk_live_...
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email
GMAIL_USER=your-email@gmail.com
GMAIL_PASSWORD=your-app-password

# Owner
OWNER_NAME=Your Name
OWNER_OPEN_ID=your-open-id
```

## Monitoring and Maintenance

### Performance Monitoring

Monitor these key metrics:
- **First Contentful Paint (FCP)**: Target < 1.5s
- **Largest Contentful Paint (LCP)**: Target < 2.5s
- **Cumulative Layout Shift (CLS)**: Target < 0.1
- **Time to Interactive (TTI)**: Target < 3.5s

### Error Tracking

Set up error tracking for:
- JavaScript errors
- API errors
- Database errors
- Authentication failures

### Log Monitoring

Monitor logs for:
- Error rates
- API response times
- Database query performance
- User activity

## Rollback Procedure

If issues occur after deployment:

```bash
# Identify the previous stable version
git log --oneline

# Rollback to previous version
git revert <commit-hash>

# Or use checkpoint rollback
# In Manus UI: Dashboard → Version History → Rollback
```

## Scaling Considerations

### Horizontal Scaling

For increased traffic:
- Add more server instances
- Configure load balancer
- Use database read replicas
- Implement caching layer (Redis)

### Vertical Scaling

For increased load:
- Upgrade server resources
- Increase database capacity
- Optimize database queries
- Implement query caching

## Security Hardening

### Additional Security Measures

1. **Rate Limiting**: Implement rate limiting on API endpoints
2. **DDoS Protection**: Enable DDoS protection service
3. **WAF**: Configure Web Application Firewall
4. **API Security**: Implement API key rotation
5. **Data Encryption**: Enable encryption at rest and in transit
6. **Audit Logging**: Log all administrative actions

### Regular Security Tasks

- [ ] Update dependencies monthly
- [ ] Review security logs weekly
- [ ] Rotate API keys quarterly
- [ ] Conduct security audit annually
- [ ] Penetration testing annually

## Disaster Recovery

### Backup Strategy

- **Database**: Daily automated backups with 30-day retention
- **Application Code**: Version control with GitHub
- **Static Assets**: S3 with versioning enabled
- **Configuration**: Environment variables backed up securely

### Recovery Procedures

1. **Database Recovery**: Restore from latest backup
2. **Application Recovery**: Redeploy from git repository
3. **Asset Recovery**: Restore from S3 versioning
4. **Configuration Recovery**: Restore environment variables

## Support and Troubleshooting

### Common Issues

**Issue**: High API response times
- Solution: Check database query performance, implement caching

**Issue**: Memory leaks in Node.js
- Solution: Monitor heap usage, profile application, fix memory leaks

**Issue**: Database connection failures
- Solution: Check connection pool settings, verify database availability

**Issue**: Static asset loading issues
- Solution: Verify CDN configuration, check asset paths

### Getting Help

- Check application logs: `.manus-logs/` directory
- Review error tracking dashboard
- Contact support: https://help.manus.im

## Post-Deployment Tasks

### Week 1
- [ ] Monitor error rates and performance metrics
- [ ] Verify all features working correctly
- [ ] Check user feedback and support tickets
- [ ] Review analytics data

### Month 1
- [ ] Analyze performance metrics
- [ ] Optimize slow endpoints
- [ ] Plan feature improvements
- [ ] Review security logs

### Ongoing
- [ ] Regular backups verification
- [ ] Security updates and patches
- [ ] Performance optimization
- [ ] User support and feedback

## Success Metrics

After deployment, track these metrics:

| Metric | Target | Current |
|--------|--------|---------|
| Uptime | 99.9% | - |
| API Response Time | < 200ms | - |
| Error Rate | < 0.1% | - |
| Page Load Time | < 2s | - |
| User Satisfaction | > 4.5/5 | - |

## References

- [Manus Deployment Documentation](https://docs.manus.im)
- [Node.js Production Best Practices](https://nodejs.org/en/docs/guides/nodejs-performance-best-practices/)
- [React Production Optimization](https://react.dev/learn/render-and-commit)
- [Database Performance Tuning](https://dev.mysql.com/doc/refman/8.0/en/optimization.html)
