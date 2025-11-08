# ResuMate - Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Copy `.env.example` to `.env` and fill in your credentials:
```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL` - MongoDB connection string
- `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` - From Google Cloud Console
- `OPENAI_API_KEY` - From OpenAI Platform
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET` - From Razorpay Dashboard
- `ADMIN_SECRET_KEY` - Your admin access key

### 3. Set Up Database
```bash
npx prisma db push
```

### 4. Set Up ShadCN UI
```bash
npx shadcn@latest init
# When prompted:
# - Style: Default
# - Base color: Slate
# - CSS variables: Yes
```

Then install required components:
```bash
npx shadcn@latest add button card input label textarea select dialog toast dropdown-menu
```

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

---

## 📁 Project Structure

```
app/
  ├── api/
  │   ├── auth/[...nextauth]/route.ts  # NextAuth setup
  │   ├── resume/                       # Resume CRUD
  │   ├── ai/                           # OpenAI endpoints
  │   └── payment/                      # Razorpay webhooks
  ├── auth/
  │   └── signin/page.tsx               # Sign in page
  ├── dashboard/
  │   ├── builder/page.tsx              # Resume builder
  │   ├── templates/page.tsx            # Template selection
  │   └── profile/page.tsx              # User profile
  ├── admin/
  │   └── page.tsx                      # Admin dashboard
  └── page.tsx                          # Landing page

components/
  ├── ui/                               # ShadCN components
  ├── ResumeBuilder/                    # Resume form & preview
  └── Templates/                        # Resume templates

lib/
  ├── prisma.ts                         # Prisma client
  ├── auth.ts                           # Auth helpers
  ├── openai.ts                         # OpenAI integration
  └── razorpay.ts                      # Razorpay integration

prisma/
  └── schema.prisma                     # Database schema
```

---

## 🎨 Brand Guidelines

- **Primary Color:** #00C49A (Green)
- **Accent Color:** #4AE3B5 (Light Green)
- **Background:** #F8F9FA (Light Gray)
- **Text:** #1C1C1C (Dark Gray)
- **Fonts:** Poppins (Headings), Inter (Body)

---

## ✅ Features Checklist

### Core MVP
- [x] Next.js 15 setup
- [x] Prisma + MongoDB schema
- [x] NextAuth.js (Google + Email)
- [x] Landing page
- [ ] Resume builder form
- [ ] AI integration (OpenAI)
- [ ] 5 Templates (3 free, 2 premium)
- [ ] PDF export
- [ ] Razorpay integration
- [ ] Admin panel

---

## 🔧 Development Notes

- All database operations use Prisma
- Authentication handled by NextAuth.js
- AI features use OpenAI GPT-3.5-turbo
- Payments processed via Razorpay
- Templates are ATS-optimized (no tables, headers, icons)

---

## 📝 Next Steps

1. Complete ShadCN UI setup
2. Build resume builder form
3. Integrate OpenAI API
4. Create 5 templates
5. Add Razorpay payment flow
6. Build admin panel

