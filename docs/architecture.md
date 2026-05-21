# SRC-Trust Architecture

## Frontend architecture

The frontend uses Next.js App Router with a section-based component design:

- `app/page.tsx` composes the public website from reusable `components/site/*`
- `components/shared/*` contains motion, theming, and section primitives
- Tailwind CSS handles layout, spacing, dark mode, glass panels, gradients, and responsive behavior
- Framer Motion provides reveal animations and lightweight interaction polish
- Theme state is managed client-side with `localStorage` and the `dark` class

### Public UX modules

- Hero with layered visual treatment and high-contrast CTAs
- Trust statistics
- About, mission, vision, values, founder message, and team
- Programs grid for core service areas
- Events feed with timeline and card layout
- Masonry-style gallery with lightbox
- Donation flow and QR support area
- Testimonial carousel
- Volunteer and contact forms with Google Maps embed

## Admin dashboard architecture

The admin experience is route-based under `/admin`:

- `middleware.ts` protects admin pages using a JWT stored in an HTTP-only cookie
- `app/admin/login/page.tsx` provides the login entry point
- `components/admin/admin-shell.tsx` standardizes dashboard layout
- `components/admin/admin-sidebar.tsx` provides responsive navigation
- `components/admin/admin-form-card.tsx` and `components/admin/admin-table.tsx` are reusable CRUD UI primitives

### Admin modules included

- Dashboard overview
- Activities management
- Events and posts
- Gallery and media
- Donations
- Volunteers
- Testimonials
- Settings and integrations

## Backend architecture

This starter uses a Node.js backend model through Next.js Route Handlers.

### Implemented routes

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/admin/summary`
- `POST /api/contact`
- `POST /api/volunteer`
- `POST /api/donate`

### Recommended production service layering

- `app/api/*/route.ts`: request boundary, auth, validation, response handling
- `lib/services/*`: domain logic such as donation creation, media handling, event publishing
- `lib/repositories/*`: database access via Prisma
- `lib/integrations/*`: Razorpay, Stripe, PayPal, Cloudinary, S3, SMTP, WhatsApp

## Database schema

The Prisma schema is prepared for PostgreSQL and covers:

- `AdminUser`
- `Activity`
- `Event`
- `BlogPost`
- `GalleryAlbum`
- `MediaAsset`
- `Testimonial`
- `Donation`
- `VolunteerApplication`
- `SiteStat`
- `HomeBanner`
- `ContactInfo`

### Suggested relations and usage

- `Event` links to uploaded `MediaAsset` records
- `GalleryAlbum` groups gallery media
- `Donation` stores gateway metadata, receipt number, and campaign context
- `HomeBanner` and `SiteStat` support homepage editing without code changes

## Payment architecture

The UI is prepared for:

- Razorpay
- Stripe
- UPI
- PayPal

### Recommended flow

1. Create donation intent on the server
2. Open the selected gateway checkout
3. Verify payment server-side through signature or webhook
4. Persist donation and issue receipt number
5. Send donor confirmation email and update dashboard analytics

## Media architecture

Recommended storage patterns:

- Cloudinary for optimized public delivery, transformations, and video support
- AWS S3 for direct object storage with CDN in front

Recommended upload flow:

1. Admin requests signed upload configuration
2. Browser uploads directly to Cloudinary or S3
3. Metadata is stored in PostgreSQL
4. Asset becomes available to events, gallery albums, or posts

## Security considerations

- Replace demo admin credentials with hashed passwords in PostgreSQL
- Add schema validation with Zod or Valibot
- Add rate limiting to form and auth routes
- Verify all payment webhooks
- Restrict admin APIs by role
- Add CSRF protection where appropriate
- Use secure cookies and HTTPS in production

## Deployment architecture

Recommended deployment options:

- Vercel for the Next.js application
- Neon, Supabase, or RDS for PostgreSQL
- Cloudinary or S3 for media
- Resend, Postmark, or SES for email

### Environment requirements

- Database URL
- JWT secret
- Admin seed credentials
- Payment gateway credentials
- Storage credentials
- SMTP credentials

## Scaling path

As SRC-Trust grows, this starter can evolve toward:

- Prisma-backed CMS workflows
- Dedicated worker jobs for email and webhook processing
- Search and filters backed by indexed tables
- Donor segmentation and receipt exports
- Role-based access for media team, finance team, and volunteer coordinators
