# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Environment Setup (2 minutes)

Copy the example env file:
```bash
cp .env.example .env
```

Edit `.env` and add at minimum:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Any random long string (keep it secret!)
- `ADMIN_KEY` - Any secret string for admin access

**For Stripe (optional for testing):**
- Create account at https://stripe.com
- Get test keys from Dashboard → Developers → API keys
- Create products and copy Price IDs

### 2. Start MongoDB

**Option A: Local MongoDB**
```bash
# If installed locally, start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Free)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string
- Update `MONGODB_URI` in `.env`

### 3. Run the Application

**Terminal 1 - Start Backend:**
```bash
npm run server
```

**Terminal 2 - Start Frontend:**
```bash
npm run dev
```

✅ **Done!** Visit http://localhost:3000

---

## 📝 Optional: Seed Sample Data

Populate database with interview questions:
```bash
npm run seed
```

---

## 🧪 Test the Application

1. **Create Account:** http://localhost:3000/auth/signup
2. **Login:** http://localhost:3000/auth/login
3. **Create Resume:** Dashboard → Resume Builder
4. **View Questions:** Dashboard → Interview Prep
5. **Admin Panel:** http://localhost:3000/admin (use your ADMIN_KEY)

---

## ⚠️ Common Issues

**MongoDB Connection Error:**
- Check if MongoDB is running
- Verify `MONGODB_URI` is correct
- For Atlas: Whitelist your IP address

**Port Already in Use:**
- Change `PORT` in `.env` (backend)
- Or kill process using port 5000: `lsof -ti:5000 | xargs kill`

**Stripe Payment Not Working:**
- Use test mode keys
- Test card: `4242 4242 4242 4242`
- Any future expiry, any CVC

---

## 📚 Next Steps

- Read full [SETUP.md](./SETUP.md) for detailed instructions
- Check [README.md](./README.md) for feature overview
- Customize colors in `tailwind.config.ts`
- Add more interview questions via admin panel

