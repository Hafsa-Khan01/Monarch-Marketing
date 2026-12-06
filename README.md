# Monarch Marketing

Private client website starter for Monarch Marketing — property discovery and custom home construction.

## Current foundation
- Next.js App Router + TypeScript
- Balanced luxury visual direction (navy, warm ivory, slate blue, muted gold)
- Responsive public-site foundation
- Guided **Imagine Your Home** brief builder
- Starter room arrangement editor (select a room and move it with arrow controls; add/remove rooms)
- WhatsApp share handoff for the design brief
- Placeholder admin route clearly marked as not yet authenticated
- No fabricated property inventory, testimonials, prices, approvals, or construction guarantees

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Important production work still required
1. Implement secure authentication and role-based admin access.
2. Add PostgreSQL schema, server-side validation, protected APIs and audit logging.
3. Persist design concepts, property listings, inquiries and meeting bookings.
4. Add robust pointer-based drag-and-drop, collision/measurement constraints, multi-floor editing and export.
5. Add real 3D previews only after approved architectural models are provided.
6. Connect the client's verified WhatsApp number, email, calendar and hosting/domain accounts.
7. Add actual property inventory and client-approved imagery/content.

The floor-plan editor is a prototype concept tool, not an architectural or structural drawing system. All designs require qualified professional review.
