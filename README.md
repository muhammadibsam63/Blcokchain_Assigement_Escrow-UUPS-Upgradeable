# LUXORA — Premium E-Commerce Platform

A complete, production-quality luxury e-commerce platform built with **Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, GSAP, Lucide, Mongoose/MongoDB, Zod-validated API routes, JWT sessions (jose) and bcrypt password hashing**. Design: near-black `#080808` / `#111111`, cards `#171717`, champagne gold `#D6AD55`.

## Features

- **Storefront** — animated hero, category departments, featured + best-seller rails, product listing with live search / category / price-range filters and sorting, rich product detail pages with related pieces.
- **Cart & checkout** — persistent cart (localStorage), quantity controls, order summary (free insured shipping over $500, 5% tax), guest or account checkout. Prices and stock are always re-validated server-side from the database; stock decrements on purchase.
- **Payments (sandbox)** — a structured payment layer (`services/payment.ts`) that authorises test cards end-to-end and stores a real paid order. Use `4242 4242 4242 4242` (any future expiry/CVC). Cards ending `0002` simulate a decline. Set `PAYMENT_PROVIDER=stripe` + keys and implement the marked branch to go live.
- **Authentication** — register / login / logout, httpOnly JWT session cookie, role-based access (`customer` / `admin`), middleware-protected `/dashboard` and `/admin`.
- **Customer dashboard** — order history with detail view, wishlist, profile and saved addresses.
- **Admin dashboard** — analytics computed live from the database (revenue, orders, products, users, average order value, orders by status, low-stock alerts), full product CRUD, order status management, customer list.
- **Integrations** — Cloudinary (`services/cloudinary.ts`) and Nodemailer SMTP (`services/email.ts`, order-confirmation emails) activate automatically when their env keys are present; without keys they log instead of failing.

## Quick start (no keys needed)

```bash
npm install
npm run dev        # http://localhost:3000
```

If `MONGODB_URI` is not set, LUXORA automatically starts a **seeded local MongoDB** (`mongodb-memory-server`, data in `.luxora-db/` — delete that folder to reset) with 14 luxury products, demo users and sample orders, so everything works immediately. First run downloads a MongoDB binary (~80 MB). ⚠️ This local fallback is for development only — for production, use MongoDB Atlas (below).

### Demo accounts

| Role     | Email                | Password      |
|----------|----------------------|---------------|
| Admin    | admin@luxora.com     | `Admin@123`   |
| Customer | customer@luxora.com  | `Customer@123`|

Change these passwords before any real deployment.

## Production setup

1. Copy `.env.example` to `.env.local` and fill in:
   - `MONGODB_URI` — your MongoDB Atlas connection string (Atlas → Connect → Drivers). **Required in production**; the local fallback is for development only.
   - `JWT_SECRET` — a long random string.
   - `CLOUDINARY_*` — optional, for image uploads.
   - `SMTP_*` — optional, for real order emails.
   - `PAYMENT_PROVIDER` / `STRIPE_*` — optional, for real payments.
2. Seed the production database (catalog + demo users + sample orders, only when empty):
   ```bash
   npm run seed
   ```
3. Build & run:
   ```bash
   npm run build && npm start
   ```

Never commit `.env.local` or paste secrets into chat/issues — use `.env.local` locally and your host's environment-variable settings in production.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Import it in Vercel (framework preset: Next.js — no extra config needed).
3. In Vercel → Project → Settings → Environment Variables, add `MONGODB_URI`, `JWT_SECRET` (and any optional integration keys).
4. In MongoDB Atlas → Network Access, allow Vercel's IPs (or `0.0.0.0/0` for simplicity, then tighten).
5. Deploy, then run `npm run seed` once locally with the production `MONGODB_URI` in `.env.local` to populate the catalog.

## Project structure

```
app/            Pages (storefront, cart, checkout, dashboard, admin) + api/ route handlers
components/     Navbar, Footer, ProductCard, admin nav, auth form…
context/        Cart context (persistent)
lib/            db connection (+ in-memory fallback), auth/session, seed data & seeding
models/         Mongoose models: User, Product, Order
services/       payment.ts (sandbox → Stripe), email.ts (Nodemailer), cloudinary.ts
scripts/seed.ts Database seeding CLI (`npm run seed`)
types/          Shared TypeScript types
```

## API overview

- `GET /api/products?search=&category=&sort=&maxPrice=&featured=1` · `POST /api/products` (admin)
- `PUT|DELETE /api/products/:id` (admin)
- `POST /api/auth/register|login|logout` · `GET /api/auth/me`
- `GET /api/orders` (admin) · `GET /api/orders?mine=1` · `POST /api/orders` (checkout) · `GET|PATCH /api/orders/:id`
- `GET|POST /api/wishlist` · `GET /api/admin/stats` (admin)
