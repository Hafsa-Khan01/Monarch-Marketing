# Monarch customer accounts and cloud design setup

The website is deployed as a static GitHub Pages site. Customer authentication and private design storage use Supabase from the browser; the public anon key is expected to be exposed to the browser and is protected by the table's Row Level Security policies. Never put a Supabase service-role key in this repository or in a `NEXT_PUBLIC_` variable.

## 1. Create the Supabase project
1. Create a Supabase project in the client's own account.
2. Open **Project Settings → API** and copy the Project URL and publishable/anon key.
3. Open **SQL Editor** and run the complete `supabase/schema.sql` script from this repository.
4. In **Authentication → URL Configuration**, add the deployed GitHub Pages URL as the Site URL and add the Imagine page URL to the allowed redirect URLs if email confirmation is enabled.

## 2. Configure GitHub Pages build
In the repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:
- `NEXT_PUBLIC_SUPABASE_URL` — the Supabase Project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — the Supabase publishable/anon key.

The GitHub Actions workflow passes these values to the static build. Push a new commit or manually run the Pages workflow after adding them.

## 3. Verify
1. Open the public site's Imagine Your Home page.
2. Create a test customer account and confirm the email if Supabase email confirmation is enabled.
3. Sign in, save a named design, refresh the page, and verify it remains in the account design library.
4. Create a second test account and confirm it cannot see the first account's designs.
5. Test delete and sign-out.

## Current limitations
- Without the two GitHub Actions secrets and SQL setup, sign-up/sign-in and cloud sync remain unavailable. Browser-local design saves still work.
- Supabase Auth email delivery and production redirect URLs must be configured in the client's Supabase project.
- The current house view is an interactive Three.js 3D massing model with orbit/zoom controls and generated room geometry. It is not a photorealistic architectural render; detailed finishes, exact construction geometry and a client-approved model require architectural source files.
- Print concept plan is a preliminary concept handover only. It is not a professional architectural, structural, permit or construction drawing. A qualified architect/engineer must prepare and approve those deliverables.
