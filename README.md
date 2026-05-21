# SRC-Trust

SRC-Trust is a production-style charity and trust website starter built with Next.js, Tailwind CSS, Framer Motion, and a Node.js-first backend approach using App Router API routes. It includes a premium public-facing NGO website, a secure admin dashboard shell, a PostgreSQL data model, and documented integration points for payment gateways, media storage, email, and analytics.

## What is included

- Premium responsive homepage with hero, impact stats, about, programs, events, gallery, donation, testimonials, and contact sections
- Dark and light mode
- Donation flow starter with receipt-style success page
- Volunteer and contact API submissions
- Secure admin dashboard shell protected by JWT cookie auth
- CRUD-oriented admin pages for activities, events, gallery, donations, volunteers, testimonials, and settings
- Prisma schema for PostgreSQL
- Deployment-ready environment template
- SEO basics with metadata, robots, and sitemap

## Tech stack

- Frontend: Next.js 15, React 18, Tailwind CSS, Framer Motion
- Backend: Node.js via Next.js Route Handlers
- Auth: JWT with HTTP-only cookie
- Database: PostgreSQL with Prisma schema
- Media: Cloudinary or AWS S3 ready
- Payments: Razorpay, Stripe, UPI, PayPal ready

## Folder structure

```text
app/
  admin/                 Admin dashboard routes
  api/                   Route handlers for auth, donate, contact, volunteer, summary
  donate/success/        Donation success page
  globals.css            Global styles and design tokens
  layout.tsx             Root layout and metadata
  page.tsx               Public website homepage
components/
  admin/                 Dashboard shell, forms, tables, sidebar
  shared/                Motion, theme toggle, section heading
  site/                  Public website sections
docs/
  architecture.md        Frontend, backend, schema, API, deployment notes
lib/
  auth.ts                JWT helpers
  data.ts                Seed-like content used by UI
  types.ts               Shared TypeScript types
  utils.ts               Class and formatting helpers
prisma/
  schema.prisma          Production-oriented database schema
middleware.ts            Admin route protection
```

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy environment values:

```bash
cp .env.example .env.local
```

3. Run the app:

```bash
npm run dev
```

4. Open `http://localhost:3000`

5. Admin login demo:

```text
Email: admin@src-trust.org
Password: src-admin
```

## Production integration checklist

- Replace demo admin credentials with database-backed users and hashed passwords
- Connect payment route handlers to Razorpay, Stripe, PayPal, and UPI verification flows
- Replace mock content in `lib/data.ts` with Prisma-backed queries or CMS-driven content
- Plug media upload forms into Cloudinary signed uploads or S3 presigned URLs
- Connect contact and volunteer routes to email automation and database persistence
- Add audit logs, rate limiting, validation, and webhook verification

## Architecture notes

The current implementation is intentionally structured like a real project starter. The public website is fully designed, the admin panel is navigation-complete, the auth boundary exists, and the API layer is scaffolded. Live service credentials and persistence are the remaining steps for a full production deployment.

More detail lives in [docs/architecture.md](/home/peruru-sai-balaji/Documents/SRC-Trust/docs/architecture.md).
