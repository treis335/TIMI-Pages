import { NextResponse } from "next/server";
import { createHmac, randomUUID } from "node:crypto";

export const runtime = "nodejs";

const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function readLimited(request: Request, maxBytes: number): Promise<string> {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error("BODY_TOO_LARGE");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(bytes);
}

export async function POST(request: Request) {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  const rateLimitSecret = process.env.TIMI_RATE_LIMIT_SECRET;
  if (!url || !key || !rateLimitSecret || rateLimitSecret.length < 32) return json({ error: "O registo de pedidos ainda não está configurado." }, 503);

  let databaseUrl: URL;
  try {
    databaseUrl = new URL(url);
    if (databaseUrl.protocol !== "https:" && process.env.NODE_ENV === "production") {
      return json({ error: "A configuração segura do registo está incompleta." }, 503);
    }
  } catch {
    return json({ error: "A configuração do registo é inválida." }, 503);
  }

  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return json({ error: "Pedido não autorizado." }, 403);
  }
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return json({ error: "Formato de pedido inválido." }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > 8192) return json({ error: "O pedido excede o tamanho permitido." }, 413);

  try {
    const clientIp = request.headers.get("x-real-ip")
      || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      || (process.env.NODE_ENV === "production" ? "" : "local-development");
    if (!clientIp) return json({ error: "Não foi possível validar a origem do pedido." }, 503);
    const fingerprint = createHmac("sha256", rateLimitSecret).update(clientIp).digest("hex");
    const rateLimit = await fetch(`${url}/rest/v1/rpc/timi_consume_order_rate_limit`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_fingerprint: fingerprint, p_limit: 5, p_window_seconds: 900 }),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!rateLimit.ok) throw new Error("O serviço de registo não está disponível.");
    if (await rateLimit.json() !== true) {
      return json({ error: "Atingiste o limite de pedidos. Tenta novamente mais tarde." }, 429);
    }

    const raw = await readLimited(request, 8192);

    const body: unknown = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return json({ error: "Dados do pedido inválidos." }, 400);
    }
    const data = body as Record<string, unknown>;
    const name = text(data.name, 70);
    const email = text(data.email, 150).toLowerCase();
    const whatsapp = text(data.whatsapp, 30);
    const bio = text(data.bio, 450);
    const city = text(data.city, 80);
    const photo = text(data.photoUrl, 500);
    const themeInput = text(data.websiteTheme, 20);
    const layoutInput = text(data.websiteLayout, 20);
    const websiteTheme = ["signature", "editorial", "minimal", "studio", "horizon", "atelier"].includes(themeInput) ? themeInput : "signature";
    const websiteLayout = ["split", "portrait-left", "centered"].includes(layoutInput) ? layoutInput : "split";
    const consent = data.consent === true;
    const intent = data.intent === "opportunity" ? "opportunity" : "website";
    const referralInput = text(data.referredBy, 60);
    const referredBy = referralInput && /^[a-z0-9-]{2,60}$/i.test(referralInput)
      ? referralInput.toLowerCase()
      : null;

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        whatsapp.replace(/\D/g, "").length < 6 || !bio || !consent) {
      return json({ error: "Confirma os campos obrigatórios e o consentimento." }, 400);
    }

    if (photo) {
      try {
        const photoUrl = new URL(photo);
        if (photoUrl.protocol !== "https:" || photoUrl.username || photoUrl.password) {
          return json({ error: "A fotografia tem de usar um endereço HTTPS válido." }, 400);
        }
      } catch {
        return json({ error: "O endereço da fotografia é inválido." }, 400);
      }
    }

    const headers = {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    };
    let verifiedReferral: string | null = null;
    let verifiedReferralOrderId: string | null = null;

    if (referredBy) {
      const lookup = new URLSearchParams({
        select: "slug,order_id",
        slug: `eq.${referredBy}`,
        active: "eq.true",
        expires_at: `gt.${new Date().toISOString()}`,
        limit: "1",
      });
      const profile = await fetch(`${url}/rest/v1/timi_profiles?${lookup}`, {
        headers,
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (!profile.ok) throw new Error("Não foi possível validar o link de recomendação.");
      const matches = await profile.json();
      if (!Array.isArray(matches) || matches.length === 0) {
        return json({ error: "Este link de recomendação já não está ativo." }, 400);
      }

      const ownerQuery = new URLSearchParams({
        select: "email",
        id: `eq.${matches[0].order_id}`,
        limit: "1",
      });
      const ownerResponse = await fetch(`${url}/rest/v1/timi_orders?${ownerQuery}`, {
        headers,
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (!ownerResponse.ok) throw new Error("Não foi possível validar o representante.");
      const owners = await ownerResponse.json();
      if (!Array.isArray(owners) || !owners[0]?.email) {
        throw new Error("Não foi possível validar o representante.");
      }
      if (String(owners[0].email).toLowerCase() === email) {
        return json({ error: "Não podes utilizar o teu próprio link de recomendação." }, 400);
      }
      verifiedReferral = referredBy;
      verifiedReferralOrderId = String(matches[0].order_id);
    }

    const saved = await fetch(`${url}/rest/v1/timi_orders`, {
      method: "POST",
      headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify({
        id: randomUUID(),
        name,
        email,
        whatsapp,
        bio,
        city: city || null,
        photo_url: photo || null,
        website_theme: websiteTheme,
        website_layout: websiteLayout,
        status: "request_received",
        intent,
        opportunity_ref_slug: intent === "opportunity" ? verifiedReferral : null,
        referred_by_slug: intent === "website" ? verifiedReferral : null,
        referred_by_order_id: intent === "website" ? verifiedReferralOrderId : null,
        quoted_amount_cents: intent === "website" ? (verifiedReferral ? 5000 : 10000) : null,
        consent_at: new Date().toISOString(),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!saved.ok) {
      console.error("TIMI Pages order insert failed", saved.status);
      throw new Error("Não foi possível guardar o pedido. Tenta novamente.");
    }

    return json({ ok: true }, 201);
  } catch (error) {
    if (error instanceof Error && error.message === "BODY_TOO_LARGE") return json({ error: "O pedido excede o tamanho permitido." }, 413);
    if (error instanceof SyntaxError) return json({ error: "O conteúdo do pedido não é válido." }, 400);
    if (error instanceof Error && error.name === "TimeoutError") {
      return json({ error: "O serviço demorou demasiado tempo. Tenta novamente." }, 504);
    }
    return json({
      error: error instanceof Error ? error.message : "Erro inesperado.",
    }, 500);
  }
}
