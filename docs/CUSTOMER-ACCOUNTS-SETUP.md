# Monarch Supabase setup: customer accounts and admin dashboard

The GitHub Pages site uses Supabase Auth and the browser-safe publishable/anon key. Database Row Level Security (RLS) protects customer and admin data. Never put a Supabase service-role key in GitHub, browser code, or a `NEXT_PUBLIC_` variable.

## 1. Create the Supabase project
1. Create a Supabase project in the client's own Supabase account.
2. Open **Project Settings → API** and copy the Project URL and publishable/anon key.
3. Open **SQL Editor** and run the complete `supabase/schema.sql` script from this repository.
4. In **Authentication → URL Configuration**, set the Site URL to `https://hafsa-khan01.github.io` and add `https://hafsa-khan01.github.io/Monarch-Marketing/**` to allowed redirect URLs.

## 2. Configure GitHub Pages
In repository **Settings → Secrets and variables → Actions**, create these repository secrets:
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase Project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase publishable/anon key.

The GitHub Actions deployment workflow passes these values to the Next.js static build. Push a commit or run the Pages workflow again after saving the secrets.

## 3. Create the first administrator
1. Open the public website and create a customer account using the email address that should own the admin workspace.
2. Confirm the email if Supabase email confirmation is enabled.
3. In Supabase **SQL Editor**, promote only that exact account using the real email address:

```sql
update public.profiles
set role = 'admin'
where email = 'YOUR_REAL_ADMIN_EMAIL';
```

4. Confirm exactly one row was updated. Do not promote an email address you have not verified.
5. Open `https://hafsa-khan01.github.io/Monarch-Marketing/admin/` and sign in with that account.

## 4. Verify
- Add a test property as a draft and confirm it appears in Properties.
- Submit a test enquiry through the public website once the contact form is wired to the `enquiries` table; verify it appears in the admin.
- Confirm a normal customer account cannot open the admin workspace.
- Confirm published properties are public and drafts are visible only to admins.

## What the admin currently connects
- Supabase email/password authentication and admin-role check.
- Live property counts, inventory, rental inventory, and create-property action.
- Live enquiry list and enquiry status updates.
- Live counts for customer profiles, bookings, payments and saved AI designs.

## Remaining production integration
- Detailed customer, booking, payment and AI-design record screens/actions.
- Connect public property search and contact/booking forms to these tables.
- Payment gateway checkout and signed server-side webhooks. Never mark a payment as paid from browser input.
- Production email templates, password reset, MFA policy, backups, monitoring and rate limits.
- Admin account creation/invitation workflow and audit logs.

**Important:** Until the client creates the Supabase project, runs the SQL, and adds the two GitHub Actions secrets, the live admin sign-in cannot authenticate. The frontend must not show sample metrics as business data. No service-role secret is required in the browser.
