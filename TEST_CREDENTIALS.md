# Test Credentials

## Option 1: Sign Up Through UI (Recommended)

1. Go to: http://localhost:3000/auth/signin
2. Click "Sign Up" or use the signup form
3. Create your account with any email and password

## Option 2: Create Test User via API

If you want to create a test user programmatically, you can use the signup API:

```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

## Default Test Credentials (After Creation)

If you create a test user, you can use:

- **Email:** `test@example.com`
- **Password:** `password123`

## Sign In

Once you have an account:
1. Go to: http://localhost:3000/auth/signin
2. Enter your email and password
3. Click "Sign In"

You'll be redirected to `/dashboard/builder` where you can start building your resume!

---

**Note:** Make sure MongoDB is running and accessible at `mongodb://localhost:27017/hiremate` or update your `DATABASE_URL` in `.env` if using MongoDB Atlas.


