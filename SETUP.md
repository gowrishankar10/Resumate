# HireMate Setup Guide

## Prerequisites

- Node.js 18+ installed
- MongoDB installed and running (or MongoDB Atlas account)
- Stripe account (for payments)

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Fill in all required values (see below)

3. **Set up MongoDB:**
   - Install MongoDB locally, or
   - Use MongoDB Atlas (free tier available)
   - Update `MONGODB_URI` in `.env`

4. **Set up Stripe:**
   - Create a Stripe account at https://stripe.com
   - Get your API keys from the Stripe Dashboard
   - Create two subscription products:
     - Monthly Plan: ₹99/month
     - Yearly Plan: ₹999/year
   - Copy the Price IDs and add them to `.env`

## Environment Variables

Create a `.env` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/hiremate

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Admin
ADMIN_KEY=your-admin-secret-key-change-this

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_MONTHLY_PRICE_ID=price_your_monthly_price_id
STRIPE_YEARLY_PRICE_ID=price_your_yearly_price_id
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# API
NEXT_PUBLIC_API_URL=http://localhost:5000
PORT=5000
FRONTEND_URL=http://localhost:3000
```

### Setting up Stripe Products

1. Go to Stripe Dashboard → Products
2. Create a new product: "Monthly Subscription"
   - Price: ₹99
   - Billing period: Monthly
   - Copy the Price ID → `STRIPE_MONTHLY_PRICE_ID`
3. Create another product: "Yearly Subscription"
   - Price: ₹999
   - Billing period: Yearly
   - Copy the Price ID → `STRIPE_YEARLY_PRICE_ID`

### Setting up Stripe Webhook

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `http://localhost:5000/api/subscription/webhook` (or your production URL)
3. Select event: `checkout.session.completed`
4. Copy the webhook signing secret → `STRIPE_WEBHOOK_SECRET`

## Running the Application

### Development Mode

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Visit:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Seed Database (Optional)

Populate the database with sample interview questions:

```bash
npm run seed
```

## Project Structure

```
HireMate/
├── app/                    # Next.js App Router
│   ├── admin/              # Admin panel
│   ├── auth/               # Login/Signup pages
│   ├── dashboard/          # User dashboard
│   └── page.tsx            # Landing page
├── components/             # React components
│   ├── layout/             # Layout components
│   ├── ResumeBuilder/      # Resume components
│   └── ui/                 # UI components
├── lib/                    # Utilities and API
├── server/                 # Express backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   └── middleware/         # Auth middleware
└── public/                 # Static assets
```

## Features

### ✅ Implemented

- [x] User authentication (JWT)
- [x] Resume builder with PDF export
- [x] Interview preparation (role-based questions)
- [x] Stripe subscription integration
- [x] Admin panel with secret key access
- [x] Premium feature gating
- [x] Responsive UI with Tailwind CSS
- [x] Framer Motion animations

### 🔒 Premium Features

- Unlimited interview questions (free users get 3 per role)
- AI resume review (placeholder for future implementation)
- Mock interviews (placeholder for future implementation)

## Testing

### Create Test User

1. Visit http://localhost:3000/auth/signup
2. Create an account
3. Login at http://localhost:3000/auth/login

### Test Admin Panel

1. Visit http://localhost:3000/admin
2. Enter your `ADMIN_KEY` from `.env`
3. Manage users, questions, and view payments

### Test Stripe (Test Mode)

1. Use Stripe test card: `4242 4242 4242 4242`
2. Any future expiry date
3. Any 3-digit CVC

## Deployment

### Frontend (Vercel)

1. Connect your GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Backend (Render/Railway)

1. Push code to GitHub
2. Connect repo to Render/Railway
3. Set environment variables
4. Set start command: `node server/index.js`
5. Update `FRONTEND_URL` to your Vercel URL
6. Update Stripe webhook URL

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally
- Check `MONGODB_URI` is correct
- For MongoDB Atlas, whitelist your IP address

### Stripe Payment Not Working
- Verify all Stripe environment variables are set
- Check Price IDs are correct
- Ensure webhook endpoint is configured

### JWT Token Errors
- Clear browser localStorage
- Check `JWT_SECRET` is set
- Ensure token is sent in Authorization header

## Security Notes

- Never commit `.env` file
- Use strong, random values for `JWT_SECRET` and `ADMIN_KEY`
- In production, use HTTPS
- Keep Stripe keys secure
- Regularly update dependencies

## License

MIT

