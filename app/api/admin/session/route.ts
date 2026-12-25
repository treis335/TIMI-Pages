import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { adminCookie, isAdminRequest, sameOrigin, verifyAdminPassword } from "../../../../lib/admin";

export const runtime = "nodejs";

async function consumeLoginAttempt(request: Request) {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  const secret = process.env.TIMI_RATE_LIMIT_SECRET;
  if (!url || !key || !secret || secret.length < 32) return false;

  const ip = request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || (process.env.NODE_ENV === "development" ? "local-development" : "");
  if (!ip) return false;

  const fingerprint = createHmac("sha256", secret).update(`admin-login:${ip}`).digest("hex");
  const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/timi_consume_order_rate_limit`, {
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
  if (!response.ok) return false;
  return await response.json() === true;
}

export async function GET(request: Request) {
  return NextResponse.json(
    { authenticated: isAdminRequest(request) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Formato inválido." }, { status: 415 });
  }
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > 1024) return NextResponse.json({ error: "Pedido demasiado grande." }, { status: 413 });

  try {
    const reader = request.body?.getReader();
    if (!reader) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > 1024) {
        await reader.cancel();
        return NextResponse.json({ error: "Pedido demasiado grande." }, { status: 413 });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    const body = JSON.parse(new TextDecoder().decode(bytes)) as { password?: unknown };

    const allowed = await consumeLoginAttempt(request);
    if (!allowed) {
      return NextResponse.json(
        { error: "Não foi possível validar o acesso ou atingiste o limite. Tenta novamente mais tarde." },
        { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": "900" } },
      );
    }
    if (!verifyAdminPassword(body.password)) {
      return NextResponse.json({ error: "Palavra-passe incorreta." }, { status: 401 });
    }
    return NextResponse.json({ ok: true }, {
      headers: { "Set-Cookie": adminCookie("set"), "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  return NextResponse.json({ ok: true }, {
    headers: { "Set-Cookie": adminCookie("clear"), "Cache-Control": "no-store" },
  });
}
