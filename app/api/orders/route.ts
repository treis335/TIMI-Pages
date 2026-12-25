import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "O registo de pedidos ainda não está configurado." }, { status: 503 });

  const origin = request.headers.get("origin");
  if (origin && new URL(request.url).origin !== origin) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });

  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim().slice(0, 70);
    const email = String(body.email ?? "").trim().toLowerCase().slice(0, 150);
    const whatsapp = String(body.whatsapp ?? "").trim().slice(0, 30);
    const bio = String(body.bio ?? "").trim().slice(0, 450);
    const city = String(body.city ?? "").trim().slice(0, 80);
    const photo = String(body.photoUrl ?? "").trim().slice(0, 500);
    const consent = body.consent === true;
    let referredBy = typeof body.referredBy === "string" && /^[a-z0-9-]{2,60}$/i.test(body.referredBy) ? body.referredBy.toLowerCase() : null;

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !whatsapp || !bio || !consent) {
      return NextResponse.json({ error: "Confirma os campos obrigatórios e o consentimento." }, { status: 400 });
    }
    if (photo && !/^https:\/\//i.test(photo)) return NextResponse.json({ error: "A fotografia tem de usar HTTPS." }, { status: 400 });

    const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" };
    if (referredBy) {
      const lookup = new URLSearchParams({ select: "slug,order_id", slug: `eq.${referredBy}`, active: "eq.true", expires_at: `gt.${new Date().toISOString()}`, limit: "1" });
      const profile = await fetch(`${url}/rest/v1/timi_profiles?${lookup}`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store" });
      if (!profile.ok) throw new Error("Não foi possível validar o link de recomendação.");
      const matches = await profile.json();
      if (!Array.isArray(matches) || matches.length === 0) return NextResponse.json({ error: "Este link de recomendação já não está ativo." }, { status: 400 });
      const ownerQuery = new URLSearchParams({ select: "email", id: `eq.${matches[0].order_id}`, limit: "1" });
      const ownerResponse = await fetch(`${url}/rest/v1/timi_orders?${ownerQuery}`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store" });
      if (!ownerResponse.ok) throw new Error("Não foi possível validar o representante.");
      const owners = await ownerResponse.json();
      if (owners[0]?.email?.toLowerCase() === email) return NextResponse.json({ error: "Não podes utilizar o teu próprio link de recomendação." }, { status: 400 });
    }
    const id = randomUUID();
    const saved = await fetch(`${url}/rest/v1/timi_orders`, {
      method: "POST", headers,
      body: JSON.stringify({ id, name, email, whatsapp, bio, city: city || null, photo_url: photo || null, status: "request_received", referred_by_slug: referredBy, purchase_amount_cents: referredBy ? 5000 : 10000, consent_at: new Date().toISOString() }),
      cache: "no-store",
    });
    if (!saved.ok) {
      const detail = await saved.text();
      console.error("TIMI Pages order insert failed", saved.status, detail);
      throw new Error("Não foi possível guardar o pedido. Tenta novamente.");
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Erro inesperado." }, { status: 500 });
  }
}
