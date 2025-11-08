#!/bin/bash

# ResuMate Deployment Script
# This script helps automate the deployment process

set -e

echo "🚀 ResuMate Deployment Script"
echo "=============================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if .env exists
if [ ! -f .env ]; then
    echo -e "${RED}❌ .env file not found!${NC}"
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please edit .env file with your values before deploying${NC}"
    exit 1
fi

# Check required environment variables
echo "📋 Checking environment variables..."
source .env

if [ -z "$DATABASE_URL" ]; then
    echo -e "${RED}❌ DATABASE_URL is not set in .env${NC}"
    exit 1
fi

if [ -z "$NEXTAUTH_SECRET" ]; then
    echo -e "${RED}❌ NEXTAUTH_SECRET is not set in .env${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Environment variables check passed${NC}"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo -e "${YELLOW}⚠️  Git not initialized. Initializing...${NC}"
    git init
    git add .
    git commit -m "Initial commit"
fi

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo -e "${YELLOW}⚠️  You have uncommitted changes${NC}"
    read -p "Do you want to commit them? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add .
        git commit -m "Pre-deployment commit"
    fi
fi

# Build check
echo "🔨 Testing build..."
if npm run build; then
    echo -e "${GREEN}✅ Build successful${NC}"
else
    echo -e "${RED}❌ Build failed. Please fix errors before deploying${NC}"
    exit 1
fi

echo ""
echo "📦 Deployment Options:"
echo "1. Vercel (Recommended)"
echo "2. Railway"
echo "3. Docker"
echo "4. Manual (Just prepare files)"
echo ""
read -p "Choose deployment option (1-4): " choice

case $choice in
    1)
        echo "🚀 Deploying to Vercel..."
        if ! command -v vercel &> /dev/null; then
            echo "Installing Vercel CLI..."
            npm i -g vercel
        fi
        vercel --prod
        ;;
    2)
        echo "🚂 Deploying to Railway..."
        if ! command -v railway &> /dev/null; then
            echo "Installing Railway CLI..."
            npm i -g @railway/cli
        fi
        railway up
        ;;
    3)
        echo "🐳 Building Docker image..."
        docker build -t resumate:latest .
        echo -e "${GREEN}✅ Docker image built: resumate:latest${NC}"
        echo "Run: docker run -p 3000:3000 --env-file .env resumate:latest"
        ;;
    4)
        echo "📝 Files prepared for manual deployment"
        echo -e "${GREEN}✅ Ready to deploy!${NC}"
        ;;
    *)
        echo -e "${RED}Invalid option${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}✅ Deployment process completed!${NC}"
echo ""
echo "📋 Next Steps:"
echo "1. Verify deployment is live"
echo "2. Test all features"
echo "3. Create admin user: node scripts/create-admin.js"
echo "4. Set up monitoring"
echo ""

