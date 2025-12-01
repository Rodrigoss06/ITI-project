# Deployment Guide

## Prerequisites

- Node.js 18+ installed
- Access to backend API
- Environment variables configured

## Environment Setup

### Required Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# API Configuration (REQUIRED)
NEXT_PUBLIC_API_BASE_URL=https://api.tu-dominio.com

# Optional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
\`\`\`

### Production Environment

For production deployment, ensure:
1. API endpoint is HTTPS
2. CORS is properly configured on backend
3. File upload limits are set appropriately
4. Rate limiting is enabled

## Build & Deploy

### Local Build

\`\`\`bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server
npm start
\`\`\`

### Vercel Deployment (Recommended)

1. Push code to GitHub/GitLab/Bitbucket
2. Import project in Vercel dashboard
3. Configure environment variables in Vercel project settings
4. Deploy

\`\`\`bash
# Or use Vercel CLI
npm install -g vercel
vercel --prod
\`\`\`

### Docker Deployment

\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
\`\`\`

Build and run:
\`\`\`bash
docker build -t mypimes-platform .
docker run -p 3000:3000 -e NEXT_PUBLIC_API_BASE_URL=https://api.example.com mypimes-platform
\`\`\`

### Static Export (Optional)

If your API supports it, you can export as static HTML:

\`\`\`bash
npm run build
# Generates static files in 'out' directory
\`\`\`

## Post-Deployment Checklist

- [ ] Verify API connection
- [ ] Test authentication flow
- [ ] Check file uploads
- [ ] Test protected routes
- [ ] Verify admin panel access
- [ ] Test video playback
- [ ] Check responsive design on mobile
- [ ] Verify SEO metadata
- [ ] Test error pages (404, 500)
- [ ] Monitor performance metrics

## Performance Optimization

### Recommended Settings

1. **Enable CDN**: Use Vercel Edge Network or Cloudflare
2. **Image Optimization**: Videos and images served through CDN
3. **Caching Strategy**: 
   - Static assets: 1 year
   - API responses: 30 seconds
   - User data: No cache

### Monitoring

Monitor these metrics:
- API response times
- Page load times
- Error rates
- User engagement
- Conversion rates

## Troubleshooting

### Common Issues

**Issue**: Authentication not working
- Check API base URL is correct
- Verify CORS settings on backend
- Check token storage in localStorage

**Issue**: File uploads failing
- Check file size limits
- Verify upload endpoint URL
- Check API CORS for multipart/form-data

**Issue**: Videos not playing
- Verify video URL is accessible
- Check CORS headers for video files
- Verify video format compatibility

## Scaling Considerations

For high traffic:
1. Use CDN for static assets
2. Implement Redis for session storage
3. Add database connection pooling
4. Use load balancer for API
5. Implement request queuing for investments

## Security Checklist

- [ ] HTTPS enabled
- [ ] API keys secured
- [ ] JWT tokens properly validated
- [ ] CORS restricted to known domains
- [ ] Rate limiting enabled
- [ ] Input validation on all forms
- [ ] SQL injection prevention
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented
- [ ] File upload validation
