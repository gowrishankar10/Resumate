# 🚀 ResuMate - Deployment Guide

## 📋 Pre-Deployment Checklist

### 1. Environment Variables
Create a `.env.production` file with:
```env
# Database
DATABASE_URL=your_mongodb_connection_string

# NextAuth
NEXTAUTH_SECRET=your_secret_key_here
NEXTAUTH_URL=https://your-domain.com

# Optional: Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Optional: OpenAI (if enabling AI features)
OPENAI_API_KEY=your_openai_key
```

### 2. Build Test
```bash
npm run build
npm run start  # Test production build locally
```

### 3. Database Setup
- Ensure MongoDB is accessible from your deployment platform
- Run migrations: `npx prisma generate && npx prisma db push`
- Create admin user: `node scripts/create-admin.js`

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- ✅ Zero-config deployment
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Built-in CI/CD
- ✅ Free tier available
- ✅ Perfect for Next.js

**Steps:**
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

**Vercel Configuration:**
```json
// vercel.json (optional)
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["iad1"]
}
```

**Environment Variables in Vercel:**
- Go to Project Settings → Environment Variables
- Add all variables from `.env.production`

---

### Option 2: Railway

**Why Railway?**
- ✅ Simple deployment
- ✅ MongoDB addon available
- ✅ Automatic deployments
- ✅ Free tier with $5 credit

**Steps:**
1. Go to [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Add MongoDB service
4. Add environment variables
5. Deploy!

**Railway Configuration:**
```toml
# railway.toml
[build]
builder = "NIXPACKS"

[deploy]
startCommand = "npm start"
healthcheckPath = "/"
healthcheckTimeout = 100
```

---

### Option 3: Render

**Why Render?**
- ✅ Free tier available
- ✅ Auto-deploy from Git
- ✅ MongoDB support
- ✅ SSL included

**Steps:**
1. Go to [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repo
4. Configure:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. Add environment variables
6. Deploy!

---

### Option 4: DigitalOcean App Platform

**Why DigitalOcean?**
- ✅ Simple pricing
- ✅ MongoDB managed database
- ✅ Auto-scaling
- ✅ $200 credit for new users

**Steps:**
1. Go to [cloud.digitalocean.com](https://cloud.digitalocean.com)
2. Create App → GitHub
3. Select repository
4. Configure:
   - Build Command: `npm run build`
   - Run Command: `npm start`
5. Add MongoDB database
6. Add environment variables
7. Deploy!

---

### Option 5: AWS (Advanced)

**Services Needed:**
- **EC2** or **Elastic Beanstalk** (App hosting)
- **RDS** or **DocumentDB** (MongoDB alternative)
- **Route 53** (Domain)
- **CloudFront** (CDN)
- **S3** (Static assets)

**Steps:**
1. Build Docker image:
```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

2. Deploy to Elastic Beanstalk or ECS
3. Configure MongoDB Atlas
4. Set up environment variables

---

### Option 6: Docker + Any Platform

**Dockerfile:**
```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

**Deploy to:**
- Docker Hub → Any platform
- Google Cloud Run
- Azure Container Instances
- Fly.io
- Heroku (with Docker)

---

## 🔧 Next.js Production Configuration

### Update `next.config.js`:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // For Docker
  images: {
    domains: ['your-domain.com'],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
}

module.exports = nextConfig
```

---

## 📊 Database Options

### 1. MongoDB Atlas (Recommended)
- ✅ Free tier (512MB)
- ✅ Global clusters
- ✅ Automatic backups
- ✅ Easy scaling

**Setup:**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Whitelist deployment IP (or 0.0.0.0/0 for all)
5. Update `DATABASE_URL`

### 2. Railway MongoDB
- Included with Railway deployment
- Automatic setup

### 3. Self-Hosted MongoDB
- Requires server management
- More control, more maintenance

---

## 🔐 Security Checklist

- [ ] Change `NEXTAUTH_SECRET` to strong random string
- [ ] Use HTTPS only (automatic on most platforms)
- [ ] Set secure cookie settings
- [ ] Enable CORS properly
- [ ] Use environment variables (never commit secrets)
- [ ] Set up rate limiting
- [ ] Enable MongoDB authentication
- [ ] Use strong admin password
- [ ] Enable MongoDB IP whitelist
- [ ] Set up monitoring/alerts

---

## 📈 Post-Deployment

### 1. Test All Features
- [ ] User signup/login
- [ ] Resume creation
- [ ] PDF download
- [ ] Admin panel
- [ ] All templates
- [ ] Color customization

### 2. Set Up Monitoring
- **Vercel Analytics** (if using Vercel)
- **Sentry** (error tracking)
- **Uptime Robot** (uptime monitoring)
- **Google Analytics** (user analytics)

### 3. Performance Optimization
- Enable Next.js Image Optimization
- Set up CDN caching
- Optimize database queries
- Enable compression

### 4. SEO Setup
- Add sitemap.xml
- Add robots.txt
- Set up Google Search Console
- Add meta tags

---

## 🎯 Recommended Deployment Stack

**For Quick Launch:**
1. **Vercel** (Frontend/Backend)
2. **MongoDB Atlas** (Database)
3. **Vercel Analytics** (Monitoring)

**For Production Scale:**
1. **Vercel** or **Cloudflare Pages** (Frontend)
2. **Railway** or **Render** (Backend API)
3. **MongoDB Atlas** (Database)
4. **Cloudflare** (CDN/DDoS protection)
5. **Sentry** (Error tracking)

---

## 💡 Deployment Features to Add

### 1. CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npm run test  # Add tests
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
```

### 2. Health Check Endpoint
```typescript
// app/api/health/route.ts
export async function GET() {
  try {
    await prisma.$connect();
    return Response.json({ 
      status: 'healthy',
      database: 'connected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return Response.json({ 
      status: 'unhealthy',
      error: error.message 
    }, { status: 500 });
  }
}
```

### 3. Database Backup Script
```javascript
// scripts/backup-db.js
// Automated daily backups
```

### 4. Error Tracking
```typescript
// lib/sentry.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

### 5. Analytics
- Google Analytics
- Vercel Analytics
- Custom dashboard

---

## 🚀 Quick Deploy Commands

### Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Railway CLI
```bash
npm i -g @railway/cli
railway login
railway up
```

### Docker
```bash
docker build -t resumate .
docker run -p 3000:3000 resumate
```

---

## 📝 Environment Variables Template

```env
# Production .env
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/resumate?retryWrites=true&w=majority
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32
NEXTAUTH_URL=https://your-domain.com
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
OPENAI_API_KEY=sk-... (optional)
```

---

## ✅ Final Checklist

Before going live:
- [ ] All environment variables set
- [ ] Database connected and tested
- [ ] Admin user created
- [ ] Build succeeds (`npm run build`)
- [ ] All features tested
- [ ] Error tracking set up
- [ ] Monitoring configured
- [ ] Domain configured
- [ ] SSL certificate active
- [ ] Backup strategy in place

---

## 🎉 You're Ready to Deploy!

Choose the platform that best fits your needs:
- **Quick & Easy**: Vercel
- **Budget-Friendly**: Railway or Render
- **Enterprise**: AWS or DigitalOcean
- **Flexible**: Docker (anywhere)

**Recommended for ResuMate: Vercel + MongoDB Atlas** 🚀

