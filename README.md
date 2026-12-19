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
- Design brief handoff to the confirmed Monarch WhatsApp contact
- Contact page and consultation booking integration placeholders
- Supabase-authenticated admin workspace with role verification and RLS-protected customer, enquiry, property, booking, payment-ledger and saved-design views
- Demo property and rental cards are labelled illustrative until replaced by published, verified Supabase inventory; no fabricated testimonials, approvals, amenities or construction guarantees

Customer account activation steps are documented in [`docs/CUSTOMER-ACCOUNTS-SETUP.md`](docs/CUSTOMER-ACCOUNTS-SETUP.md). The SQL schema with per-customer Row Level Security is in [`supabase/schema.sql`](supabase/schema.sql).

## Public preview

The previous public preview URL was https://hafsa-khan01.github.io/Monarch-Marketing/. Check the hosting provider and latest successful deployment before sharing it as the current live demo.

The site is a controlled demo preview. Supabase-backed inventory and admin features activate only after the project URL, public key, schema and administrator account are configured and tested.

## Run locally

```bash
npm install
npm run dev
```

> Local development instructions are for later testing in VS Code. `localhost:3000` is not a public GitHub website URL.

## Production work still required
1. Complete TypeScript, production-build and browser/device QA when GitHub Actions runner capacity is available.
2. Configure the Supabase project, apply `supabase/schema.sql`, and add `NEXT_PUBLIC_SUPABASE_URL` plus `NEXT_PUBLIC_SUPABASE_ANON_KEY` as hosting environment variables.
3. Create and verify the authorised admin account and test all RLS-protected workflows.
4. Add server-side enquiry rate limiting / abuse monitoring before accepting unrestricted public traffic.
5. Add validated room dimensions, collision constraints, proper multi-floor editing and a dimensioned architect-review package.
6. Replace the current isometric 3D-style massing concept with an approved, detailed 3D model/render when architectural source files are supplied.
7. Confirm the official WhatsApp contact and hosting/domain settings with the client; email automation and calendar booking remain out of scope until configured.
8. Add actual property inventory, approved photographs, verified location facts and client-approved content.
9. Add privacy policy, consent handling, spam protection, backups and operational monitoring.

The floor-plan editor and isometric house preview are preliminary concept tools, not architectural or structural drawing systems. The print action produces a concept handover sheet only; it is not a professional construction plan. Final dimensions, structural calculations, approvals and cost estimates require qualified professional review. Browser-only saves remain on that device until a customer signs in after Supabase is configured.

**Project status:** Demo-readiness changes are on the `demo/monarch-full-demo` branch and Draft PR #1. The current GitHub Actions validation job is failing before steps/logs are available, so the latest TypeScript check and production build are not yet verified. Do not merge or call the demo production-ready until CI, Supabase integration and browser QA pass.
