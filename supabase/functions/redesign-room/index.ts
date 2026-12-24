import { createClient } from "npm:@supabase/supabase-js@2";
import { InferenceClient } from "npm:@huggingface/inference@4.14.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const allowedRooms = new Set(["Living room", "Bedroom", "Kitchen", "Bathroom", "Dining room", "Garden", "Porch", "Terrace"]);
const allowedStyles = new Set(["Warm minimal", "Modern luxury", "Contemporary", "Classic", "Scandinavian", "Natural earthy"]);
const recentRequests = new Map<string, number>();
const MIN_REQUEST_INTERVAL_MS = 30_000;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Please sign in to use AI photo redesign." }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const hfToken = Deno.env.get("HF_TOKEN");
  if (!supabaseUrl || !supabaseAnonKey) return json({ error: "The secure account service is not configured." }, 503);
  if (!hfToken) return json({ error: "AI photo redesign is not connected yet. The existing Hugging Face token (HF_TOKEN) must be added to Supabase Edge Function secrets." }, 503);

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const accessToken = authorization.slice("Bearer ".length);
  const { data: auth, error: authError } = await supabase.auth.getUser(accessToken);
  if (authError || !auth.user) return json({ error: "Your session could not be verified. Please sign in again." }, 401);

  let payload: { image?: string; room?: string; style?: string; brief?: string };
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  if (!payload.image || typeof payload.image !== "string" || payload.image.length > 5_700_000) {
    return json({ error: "Please upload an image smaller than 4 MB." }, 413);
  }
  if (!payload.room || !allowedRooms.has(payload.room) || !payload.style || !allowedStyles.has(payload.style)) {
    return json({ error: "Choose a supported room type and design style." }, 400);
  }

  const match = payload.image.match(/^data:(image\\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return json({ error: "The uploaded photo must be JPG, PNG or WebP." }, 400);

  const bytes = Uint8Array.from(atob(match[2]), (character) => character.charCodeAt(0));
  if (bytes.byteLength > 4 * 1024 * 1024) return json({ error: "Please upload an image smaller than 4 MB." }, 413);

  const roomBrief = typeof payload.brief === "string" ? payload.brief.trim().slice(0, 400) : "";
  const prompt = [
    "Edit the provided real interior or outdoor-space photograph into a polished, realistic interior-design concept.",
    "Preserve the original room geometry, camera angle, windows, doors, structural openings and perspective.",
    "Do not invent extra rooms, change the building structure, add text, logos, people or watermarks.",
    "Space: " + payload.room + ". Design direction: " + payload.style + ".",
    roomBrief ? "Client preferences: " + roomBrief : "",
    "Show a cohesive, tasteful, high-quality residential design with believable materials, furniture, lighting and proportions.",
  ].filter(Boolean).join(" ");

  const now = Date.now();
  const lastRequest = recentRequests.get(auth.user.id) ?? 0;
  if (now - lastRequest < MIN_REQUEST_INTERVAL_MS) return json({ error: "Please wait 30 seconds before generating another concept." }, 429);

  try {
    // Hugging Face's image-text-to-image task expects the prompt inside parameters.
    // Keep the provider call server-side so the HF token is never exposed to visitors.
    const client = new InferenceClient(hfToken);
    const output = await client.imageTextToImage({
      model: "black-forest-labs/FLUX.2-dev",
      provider: "fal-ai",
      inputs: new Blob([bytes], { type: match[1] }),
      parameters: { prompt },
    });

    if (!output || output.size === 0) {
      return json({ error: "The AI provider returned an empty image. Please try another photo." }, 502);
    }

    recentRequests.set(auth.user.id, now);
    const outputBytes = new Uint8Array(await output.arrayBuffer());
    let binary = "";
    for (let offset = 0; offset < outputBytes.length; offset += 0x8000) {
      binary += String.fromCharCode(...outputBytes.subarray(offset, offset + 0x8000));
    }
    return json({ image: "data:" + (output.type || "image/png") + ";base64," + btoa(binary), room: payload.room, style: payload.style });
  } catch (error) {
    console.error("Room photo redesign failed", error);
    return json({ error: "The existing Hugging Face image provider could not complete this render. Check the HF_TOKEN, model/provider access and Hugging Face inference credits, then try again." }, 502);
  }
});
