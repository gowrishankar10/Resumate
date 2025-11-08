# 🔐 Environment Variables Setup Guide

## Quick Setup

### 1. Create `.env` file
```bash
cp .env.example .env
```

### 2. Required Variables

#### DATABASE_URL (REQUIRED)
```bash
# Local MongoDB
DATABASE_URL=mongodb://localhost:27017/resumate

# MongoDB Atlas (Cloud)
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/resumate?retryWrites=true&w=majority
```

**How to get MongoDB Atlas connection string:**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster (free tier available)
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Replace `<password>` with your database password

#### NEXTAUTH_SECRET (REQUIRED)
```bash
# Generate secret (run this command):
openssl rand -base64 32

# Or use Node.js:
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Then add to .env:
NEXTAUTH_SECRET=your_generated_secret_here
```

#### NEXTAUTH_URL (REQUIRED)
```bash
# Development
NEXTAUTH_URL=http://localhost:3000

# Production
NEXTAUTH_URL=https://your-domain.com
```

### 3. Optional Variables

#### Google OAuth (Optional)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Secret

```bash
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret
```

#### OpenAI API (Optional - AI Features)
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create account
3. Get API key from [API Keys](https://platform.openai.com/api-keys)
4. Add to `.env`:

```bash
OPENAI_API_KEY=sk-your_api_key_here
```

**Note:** Currently AI features are disabled. Enable them in `lib/openai.ts` if needed.

---

## Environment File Structure

```
.env                    # Your actual environment variables (DO NOT COMMIT)
.env.example            # Template file (COMMIT THIS)
.env.local              # Local overrides (DO NOT COMMIT)
.env.production         # Production variables (DO NOT COMMIT)
```

---

## Security Best Practices

1. ✅ **Never commit `.env` file**
   - Already in `.gitignore`
   - Use `.env.example` as template

2. ✅ **Use strong secrets**
   - Generate random strings
   - Use different secrets for dev/prod

3. ✅ **Rotate secrets regularly**
   - Change NEXTAUTH_SECRET periodically
   - Update database passwords

4. ✅ **Limit access**
   - Only share with trusted team members
   - Use environment-specific files

5. ✅ **Use secrets manager in production**
   - AWS Secrets Manager
   - Vercel Environment Variables
   - Railway Secrets

---

## Platform-Specific Setup

### Vercel
1. Go to Project Settings → Environment Variables
2. Add each variable
3. Set for Production, Preview, Development
4. Deploy

### Railway
1. Go to Project → Variables
2. Add each variable
3. Auto-injected on deploy

### Render
1. Go to Environment → Environment Variables
2. Add each variable
3. Save and redeploy

### Docker
```bash
# Use .env file
docker run --env-file .env resumate

# Or pass individually
docker run -e DATABASE_URL=... -e NEXTAUTH_SECRET=... resumate
```

---

## Verification

### Check if variables are loaded:
```bash
# In Node.js
console.log(process.env.DATABASE_URL)
console.log(process.env.NEXTAUTH_SECRET)

# In terminal (after restarting server)
echo $DATABASE_URL
```

### Test database connection:
```bash
node scripts/test-db-connection.js
```

### Test health endpoint:
```bash
curl http://localhost:3000/api/health
```

---

## Troubleshooting

### "DATABASE_URL is not set"
- Check `.env` file exists
- Verify variable name (case-sensitive)
- Restart development server

### "NEXTAUTH_SECRET is not set"
- Generate new secret
- Add to `.env` file
- Restart server

### "Invalid DATABASE_URL format"
- Check connection string format
- Verify MongoDB is accessible
- Check network/firewall settings

### Variables not loading
- Restart development server
- Check file is named `.env` (not `.env.txt`)
- Verify no syntax errors in `.env`
- Check for spaces around `=` sign

---

## Example `.env` File

```env
# Database
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/resumate?retryWrites=true&w=majority

# Auth
NEXTAUTH_SECRET=abc123xyz456def789ghi012jkl345mno678pqr901stu234vwx567yz
NEXTAUTH_URL=http://localhost:3000

# Optional
GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnopqrstuvwxyz
OPENAI_API_KEY=sk-proj-abcdefghijklmnopqrstuvwxyz1234567890
```

---

## Quick Commands

```bash
# Generate NEXTAUTH_SECRET
openssl rand -base64 32

# Test database connection
node scripts/test-db-connection.js

# Check environment variables (Node.js)
node -e "console.log(process.env)"

# Verify .env file
cat .env

# Create admin user (after setting DATABASE_URL)
node scripts/create-admin.js
```

---

**✅ After setting up `.env`, restart your development server!**

