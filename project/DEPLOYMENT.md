# Deployment Guide

This guide covers deploying your gesture recognition app to production.

## Prerequisites

- Completed database setup (see DATABASE_SETUP.md)
- Application builds successfully (`npm run build`)
- Supabase project configured

## Option 1: Deploy to Netlify (Recommended)

Netlify offers free hosting with automatic HTTPS (required for camera access).

### Steps

1. **Build the Application**
   ```bash
   npm run build
   ```

2. **Install Netlify CLI** (if not already installed)
   ```bash
   npm install -g netlify-cli
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

4. **Follow Prompts**
   - Authorize with Netlify
   - Choose "Create & configure a new site"
   - Build directory: `dist`

5. **Configure Environment Variables**

   After deployment, go to Netlify dashboard:
   - Site settings → Environment variables
   - Add these variables:
     - `VITE_SUPABASE_URL`: Your Supabase URL
     - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key

6. **Redeploy**
   ```bash
   netlify deploy --prod
   ```

Your app is now live with HTTPS!

## Option 2: Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Add Environment Variables**
   - Go to Vercel dashboard
   - Project settings → Environment Variables
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
   - Redeploy

## Option 3: Self-Hosted (VPS/Cloud)

### Requirements
- Node.js 18+ installed
- Nginx or Apache web server
- SSL certificate (Let's Encrypt)

### Steps

1. **Build Application**
   ```bash
   npm run build
   ```

2. **Copy `dist` folder to server**
   ```bash
   scp -r dist/* user@your-server:/var/www/gesture-app/
   ```

3. **Configure Web Server**

   Nginx example:
   ```nginx
   server {
       listen 443 ssl http2;
       server_name your-domain.com;

       ssl_certificate /path/to/cert.pem;
       ssl_certificate_key /path/to/key.pem;

       root /var/www/gesture-app;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. **Restart Web Server**
   ```bash
   sudo systemctl restart nginx
   ```

## Option 4: Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine AS build
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=build /app/dist /usr/share/nginx/html
   COPY nginx.conf /etc/nginx/conf.d/default.conf
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Create nginx.conf**
   ```nginx
   server {
       listen 80;
       location / {
           root /usr/share/nginx/html;
           index index.html;
           try_files $uri $uri/ /index.html;
       }
   }
   ```

3. **Build and Run**
   ```bash
   docker build -t gesture-app .
   docker run -p 80:80 gesture-app
   ```

## Post-Deployment Checklist

### Required
- ✅ HTTPS enabled (required for camera access)
- ✅ Environment variables configured
- ✅ Database migration completed
- ✅ Application loads without errors

### Recommended
- ✅ Custom domain configured
- ✅ Supabase rate limits configured
- ✅ Error tracking setup (Sentry, LogRocket, etc.)
- ✅ Analytics configured (Google Analytics, Plausible, etc.)

## Supabase Configuration

### Authentication Settings

1. Go to Supabase Dashboard → Authentication → URL Configuration

2. Add your production URL to:
   - Site URL: `https://your-domain.com`
   - Redirect URLs: `https://your-domain.com/**`

### Database Optimization

For production, consider:

1. **Connection Pooling**
   - Enable in Supabase dashboard
   - Improves performance under load

2. **Indexes** (already created in migration)
   - `idx_recognition_logs_user_id`
   - `idx_recognition_logs_detected_at`
   - `idx_gesture_types_active`

3. **Row Level Security** (already configured)
   - All tables have RLS enabled
   - Policies restrict access appropriately

## Performance Optimization

### Frontend

1. **Enable Gzip Compression**
   - Configure in web server
   - Reduces bundle size by ~70%

2. **CDN Configuration**
   - Serve static assets via CDN
   - Reduces latency globally

3. **Cache Headers**
   ```nginx
   location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
       expires 1y;
       add_header Cache-Control "public, immutable";
   }
   ```

### Backend

1. **Supabase Region**
   - Choose region closest to users
   - Reduces database latency

2. **Connection Limits**
   - Monitor connection usage
   - Adjust pooler settings if needed

## Monitoring

### Application Monitoring

Set up monitoring for:
- Page load times
- Error rates
- User sessions
- Camera access success rate

### Database Monitoring

Monitor in Supabase dashboard:
- Query performance
- Connection pool usage
- Storage usage
- API request counts

## Security Best Practices

### Production Checklist

1. **Environment Variables**
   - Never commit `.env` to Git
   - Use platform-specific variable management
   - Rotate keys periodically

2. **HTTPS Enforcement**
   - Redirect HTTP to HTTPS
   - Use HSTS headers
   - Configure SSL certificates

3. **Rate Limiting**
   - Configure in Supabase
   - Prevents abuse
   - Protects against DoS

4. **Content Security Policy**
   ```html
   <meta http-equiv="Content-Security-Policy"
         content="default-src 'self';
                  connect-src 'self' https://*.supabase.co;
                  media-src 'self';
                  script-src 'self' 'unsafe-inline';">
   ```

## Scaling Considerations

### As Your App Grows

1. **Database**
   - Upgrade Supabase plan for more connections
   - Consider read replicas for heavy read workloads
   - Archive old recognition logs

2. **Frontend**
   - Use CDN for static assets
   - Implement lazy loading
   - Code splitting for faster initial load

3. **Monitoring**
   - Set up alerts for errors
   - Track performance metrics
   - Monitor user engagement

## Backup Strategy

### Database Backups

Supabase automatically backs up your database:
- Point-in-time recovery available
- Daily backups retained based on plan
- Manual backups available via CLI

### Application Code

- Keep Git repository up to date
- Tag production releases
- Document deployment process

## Troubleshooting Production Issues

### Common Issues

**Camera not working**
- Ensure HTTPS is enabled
- Check browser console for permission errors
- Verify domain in Supabase allowed origins

**Authentication failures**
- Verify redirect URLs in Supabase
- Check environment variables
- Review browser console for errors

**Database connection errors**
- Check Supabase status page
- Verify connection limits not exceeded
- Review RLS policies

**Slow performance**
- Check network latency
- Review database query performance
- Enable compression and caching

## Support and Maintenance

### Regular Tasks

1. **Weekly**
   - Review error logs
   - Check performance metrics
   - Monitor user feedback

2. **Monthly**
   - Update dependencies
   - Review security advisories
   - Analyze usage patterns

3. **Quarterly**
   - Database cleanup (old logs)
   - Performance optimization
   - Feature updates

## Rollback Procedure

If deployment fails:

1. **Netlify/Vercel**
   - Use dashboard to rollback to previous deployment
   - One-click rollback available

2. **Self-Hosted**
   - Keep previous build in backup folder
   - Replace current deployment with backup
   - Restart web server

3. **Database**
   - Use Supabase point-in-time recovery
   - Restore from most recent backup

## Success Metrics

Track these metrics post-deployment:

- User signups per day
- Average session duration
- Gesture recognition accuracy
- Camera access success rate
- Error rate
- Page load times

---

Your gesture recognition app is now ready for production! 🚀
