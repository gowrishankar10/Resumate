# 🚀 Complete Deployment Setup Guide - ResuMate

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:
- [ ] GitHub account
- [ ] MongoDB Atlas account (or MongoDB database)
- [ ] Domain name (optional, for production)
- [ ] All environment variables ready

---

## 🎯 Step-by-Step Deployment Process

### STEP 1: Prepare Your Code

#### 1.1 Final Code Review
```bash
# Check for any uncommitted changes
git status

# Review all files
git diff

# Commit all changes
git add .
git commit -m "Ready for deployment"
```

#### 1.2 Push to GitHub
```bash
# If you haven't created a repository yet
git init
git remote add origin https://github.com/yourusername/resumate.git
git branch -M main
git push -u origin main

# Or if repository exists
git push origin main
```

---

### STEP 2: Set Up MongoDB Database

#### 2.1 Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free"
3. Sign up with email or Google
4. Verify your email

#### 2.2 Create Cluster
1. Click "Build a Database"
2. Choose **FREE** tier (M0)
3. Select cloud provider (AWS recommended)
4. Choose region closest to you
5. Name your cluster (e.g., "ResuMate")
6. Click "Create"

#### 2.3 Create Database User
1. Go to "Database Access" → "Add New Database User"
2. Authentication Method: Password
3. Username: `resumate_admin` (or your choice)
4. Password: Generate secure password (save it!)
5. User Privileges: "Atlas Admin" (or "Read and write to any database")
6. Click "Add User"

#### 2.4 Configure Network Access
1. Go to "Network Access" → "Add IP Address"
2. For development: Click "Add Current IP Address"
3. For production: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

#### 2.5 Get Connection String
1. Go to "Database" → Click "Connect"
2. Choose "Connect your application"
3. Driver: Node.js
4. Version: 5.5 or later
5. Copy connection string
6. Replace `<password>` with your database user password
7. Replace `<dbname>` with `resumate` (or your database name)

**Example:**
```
mongodb+srv://resumate_admin:YourPassword123@cluster0.xxxxx.mongodb.net/resumate?retryWrites=true&w=majority
```

---

### STEP 3: Generate Secrets

#### 3.1 Generate NEXTAUTH_SECRET
```bash
# Option 1: Using OpenSSL
openssl rand -base64 32

# Option 2: Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Option 3: Online generator
# Visit: https://generate-secret.vercel.app/32
```

**Save this secret!** You'll need it for deployment.

#### 3.2 Generate Other Secrets (if needed)
```bash
# For additional security
openssl rand -hex 32  # For other secrets
```

---

### STEP 4: Choose Deployment Platform

## Option A: Vercel (Recommended - Easiest) ⭐

### 4.1 Sign Up
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Sign in with GitHub

### 4.2 Import Project
1. Click "Add New" → "Project"
2. Import Git Repository
3. Select your ResuMate repository
4. Click "Import"

### 4.3 Configure Project
1. **Framework Preset:** Next.js (auto-detected)
2. **Root Directory:** `./` (default)
3. **Build Command:** `npm run build` (default)
4. **Output Directory:** `.next` (default)
5. **Install Command:** `npm install` (default)

### 4.4 Add Environment Variables
Click "Environment Variables" and add:

```env
# Required
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/resumate?retryWrites=true&w=majority
NEXTAUTH_SECRET=your_generated_secret_here
NEXTAUTH_URL=https://your-project.vercel.app

# Optional
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
OPENAI_API_KEY=sk-your_openai_key
```

**Important:**
- Add to **Production**, **Preview**, and **Development**
- Click "Save" after each variable

### 4.5 Deploy
1. Click "Deploy"
2. Wait for build to complete (2-5 minutes)
3. Your app will be live at: `https://your-project.vercel.app`

### 4.6 Post-Deployment
1. **Create Admin User:**
   ```bash
   # SSH into Vercel or use Vercel CLI
   vercel env pull .env.local
   node scripts/create-admin.js
   ```

2. **Test Your App:**
   - Visit your deployment URL
   - Test signup/login
   - Test resume creation
   - Test admin panel

3. **Set Custom Domain (Optional):**
   - Go to Project Settings → Domains
   - Add your domain
   - Update DNS records as instructed
   - Update `NEXTAUTH_URL` in environment variables

---

## Option B: Railway

### 4.1 Sign Up
1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project"
3. Sign in with GitHub

### 4.2 Create Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your ResuMate repository

### 4.3 Add MongoDB Service
1. Click "+ New"
2. Select "Database" → "Add MongoDB"
3. Railway will create MongoDB instance automatically
4. Copy the connection string (shown in MongoDB service)

### 4.4 Configure Environment Variables
1. Go to Project → Variables
2. Add variables:

```env
DATABASE_URL=${{MongoDB.DATABASE_URL}}  # Use Railway's MongoDB
NEXTAUTH_SECRET=your_generated_secret
NEXTAUTH_URL=https://your-project.railway.app
```

### 4.5 Deploy
1. Railway auto-deploys on git push
2. Or click "Deploy" manually
3. Wait for deployment (2-5 minutes)

### 4.6 Post-Deployment
- Same as Vercel steps above

---

## Option C: Render

### 4.1 Sign Up
1. Go to [render.com](https://render.com)
2. Sign up with GitHub

### 4.2 Create Web Service
1. Click "New" → "Web Service"
2. Connect your GitHub repository
3. Select your ResuMate repo

### 4.3 Configure Service
- **Name:** resumate (or your choice)
- **Environment:** Node
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Plan:** Free (or paid)

### 4.4 Add Environment Variables
Go to "Environment" tab and add:

```env
DATABASE_URL=your_mongodb_connection_string
NEXTAUTH_SECRET=your_generated_secret
NEXTAUTH_URL=https://your-project.onrender.com
```

### 4.5 Create MongoDB Database (Optional)
1. Click "New" → "MongoDB"
2. Choose free tier
3. Copy connection string
4. Use in environment variables

### 4.6 Deploy
1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)

