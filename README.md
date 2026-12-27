# Vedantara — Premium Traditional Luxury Spiritual Services & Pooja Booking Platform

Production full-stack application built on **Option A — Premium Traditional Luxury** (`Ivory`, `Warm Beige`, `Deep Maroon`, `Muted Gold` with `Cormorant Garamond` + `Plus Jakarta Sans`).

## Stack
- **Frontend**: React 18, Vite 6, Tailwind CSS 3, Framer Motion, Lucide React, React Router 6
- **Backend**: Node.js, Express.js, Zod validation, JWT + RBAC, Helmet, CORS, Rate Limiting
- **Database**: PostgreSQL (`19` normalized relational tables with foreign keys, constraints & indexes)
- **Integrations Prepared**: Razorpay (HMAC signature verification), SMTP Email, WhatsApp Business API, SMS OTP, Google Maps

## Quick Start

### 1. Frontend
```bash
npm install
cp .env.example .env
npm run dev
# Runs at http://localhost:5173
```

### 2. Backend + PostgreSQL
```bash
cd server
npm install
cp .env.example .env
# Edit server/.env and set DATABASE_URL, JWT_SECRET, and optional Razorpay/SMTP/WhatsApp keys
npm run db:schema
npm run db:seed
npm run dev
# Runs at http://localhost:5000
```

## Key Routes

### Public Website (Option A)
- `/` — Full Heritage Homepage (14+ editorial sections)
- `/services` — Filterable Pooja Marketplace (14 categories, search, city, language, sorting)
- `/services/:slug` — Individual Pooja Details (vidhi, benefits, samagri, FAQs, pricing)
- `/book` — 9-Step Ceremonial Booking Workflow (connected to `POST /api/bookings`)
- `/temple-services` — 6 Sacred Temple Kshetras (Kashi, Rameswaram, Trimbakeshwar, Gokarna, Haridwar, Srirangapatna)
- `/e-pooja` — Online Live & Recorded E-Pooja with Prasad delivery details
- `/about` — Mission, Vision, Vedic Lineage & Senior Council
- `/contact` — Concierge Enquiry Form (`POST /api/enquiries`), WhatsApp, Map
- `/faq` — Searchable Help Center
- `/privacy-policy`, `/terms`, `/cancellation-refund` — Policy pages

### Devotee & Admin Portals
- `/login`, `/register` — JWT Auth
- `/account`, `/account/bookings/:id` — Devotee bookings, cancellation request & Sankalp profile defaults
- `/admin` — Complete Admin Console (requires `admin` role): Overview KPIs, Bookings status/Pandit assignment, Services & Categories CRUD, Pandits CRUD, Customers, Locations & Languages, Samagri, Payments ledger, Reviews moderation, Enquiries inbox, CSV Reports export

## Payment Gateway Honesty Notice
No fake payment success flow exists. When `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` are not configured, `/api/payments/razorpay/order` returns `503 GATEWAY_NOT_CONFIGURED`, and bookings are persisted honestly with `payment_status = GATEWAY_PENDING`.
