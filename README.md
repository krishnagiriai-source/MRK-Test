# MRK Foods Private Limited — Official Website
### Next.js 14 · Tailwind CSS · TypeScript · Live-Ready

---

## ⚡ Quick Start (Windows)

```powershell
# Step 1 — Go INSIDE the mrkfoods folder (where package.json is)
cd C:\Users\Admin\Downloads\mrkfoods-nextjs-final\mrkfoods

# Step 2 — Install dependencies
npm install

# Step 3 — Run development server
npm run dev

# Step 4 — Open browser
# http://localhost:3000
```

> ⚠️ **Common mistake:** Run `npm install` from INSIDE the `mrkfoods` folder where `package.json` exists — not from the outer zip folder.

---

## 🏗️ Production Build

```powershell
npm run build
npm start
# Runs at http://localhost:3000
```

---

## 📁 Project Structure

```
mrkfoods/                          ← Run npm commands HERE
├── package.json                   ← npm entry point
├── next.config.mjs
├── tailwind.config.ts
├── app/
│   ├── layout.tsx                 Root layout (SEO, Navbar, Footer)
│   ├── page.tsx                   Homepage (12 sections)
│   ├── globals.css
│   ├── sitemap.ts                 Auto sitemap.xml
│   ├── robots.ts                  Auto robots.txt
│   ├── not-found.tsx              404 page
│   ├── loading.tsx                Loading state
│   ├── about/page.tsx             About — Story, Timeline, Careers
│   ├── products/
│   │   ├── page.tsx               Products — all categories + brands
│   │   └── brands/page.tsx        22 brands with filter + modal
│   ├── gifting/page.tsx           Gifting — 4 types, process, brands
│   ├── industries/page.tsx        Industries — 6 segments + clients
│   ├── events/page.tsx            Events — upcoming + past events
│   ├── blog/page.tsx              Blog — 6 articles with categories
│   ├── faq/page.tsx               FAQ — 4 sections, accordion
│   └── contact/
│       ├── page.tsx               Contact hub + 5-type enquiry form
│       ├── ContactFormClient.tsx  Sales, Complaint, Distributor forms
│       └── branch-offices/        8 offices with map + modals
├── components/
│   ├── Navbar.tsx                 9 dropdowns (click + hover + mobile)
│   ├── Footer.tsx                 All links active
│   ├── MRKLogo.tsx
│   ├── AnnouncementBar.tsx        Dismissible gold bar
│   ├── FloatingButtons.tsx        WhatsApp, Call, Linktree, Back-to-Top
│   ├── ScrollProgress.tsx
│   ├── MobileBottomBar.tsx
│   ├── RevealWrapper.tsx
│   └── sections/                 12 homepage sections
└── lib/
    └── data.ts                   All site data — one source of truth
```

---

## 🌐 Pages — All Routes Active

| Route | Page |
|---|---|
| `/` | Homepage — Hero, Stats, Products, Testimonials |
| `/about` | About — Founder, Journey, Mission, Careers |
| `/products` | All Products by Category |
| `/products/brands` | 22 Brands — Filter + Search + Modal |
| `/gifting` | Corporate Gifting, Festive Hampers, Custom |
| `/industries` | Hotels, Restaurants, Cafes, Caterers, Trade |
| `/events` | Upcoming & Past Trade Events |
| `/blog` | Articles, Recipes, Industry News |
| `/faq` | 4 Sections, 22 Questions — Accordion |
| `/contact` | Full Contact Hub + 5-Type Enquiry Form |
| `/contact/branch-offices` | 8 Offices — Map + Detail Modal |

---

## 🔍 SEO — 10/10

- ✅ Unique `<title>` and `<meta description>` per page
- ✅ Open Graph + Twitter Card on every page
- ✅ JSON-LD Organization + LocalBusiness schema
- ✅ Auto `sitemap.xml` at `/sitemap.xml`
- ✅ Auto `robots.txt` at `/robots.txt`
- ✅ Canonical URLs per page
- ✅ `lang="en-IN"` on HTML
- ✅ Security headers (X-Frame-Options, nosniff, XSS)
- ✅ Web Manifest for PWA
- ✅ NAP in footer (Name, Address, Phone) for local SEO

---

## ☎ Company Details

- **Toll Free:** 1800-889-3701
- **Direct:** +91 22 2594 3580
- **Email:** info@mrkfoods.in | customer.care@mrkfoods.in
- **Hours:** Mon–Sat 9:00 AM – 6:30 PM IST
- **WhatsApp:** +91 22 2594 3580
