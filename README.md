# Monarch Marketing

Private client website starter for Monarch Marketing — property discovery and custom home construction.

## Current development foundation
- Next.js App Router + TypeScript
- Balanced luxury visual direction (navy, warm ivory, slate blue, muted gold)
- Responsive header with mobile navigation and keyboard focus states
- Page-specific SEO metadata for property, location, construction and contact pages
- GitHub Pages static deployment workflow
- Expanded homepage with property, construction and design pathways, focus locations and clear enquiry calls-to-action
- Property discovery landing page (no fabricated listings)
- Location page structures for Faisal Hills, B-17 Islamabad and Multi Gardens
- Construction journey overview
- Guided **Imagine Your Home** brief builder
- Interactive room arrangement editor with pointer-based dragging, add/remove and keyboard-friendly arrow controls
- Named design library persisted in the current browser, with open/delete and print-to-PDF concept handover
- Interactive Three.js 3D house massing model with orbit/zoom controls, room arrangement and floor-count context (concept model, not a photorealistic architectural render)
- Supabase email sign-up/sign-in component and customer-owned design table with Row Level Security; cloud account features activate after project configuration
- Design brief handoff to WhatsApp (official Monarch number still needs configuration)
- Contact page and consultation booking integration placeholders
- Admin route clearly marked as not yet authenticated
- No fabricated property inventory, testimonials, prices, approvals, amenities or construction guarantees

Customer account activation steps are documented in [`docs/CUSTOMER-ACCOUNTS-SETUP.md`](docs/CUSTOMER-ACCOUNTS-SETUP.md). The SQL schema with per-customer Row Level Security is in [`supabase/schema.sql`](supabase/schema.sql).

## Public preview

The current public preview is published at: https://hafsa-khan01.github.io/Monarch-Marketing/

The site is an early client preview. It is not a production property portal or authenticated admin system.

## Run locally

```bash
npm install
npm run dev
```

> Local development instructions are for later testing in VS Code. `localhost:3000` is not a public GitHub website URL.

## Production work still required
1. Run dependency installation, lint, production build and browser/device QA.
2. Implement secure authentication and role-based admin access.
3. Add PostgreSQL schema, server-side validation, protected APIs and audit logging.
4. Configure the Supabase project, apply `supabase/schema.sql`, and add `NEXT_PUBLIC_SUPABASE_URL` plus `NEXT_PUBLIC_SUPABASE_ANON_KEY` as GitHub Actions repository secrets to activate customer accounts and private cloud-saved designs.
5. Add validated room dimensions, collision constraints, proper multi-floor editing and a dimensioned architect-review package.
6. Replace the current isometric 3D-style massing concept with an approved, detailed 3D model/render when architectural source files are supplied.
7. Connect the client's verified WhatsApp number, email, calendar and hosting/domain accounts.
8. Add actual property inventory, approved photographs, verified location facts and client-approved content.
9. Add privacy policy, consent handling, spam protection, backups and operational monitoring.

The floor-plan editor and isometric house preview are preliminary concept tools, not architectural or structural drawing systems. The print action produces a concept handover sheet only; it is not a professional construction plan. Final dimensions, structural calculations, approvals and cost estimates require qualified professional review. Browser-only saves remain on that device until a customer signs in after Supabase is configured.

**Project status:** Public preview deployed. GitHub Actions static build and Pages deployment have passed for the deployed revision. The remaining production integrations and client-supplied content listed above are still required before launch as a live business platform.
