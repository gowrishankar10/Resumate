# 🚀 How to Start the Application

## ❌ Problem: "Connection Refused"

This means **the servers are not running yet**. Follow these steps:

---

## ✅ Step-by-Step Solution

### 1. **Create .env File** (Already done ✅)

The `.env` file has been created with:
- Backend port: **5001** (to avoid macOS AirPlay conflict)
- Frontend port: **3000**

### 2. **Start MongoDB** (Required!)

**Option A: Local MongoDB**
```bash
# If you have MongoDB installed locally
mongod
```

**Option B: MongoDB Atlas (Cloud - Free)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a free cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env`

**Option C: Skip for now (will fail to connect but you can test UI)**
- The app will show errors but the UI will load

### 3. **Start Backend Server**

Open **Terminal 1**:
```bash
cd /Users/gowrish/HireMate
npm run server
```

**Expected output:**
```
✅ Connected to MongoDB
🚀 Server running on port 5001
```

**If MongoDB error:** That's okay for now - the server will still start but database operations won't work.

### 4. **Start Frontend Server**

Open **Terminal 2** (NEW terminal window):
```bash
cd /Users/gowrish/HireMate
npm run dev
```

**Expected output:**
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
```

### 5. **Open in Browser**

Visit: **http://localhost:3000**

---

## 🔍 Quick Troubleshooting

### "Cannot find module"
```bash
npm install
```

### "Port already in use"
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill

# Kill process on port 5001
lsof -ti:5001 | xargs kill
```

### "MongoDB connection error"
- Update `MONGODB_URI` in `.env`
- Or use MongoDB Atlas (cloud)
- Or start local MongoDB: `mongod`

### Still "Connection Refused"?
1. Make sure **both terminals** are running
2. Check the URLs:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5001/api/health

---

## ✅ Verification

**Test Backend:**
```bash
curl http://localhost:5001/api/health
```
Should return: `{"status":"ok"}`

**Test Frontend:**
- Open browser: http://localhost:3000
- Should see HireMate landing page

---

## 🎯 Summary

1. ✅ `.env` file created
2. ⚠️  Start MongoDB (or use Atlas)
3. 🚀 Run `npm run server` in Terminal 1
4. 🚀 Run `npm run dev` in Terminal 2
5. 🌐 Open http://localhost:3000

**The servers must be running for the website to work!**