---

## Option D: Docker Deployment

### 4.1 Build Docker Image
```bash
# Build image
docker build -t resumate:latest .

# Test locally
docker run -p 3000:3000 --env-file .env resumate:latest
```

### 4.2 Push to Registry
```bash
# Tag image
docker tag resumate:latest your-registry/resumate:latest

# Push to Docker Hub
docker push your-registry/resumate:latest
```

### 4.3 Deploy to Platform
- **Google Cloud Run**
- **AWS ECS/Fargate**
- **Azure Container Instances**
- **Fly.io**
- **Heroku** (with Docker)

---

### STEP 5: Database Setup

#### 5.1 Run Prisma Migrations
```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Or use migrations
npx prisma migrate deploy
```

#### 5.2 Create Admin User
```bash
# Make sure DATABASE_URL is set in your environment
node scripts/create-admin.js

# Or manually:
# Email: admin@resumate.com
# Password: admin123
# Role: admin
```

---

### STEP 6: Post-Deployment Configuration

#### 6.1 Update Environment Variables
After deployment, update:
- `NEXTAUTH_URL` to your production URL
- `DATABASE_URL` if using different database
- Add any missing optional variables

#### 6.2 Test All Features
- [ ] User signup
- [ ] User login
- [ ] Resume creation
- [ ] Resume editing
- [ ] PDF download
- [ ] Template switching
- [ ] Color customization
- [ ] Admin panel access
- [ ] All templates working

#### 6.3 Set Up Monitoring
1. **Error Tracking:**
   - Sign up for [Sentry](https://sentry.io)
   - Add `SENTRY_DSN` to environment variables

2. **Uptime Monitoring:**
   - Sign up for [Uptime Robot](https://uptimerobot.com)
   - Add monitor for your health endpoint: `/api/health`

3. **Analytics:**
   - Add Google Analytics (optional)
   - Add Vercel Analytics (if using Vercel)

---

### STEP 7: Custom Domain Setup (Optional)

#### 7.1 Get Domain
- Purchase from Namecheap, GoDaddy, etc.

#### 7.2 Configure DNS
**For Vercel:**
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records:
   - Type: `A`
   - Name: `@`
   - Value: Vercel's IP (shown in dashboard)
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`

**For Railway:**
1. Go to Project → Settings → Domains
2. Add custom domain
3. Update DNS as instructed

#### 7.3 Update Environment Variables
```env
NEXTAUTH_URL=https://yourdomain.com
```

#### 7.4 SSL Certificate
- Automatically handled by Vercel/Railway
- Wait 24-48 hours for SSL to activate

---

## 🔧 Quick Deployment Commands

### Vercel CLI
```bash
# Install
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod

# Pull environment variables
vercel env pull .env.local
```

### Railway CLI
```bash
# Install
npm i -g @railway/cli

# Login
railway login

# Link project
railway link

# Deploy
railway up
```

### Docker
```bash
# Build
docker build -t resumate .

# Run
docker run -p 3000:3000 --env-file .env resumate

# Push
docker tag resumate:latest your-registry/resumate:latest
docker push your-registry/resumate:latest
```

---

## 📊 Deployment Checklist

### Before Deployment
- [ ] Code pushed to GitHub
- [ ] All tests passing
- [ ] Build succeeds locally (`npm run build`)
- [ ] Environment variables documented
- [ ] MongoDB database ready
- [ ] Secrets generated

### During Deployment
- [ ] Platform account created
- [ ] Repository connected
- [ ] Environment variables added
- [ ] Build configuration set
- [ ] Deployment triggered

### After Deployment
- [ ] Database migrations run
- [ ] Admin user created
- [ ] Health check passing (`/api/health`)
- [ ] All features tested
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Monitoring set up
- [ ] Documentation updated

---

## 🎯 Recommended Deployment Flow

### For Quick Launch (Recommended):
```
1. Push code to GitHub
2. Sign up for Vercel
3. Import repository
4. Add environment variables
5. Deploy
6. Create admin user
7. Test everything
8. Done! 🎉
```

### For Production Scale:
```
1. Set up MongoDB Atlas
2. Push code to GitHub
3. Deploy to Vercel
4. Set up custom domain
5. Configure monitoring
6. Set up backups
7. Enable analytics
8. Production ready! 🚀
```

---

## 🆘 Troubleshooting

### Build Fails
- Check build logs
- Verify all dependencies in `package.json`
- Ensure Node.js version is compatible
- Check for TypeScript errors

### Database Connection Fails
- Verify `DATABASE_URL` is correct
- Check MongoDB network access (IP whitelist)
- Verify database user credentials
- Test connection locally first

### Authentication Not Working
- Verify `NEXTAUTH_SECRET` is set
- Check `NEXTAUTH_URL` matches deployment URL
- Clear browser cookies
- Check session configuration

### Admin Panel Not Accessible
- Verify admin user exists in database
- Check user role is set to "admin"
- Verify middleware is protecting routes
- Check session is valid

---

## 📞 Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Railway Docs:** https://docs.railway.app
- **MongoDB Atlas Docs:** https://docs.atlas.mongodb.com
- **Next.js Deployment:** https://nextjs.org/docs/deployment

---

## ✅ You're Ready to Deploy!

Follow the steps above for your chosen platform. **Vercel is recommended for the easiest deployment experience.**

**Estimated Time:** 15-30 minutes for complete setup

**Good luck with your deployment! 🚀**

