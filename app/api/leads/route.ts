import { NextResponse } from "next/server";
import { createHmac } from "node:crypto";

export const runtime = "nodejs";
const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function readLimited(request: Request, maxBytes: number) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("INVALID_BODY");
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) { await reader.cancel(); throw new Error("BODY_TOO_LARGE"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(bytes);
}

export async function POST(request: Request) {
  if (process.env.TIMI_LEADS_ENABLED !== "true") return json({ error: "O formulário de contacto está temporariamente indisponível." }, 410);
  const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  const secret = process.env.TIMI_RATE_LIMIT_SECRET || key;
  if (!base || !key || !secret || secret.length < 32) return json({ error: "O formulário ainda não está configurado." }, 503);
  if (request.headers.get("origin") !== new URL(request.url).origin) return json({ error: "Pedido não autorizado." }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return json({ error: "Formato inválido." }, 415);
  if (Number(request.headers.get("content-length") || 0) > 4096) return json({ error: "Pedido demasiado grande." }, 413);

  try {
    const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      || (process.env.NODE_ENV === "production" ? "" : "local-development");
    if (!ip) return json({ error: "Não foi possível validar o pedido." }, 503);
    const fingerprint = createHmac("sha256", secret).update(ip).digest("hex");
    const rate = await fetch(base + "/rest/v1/rpc/timi_consume_order_rate_limit", {
      method: "POST",
      headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ p_fingerprint: fingerprint, p_limit: 8, p_window_seconds: 900 }),
      cache: "no-store", signal: AbortSignal.timeout(6000),
    });
    if (!rate.ok) throw new Error("RATE_LIMIT_UNAVAILABLE");
    if (await rate.json() !== true) return json({ error: "Atingiste o limite de pedidos. Tenta mais tarde." }, 429);

    const body = JSON.parse(await readLimited(request, 4096)) as Record<string, unknown>;
    const slug = typeof body.slug === "string" ? body.slug.trim().toLowerCase() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const whatsapp = typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!/^[a-z0-9-]{2,60}$/.test(slug) || name.length < 2 || name.length > 80 ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      whatsapp.length > 30 || message.length > 1000 || body.consent !== true) {
      return json({ error: "Confirma os campos obrigatórios e o consentimento." }, 400);
    }
    if (whatsapp && whatsapp.replace(/\D/g, "").length < 6) return json({ error: "Verifica o número de WhatsApp." }, 400);

    const headers = { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" };
    const lookup = new URLSearchParams({ select: "id", slug: "eq." + slug, active: "eq.true", expires_at: "gt." + new Date().toISOString(), limit: "1" });
    const profileResponse = await fetch(base + "/rest/v1/timi_profiles?" + lookup, {
      headers, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!profileResponse.ok) throw new Error("PROFILE_LOOKUP_FAILED");
    const profiles = await profileResponse.json() as { id: string }[];
    if (!profiles[0]) return json({ error: "Esta página já não está ativa." }, 404);

    const saved = await fetch(base + "/rest/v1/timi_leads", {
      method: "POST", headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify({ profile_id: profiles[0].id, name, email, whatsapp: whatsapp || null, message: message || null, consent_at: new Date().toISOString() }),
      cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!saved.ok) throw new Error("LEAD_INSERT_FAILED");
    return json({ ok: true }, 201);
  } catch (error) {
    if (error instanceof Error && error.message === "BODY_TOO_LARGE") return json({ error: "Pedido demasiado grande." }, 413);
    if (error instanceof SyntaxError) return json({ error: "Os dados enviados não são válidos." }, 400);
    if (error instanceof Error && error.name === "TimeoutError") return json({ error: "O serviço demorou demasiado tempo. Tenta novamente." }, 504);
    return json({ error: "Não foi possível enviar o pedido. Tenta novamente." }, 503);
  }
}
