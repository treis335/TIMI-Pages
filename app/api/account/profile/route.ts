import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";
import { getOrClaimProfile, getReferralStats } from "../../../../lib/account";

export const runtime = "nodejs";

async function authenticatedUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user || !data.user.email_confirmed_at) return null;
  return data.user;
}

export async function GET() {
  try {
    const user = await authenticatedUser();
    if (!user) return NextResponse.json({ error: "Inicia sessão para continuar." }, { status: 401 });
    const profile = await getOrClaimProfile(user);
    if (!profile) return NextResponse.json({ profile: null, stats: null }, { headers: { "Cache-Control": "no-store" } });
    const stats = await getReferralStats(String(profile.order_id));
    const { owner_user_id: _owner, order_id: _order, ...safeProfile } = profile;
    return NextResponse.json({ profile: safeProfile, stats }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar o teu espaço." }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Formato inválido." }, { status: 415 });
  }

  try {
    const user = await authenticatedUser();
    if (!user) return NextResponse.json({ error: "Inicia sessão para continuar." }, { status: 401 });
    const reader = request.body?.getReader();
    if (!reader) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > 4096) {
        await reader.cancel();
        return NextResponse.json({ error: "Pedido demasiado grande." }, { status: 413 });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    const body = JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const bio = typeof body.bio === "string" ? body.bio.trim() : "";
    const whatsapp = typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    const city = typeof body.city === "string" ? body.city.trim() : "";
    const photo = typeof body.photo_url === "string" ? body.photo_url.trim() : "";
    const headline = typeof body.headline === "string" ? body.headline.trim() : "";
    const aboutTitle = typeof body.about_title === "string" ? body.about_title.trim() : "";
    const aboutText = typeof body.about_text === "string" ? body.about_text.trim() : "";
    const ctaLabel = typeof body.cta_label === "string" ? body.cta_label.trim() : "";
    const contactText = typeof body.contact_text === "string" ? body.contact_text.trim() : "";
    const websiteTheme = typeof body.website_theme === "string" ? body.website_theme : "signature";
    const websiteLayout = typeof body.website_layout === "string" ? body.website_layout : "split";
    if (!["split", "portrait-left", "centered"].includes(websiteLayout)) return NextResponse.json({ error: "Escolhe uma composição válida." }, { status: 400 });
    if (!["signature", "editorial", "minimal", "studio", "horizon", "atelier"].includes(websiteTheme)) return NextResponse.json({ error: "Escolhe um modelo válido." }, { status: 400 });
    if (!name || name.length > 80 || !bio || bio.length > 500 || !whatsapp || whatsapp.length > 30 || city.length > 80 || headline.length > 90 || !aboutTitle || aboutTitle.length > 120 || !aboutText || aboutText.length > 1000 || !ctaLabel || ctaLabel.length > 40 || !contactText || contactText.length > 300) {
      return NextResponse.json({ error: "Verifica os campos. Existem limites de caracteres." }, { status: 400 });
    }
    if (photo) {
      try {
        const parsed = new URL(photo);
        if (parsed.protocol !== "https:" || parsed.username || parsed.password || photo.length > 500) throw new Error();
      } catch {
        return NextResponse.json({ error: "A fotografia tem de usar um endereço HTTPS válido." }, { status: 400 });
      }
    }

    const profile = await getOrClaimProfile(user);
    if (!profile) return NextResponse.json({ error: "Ainda não existe uma página ativa associada a este email." }, { status: 404 });

    const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
    const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
    if (!base || !key) throw new Error("Missing server configuration");
    const query = new URLSearchParams({ id: `eq.${String(profile.id)}`, owner_user_id: `eq.${user.id}`, select: "id,order_id,slug,name,bio,whatsapp,city,photo_url,website_theme,website_layout,headline,about_title,about_text,cta_label,contact_text,active,expires_at" });
    const response = await fetch(`${base}/rest/v1/timi_profiles?${query}`, {
      method: "PATCH",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({ name, bio, whatsapp, city: city || null, photo_url: photo || null, website_theme: websiteTheme, website_layout: websiteLayout, headline: headline || null, about_title: aboutTitle, about_text: aboutText, cta_label: ctaLabel, contact_text: contactText }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Update failed");
    const rows = await response.json() as Record<string, unknown>[];
    if (!rows[0]) return NextResponse.json({ error: "Não foi possível guardar a página." }, { status: 409 });
    const { order_id: _order, ...safeProfile } = rows[0];
    return NextResponse.json({ profile: safeProfile }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível guardar as alterações." }, { status: 503 });
  }
}
