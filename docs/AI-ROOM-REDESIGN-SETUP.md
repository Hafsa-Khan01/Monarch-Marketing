# AI Room Photo Redesign — activation

The Interiors Studio now includes a photo upload, room/style selectors, an AI redesign action and before/after previews. The browser calls the `redesign-room` Supabase Edge Function; the Hugging Face credential is never sent to the browser.

## Provider and cost

- Model: `black-forest-labs/FLUX.2-dev` through the Hugging Face Inference Provider route `fal-ai`.
- Hugging Face currently lists no monthly Inference Provider credits for Free accounts. Requests require available provider credits or another eligible billing arrangement.
- No credits are purchased or billing enabled by this repository change. Keep the feature inactive until Monarch explicitly chooses to fund AI image generations.
- Users must be signed in. Uploads are limited to JPG, PNG or WebP and 4 MB. The function does not save uploaded or generated photos to Supabase storage.

## One-time activation

1. Create a Hugging Face token with the **Inference Providers** permission and ensure the account has available credits for the selected model/provider.
2. In Supabase Dashboard, open **Edge Functions → Secrets** and add:
   - Name: `HF_TOKEN`
   - Value: the Hugging Face token
3. Deploy this function from the repository root after linking the correct Supabase project:
   ```bash
   supabase login
   supabase link --project-ref YOUR_SUPABASE_PROJECT_REF
   supabase functions deploy redesign-room
   ```
4. Keep Supabase JWT verification enabled. Do not put `HF_TOKEN` in `.env.example`, GitHub, browser variables or client-side code.

If `HF_TOKEN` is not configured, the UI explains that the secure provider connection is not ready. The rest of the 3D studio continues to work.

## Privacy and limitations

The uploaded photo is sent to the configured Hugging Face inference provider for generation. Ask the customer to upload only a photo they have permission to use and avoid images containing private or sensitive information. Generated concepts are visual inspiration only; they are not measured plans, construction drawings or guarantees that the original room structure will be preserved perfectly.
