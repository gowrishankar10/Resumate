# Logo Setup Instructions

## 📸 Adding Your HireMate Logo

1. **Save the logo image** to the `public` folder
2. **Name it:** `logo.png` (or `logo.svg` if it's a vector file)
3. **Recommended size:** 300x100px or larger (for retina displays)

## 📁 File Location

```
/public/logo.png
```

## ✨ Logo Features

Based on your logo design:
- Icon: Person with briefcase (teal to aqua gradient)
- Text: "HireMate" in dark blue (#1E293B)
- Tagline: "Prep Smarter. Get Hired Faster."

## 🔄 Current Implementation

The app uses:
- **Logo component** (`components/Logo.tsx`) - For image logo
- **LogoText component** (`components/LogoText.tsx`) - Fallback text/icon version

If `logo.png` exists in `/public`, it will be used automatically.
Otherwise, the styled text version will display.

## 📍 Where Logo Appears

- Landing page (homepage) - Top navigation
- Dashboard sidebar - Top of sidebar
- Auth pages (can be added)

