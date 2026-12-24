# Monarch AI room rendering — free test setup

The Interiors Studio uses one Supabase Edge Function, `renderthink-render`, for both uploaded room photos and snapshots from the interactive Three.js studio.

## Provider and cost protection

- Provider: RenderThink API, `POST https://api.renderthink.com/v1/renders`.
- The function accepts **only** an API key beginning with `rt_test_`. It rejects `rt_live_` keys, so this repository version cannot initiate paid generations.
- RenderThink test mode is free, requires no card, and returns a watermarked sample image rather than a real photorealistic render. It verifies the integration flow only.
- Live rendering is listed from €0.14 per 1K render, excluding tax. It remains disabled until Monarch explicitly approves paid use.
- Test output URLs expire after 15 minutes. RenderThink says uploaded images and results are deleted 24 hours after generation.

## One-time setup

1. Create a RenderThink account and organization at https://developers.renderthink.com/en.
2. Create a **test** API key with the **Renders** permission. Confirm it starts with `rt_test_`.
3. In Supabase Dashboard, open **Edge Functions → Secrets** and add:
   - Name: `RENDERTHINK_API_KEY`
   - Value: your `rt_test_...` key
4. From the repository root, link the existing Supabase project and deploy:
   ```bash
   supabase login
   supabase link --project-ref YOUR_SUPABASE_PROJECT_REF
   supabase functions deploy renderthink-render
   ```
5. Keep JWT verification enabled. Never put the API key in GitHub, browser variables or client-side code.

The user must be signed in. The browser sends the selected image (or current 3D canvas snapshot) to the authenticated Edge Function. The provider key stays server-side.

## Notes

- The 3D canvas remains an interactive concept builder. The new rendering action sends a snapshot to the provider; it does not replace the 3D scene.
- In test mode, the returned sample is watermarked and is not a photorealistic result. Real photorealistic rendering requires a live key and prepaid balance; do not enable these without explicit approval.
- Generated imagery is inspiration only, not a measured plan, construction drawing or structural guarantee.
