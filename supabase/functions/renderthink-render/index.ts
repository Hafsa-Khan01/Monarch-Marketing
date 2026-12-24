const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const allowedRooms = new Set(["Living room", "Bedroom", "Kitchen", "Bathroom", "Dining room", "Garden", "Porch", "Terrace"]);
const allowedStyles = new Set(["Warm minimal", "Modern luxury", "Contemporary", "Classic", "Scandinavian", "Natural earthy"]);

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Please sign in to use AI rendering." }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const apiKey = Deno.env.get("RENDERTHINK_API_KEY");
  if (!supabaseUrl || !supabaseAnonKey) return json({ error: "The secure account service is not configured." }, 503);
  if (!apiKey) return json({ error: "The free RenderThink test key has not been connected in Supabase yet." }, 503);
  if (!apiKey.startsWith("rt_test_")) return json({ error: "Only a free RenderThink test key is enabled. Paid rendering is disabled until Monarch approves it." }, 403);

  const { createClient } = await import("npm:@supabase/supabase-js@2");
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const token = authorization.slice("Bearer ".length);
  const { data: auth, error: authError } = await supabase.auth.getUser(token);
  if (authError || !auth.user) return json({ error: "Your session could not be verified. Please sign in again." }, 401);

  let payload: { image?: string; room?: string; style?: string; brief?: string };
  try { payload = await request.json(); } catch { return json({ error: "Invalid request body." }, 400); }
  if (!payload.image || typeof payload.image !== "string" || payload.image.length > 11_500_000) {
    return json({ error: "Please provide a JPG, PNG or WebP image smaller than 8 MB." }, 413);
  }
  if (!payload.room || !allowedRooms.has(payload.room) || !payload.style || !allowedStyles.has(payload.style)) {
    return json({ error: "Choose a supported room type and design style." }, 400);
  }

  const match = payload.image.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return json({ error: "The image must be JPG, PNG or WebP." }, 400);
  const bytes = Uint8Array.from(atob(match[2]), (character) => character.charCodeAt(0));
  if (bytes.byteLength > 8 * 1024 * 1024) return json({ error: "Please use an image smaller than 8 MB." }, 413);

  const file = new File([bytes], "monarch-room-concept." + (match[1] === "image/jpeg" ? "jpg" : match[1].split("/")[1]), { type: match[1] });
  const form = new FormData();
  form.append("image", file);
  form.append("quality", "1k");
  form.append("outcome", "version");
  const place = ["Garden", "Porch", "Terrace"].includes(payload.room) ? "exterior" : "interior";
  form.append("settings", JSON.stringify({ place, moment: "afternoon", palette: "warm" }));
  form.append("metadata", JSON.stringify({ room: payload.room, requested_style: payload.style, brief: (payload.brief ?? "").slice(0, 300) }));

  try {
    const response = await fetch("https://api.renderthink.com/v1/renders", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey },
      body: form,
      signal: AbortSignal.timeout(240_000),
    });
    const result = await response.json();
    if (!response.ok) {
      console.error("RenderThink rejected generation", response.status, result?.code);
      return json({ error: response.status === 401 ? "The RenderThink test key is invalid. Check the Supabase secret." : response.status === 403 ? "The test key is missing the Renders permission." : "RenderThink could not process this image. Please check the test key and image, then try again." }, response.status >= 500 ? 502 : response.status);
    }
    const imageUrl = result?.output?.[0]?.url;
    if (!imageUrl || result?.status !== "succeeded") return json({ error: "The rendering provider did not return a completed image." }, 502);
    return json({ image: imageUrl, testMode: result?.livemode === false, expiresAt: result?.output?.[0]?.url_expires_at ?? null });
  } catch (error) {
    console.error("RenderThink request failed", error);
    return json({ error: "The rendering service timed out or could not be reached. Please try again." }, 502);
  }
});
