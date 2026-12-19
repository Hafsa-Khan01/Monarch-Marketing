# Monarch Marketing — Demo Preview

This branch prepares the existing Monarch Marketing website for a controlled client demonstration.

## Demo safety rules

- Property cards, asking prices, rental prices, locations, and photos currently used in the public listing pages are illustrative sample content.
- Do not describe sample records as verified inventory, confirmed availability, approved projects, or live market prices.
- Do not publish customer testimonials unless the client has supplied genuine feedback and permission.
- WhatsApp Click-to-Chat prepares a message; the visitor must review and press **Send** in WhatsApp.
- When Supabase is configured, the public quick-enquiry form also attempts to save a lead to `public.enquiries`. If Supabase is unavailable or the insert fails, the WhatsApp handoff remains available and the form displays a clear status.
- No payment gateway is connected. Payment screens or records must not imply that money was collected.
- The Imagine Your Home page is a preliminary room-layout concept tool, not architectural drawings, structural advice, a BOQ, or construction-ready plans.
- Never add a demo login shortcut or bypass Supabase authentication / Row Level Security.

## Demo configuration

### Public website

The public pages show a persistent **DEMO PREVIEW** notice explaining that listing content and imagery are illustrative.

### Supabase

Configure these public frontend environment variables in the chosen host:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Apply `supabase/schema.sql` in the Supabase SQL editor. Create an administrator through Supabase Auth, then promote that exact account using the documented SQL instruction in the schema file. Never put the `service_role` key in browser code or public repository files.

The enquiry form requires the schema's `enquiries` table and its visitor-insert RLS policy. Before a real client demonstration, submit a test enquiry and verify that it appears in the admin workspace.

### Admin demo

The admin route remains protected by Supabase Auth and the `profiles.role = 'admin'` check. There is intentionally no public demo password and no authentication bypass. Admin screens for customers, bookings, payments and saved designs are still summary/placeholder modules until their detailed management workflows are implemented.

## Current demo limitations

- Property and rental pages now read published `properties` records from Supabase when configured. If no published records are available, they fall back to clearly labelled illustrative demo cards.
- The map panels are visual area selectors, not live geospatial maps or verified property pins.
- Blog content is static editorial sample content; blog authoring and publishing are not yet connected to admin.
- Reviews page intentionally shows no fabricated testimonials.
- Payment gateway, booking workflow, email automation, and Gemini-powered generation are not connected.
- Saved home designs support local browser storage and signed-in Supabase persistence; the visualizer is a concept preview.

## Pre-demo checklist

1. Confirm the client-approved logo, contact details and WhatsApp number.
2. Confirm all public listing cards are visibly marked as illustrative.
3. Configure Supabase environment variables and apply the schema.
4. Create and test the authorised administrator account.
5. Submit a test enquiry; verify database storage and WhatsApp handoff.
6. Test every public navigation link on desktop and mobile.
7. Test the property filters and rental filters.
8. Confirm no payment or customer data is fabricated.
9. Wait for the pull-request validation workflow to complete; it runs TypeScript checking and a production build.
10. Obtain approval before publishing verified listings or presenting the demo as the live business website.
