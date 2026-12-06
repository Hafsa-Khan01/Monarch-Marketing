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
- Interactive room arrangement prototype with pointer-based dragging, add/remove and keyboard-friendly arrow controls
- Design brief handoff to WhatsApp (official Monarch number still needs configuration)
- Contact page and consultation booking integration placeholders
- Admin route clearly marked as not yet authenticated
- No fabricated property inventory, testimonials, prices, approvals, amenities or construction guarantees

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
4. Persist property listings, inquiries, meeting bookings and saved design concepts.
5. Add robust room editor constraints, dimensions, multi-floor editing, plan export and professional review.
6. Add real 3D previews only after approved architectural models are provided.
7. Connect the client's verified WhatsApp number, email, calendar and hosting/domain accounts.
8. Add actual property inventory, approved photographs, verified location facts and client-approved content.
9. Add privacy policy, consent handling, spam protection, backups and operational monitoring.

The floor-plan editor is a preliminary concept tool, not an architectural or structural drawing system. Final designs, dimensions, approvals and cost estimates require qualified professional review.

**Project status:** Public preview deployed. GitHub Actions static build and Pages deployment have passed for the deployed revision. The remaining production integrations and client-supplied content listed above are still required before launch as a live business platform.
