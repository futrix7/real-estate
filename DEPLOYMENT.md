# Deployment Guide - LuxeHomes

## 🚀 Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy your Next.js application.

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

Your site will be live in minutes! 🎉

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 🌐 Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

## 🐳 Deploy with Docker

Create a `Dockerfile`:

```dockerfile
FROM node:20-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build the app
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t luxehomes .
docker run -p 3000:3000 luxehomes
```

## ☁️ Deploy to AWS

### Using AWS Amplify

1. Push code to GitHub
2. Go to AWS Amplify Console
3. Click "New app" → "Host web app"
4. Connect your repository
5. Build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
6. Deploy

### Using EC2

```bash
# SSH into your EC2 instance
ssh -i your-key.pem ubuntu@your-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone your repository
git clone your-repo-url
cd real-estate

# Install dependencies and build
npm install
npm run build

# Install PM2 for process management
sudo npm install -g pm2

# Start the app
pm2 start npm --name "luxehomes" -- start

# Make it start on boot
pm2 startup
pm2 save
```

## 🔧 Environment Variables

If you add environment variables later, create a `.env.local` file:

```env
# API Keys
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_key_here

# Email Service
EMAIL_SERVICE_API_KEY=your_key_here

# Database (if needed)
DATABASE_URL=your_database_url
```

Remember to add these in your deployment platform's settings!

## 🌍 Custom Domain

### Vercel
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Update your DNS records as instructed

### Netlify
1. Go to "Domain settings"
2. Click "Add custom domain"
3. Follow DNS configuration instructions

## 📊 Performance Optimization

Before deploying, ensure:

- ✅ Images are optimized (use WebP format)
- ✅ Enable compression in your hosting
- ✅ Use CDN for static assets
- ✅ Enable caching headers
- ✅ Monitor with analytics

## 🔒 Security Checklist

- [ ] Remove console.logs from production
- [ ] Set up HTTPS (automatic on Vercel/Netlify)
- [ ] Add security headers
- [ ] Implement rate limiting for forms
- [ ] Validate all user inputs
- [ ] Keep dependencies updated

## 📈 Post-Deployment

1. **Test Everything**
   - Check all pages load correctly
   - Test forms and interactions
   - Verify mobile responsiveness
   - Test on different browsers

2. **Set Up Analytics**
   - Google Analytics
   - Vercel Analytics
   - Hotjar for user behavior

3. **Monitor Performance**
   - Use Lighthouse for audits
   - Monitor Core Web Vitals
   - Set up error tracking (Sentry)

4. **SEO Setup**
   - Submit sitemap to Google
   - Set up Google Search Console
   - Add meta tags for social sharing
   - Create robots.txt

## 🆘 Troubleshooting

### Build Fails
- Check Node.js version (use v20+)
- Clear `.next` folder and rebuild
- Check for TypeScript errors

### Images Not Loading
- Verify image URLs are accessible
- Check Next.js image optimization settings
- Ensure images are in `public` folder or external URLs

### Slow Performance
- Optimize images
- Enable caching
- Use CDN for assets
- Minimize JavaScript bundles

## 📞 Support

Need help? Check:
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Support](https://vercel.com/support)
- [Next.js Discord](https://discord.gg/nextjs)

Happy deploying! 🚀
