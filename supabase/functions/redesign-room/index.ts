import { createClient } from "npm:@supabase/supabase-js@2";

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
  const renderThinkKey = Deno.env.get("RENDERTHINK_API_KEY");
  if (!supabaseUrl || !supabaseAnonKey) return json({ error: "The secure account service is not configured." }, 503);
  if (!renderThinkKey) return json({ error: "AI photo redesign is not connected yet. Add the RenderThink test key as the RENDERTHINK_API_KEY Supabase Edge Function secret." }, 503);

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

  const match = payload.image.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return json({ error: "The uploaded photo must be JPG, PNG or WebP." }, 400);

  const bytes = Uint8Array.from(atob(match[2]), (character) => character.charCodeAt(0));
  if (bytes.byteLength === 0 || bytes.byteLength > 4 * 1024 * 1024) {
    return json({ error: "Please upload a non-empty image smaller than 4 MB." }, 413);
  }

  const now = Date.now();
  const lastRequest = recentRequests.get(auth.user.id) ?? 0;
  if (now - lastRequest < MIN_REQUEST_INTERVAL_MS) {
    return json({ error: "Please wait 30 seconds before generating another concept." }, 429);
  }

  const roomBrief = typeof payload.brief === "string" ? payload.brief.trim().slice(0, 400) : "";
  const isOutdoor = ["Garden", "Porch", "Terrace"].includes(payload.room);
  const prompt = [
    "Redesign this real " + payload.room.toLowerCase() + " photograph into a polished, realistic residential design concept.",
    "Design style: " + payload.style + ".",
    "Preserve the original camera framing, perspective, room geometry, walls, ceiling, floor, windows, doors and structural openings.",
    "Make a coherent visual redesign through furniture, finishes, materials, colour, lighting and decor while keeping the existing architecture recognisable.",
    "Do not add text, logos, people, watermarks or extra rooms.",
    roomBrief ? "Additional client preferences: " + roomBrief : "",
  ].filter(Boolean).join(" ");

  const form = new FormData();
  const extension = match[1] === "image/jpeg" ? "jpg" : match[1].slice("image/".length);
  form.append("image", new Blob([bytes], { type: match[1] }), "room-photo." + extension);
  form.append("mode", "prompt");
  form.append("quality", "1k");
  form.append("prompt", prompt);

  try {
    const response = await fetch("https://api.renderthink.com/v1/edits", {
      method: "POST",
      headers: { Authorization: "Bearer " + renderThinkKey },
      body: form,
      signal: AbortSignal.timeout(180_000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
      const providerMessage = result?.error?.message || result?.message || result?.error || "The RenderThink provider rejected the request.";
      const status = response.status === 401 || response.status === 403 ? 502 : response.status === 429 ? 429 : 502;
      return json({ error: typeof providerMessage === "string" ? providerMessage : "The RenderThink provider could not process this image." }, status);
    }

    const outputUrl = result?.output?.[0]?.url;
    if (!outputUrl || typeof outputUrl !== "string" || !outputUrl.startsWith("https://")) {
      return json({ error: "RenderThink completed the request but did not return a usable image. Please try again." }, 502);
    }

    recentRequests.set(auth.user.id, now);
    return json({
      image: outputUrl,
      room: payload.room,
      style: payload.style,
      testMode: result?.livemode === false,
      expiresAt: result?.output?.[0]?.url_expires_at ?? null,
    });
  } catch (error) {
    console.error("RenderThink room photo redesign failed", error);
    return json({ error: "The RenderThink service could not complete the image edit. Please try again shortly." }, 502);
  }
});
