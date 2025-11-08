# 🔌 Ports Reference Guide

## ✅ Yes, Everything is Ready!

Your application uses these ports:

---

## 📍 Ports to Check

### 1. **Frontend (Next.js)** 
- **Port:** `3000`
- **URL:** http://localhost:3000
- **Command:** `npm run dev`
- **Status:** ✅ Ready

### 2. **Backend (Express API)**
- **Port:** `5000` (default, or from `.env` PORT variable)
- **URL:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health
- **Command:** `npm run server`
- **Status:** ✅ Ready

### 3. **MongoDB**
- **Port:** `27017` (if running locally)
- **Or:** MongoDB Atlas connection string (cloud)
- **Status:** ⚠️ You need to set this up

---

## 🚀 Quick Start

Open **2 terminal windows**:

### Terminal 1 - Backend:
```bash
cd /Users/gowrish/HireMate
npm run server
```
**Expected output:**
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

### Terminal 2 - Frontend:
```bash
cd /Users/gowrish/HireMate
npm run dev
```
**Expected output:**
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
```

---

## ✅ Verification Checklist

### Step 1: Check if ports are available
```bash
# Check if port 3000 is free
lsof -ti:3000

# Check if port 5000 is free
lsof -ti:5000
```

If something is running, kill it:
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill

# Kill process on port 5000
lsof -ti:5000 | xargs kill
```

### Step 2: Verify Backend is running
Visit: http://localhost:5000/api/health

Should see:
```json
{"status":"ok"}
```

### Step 3: Verify Frontend is running
Visit: http://localhost:3000

Should see: HireMate landing page

---

## 🔧 Port Configuration

You can change ports in `.env` file:

```env
# Backend port (default: 5000)
PORT=5000

# Frontend API URL (must match backend)
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For Next.js frontend, default is always 3000 (can't change easily).

---

## 🐛 Troubleshooting

### "Port already in use"
```bash
# Find what's using the port
lsof -i :5000
lsof -i :3000

# Kill it
kill -9 <PID>
```

### "Cannot connect to backend"
1. Make sure backend is running (`npm run server`)
2. Check `.env` has correct `NEXT_PUBLIC_API_URL=http://localhost:5000`
3. Verify no firewall blocking port 5000

### "MongoDB connection error"
1. Make sure MongoDB is running
2. Check `MONGODB_URI` in `.env`
3. For Atlas: Whitelist your IP address

---

## 📋 Summary

| Service | Port | URL | Command |
|---------|------|-----|---------|
| **Frontend** | 3000 | http://localhost:3000 | `npm run dev` |
| **Backend** | 5000 | http://localhost:5000 | `npm run server` |
| **MongoDB** | 27017 | localhost:27017 | (external service) |

---

## ✨ You're All Set!

1. ✅ Dependencies installed
2. ✅ Code ready
3. ⚠️ Set up `.env` file
4. ⚠️ Start MongoDB
5. 🚀 Run servers!

**Everything is ready! Just start the servers!** 🎉

