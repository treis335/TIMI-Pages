import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { isAdminRequest, sameOrigin } from "../../../../lib/admin";

export const runtime = "nodejs";

function config() {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("A ligação à base de dados não está configurada.");
  return { url: url.replace(/\/$/, ""), key };
}
const headers = (key: string) => ({
  apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json",
});

export async function GET(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  try {
    const { url, key } = config();
    const query = new URLSearchParams({
      select: "id,name,email,whatsapp,bio,city,photo_url,website_theme,website_layout,referred_by_slug,quoted_amount_cents,status,intent,opportunity_ref_slug,created_at",
      status: "eq.request_received", order: "created_at.desc", limit: "100",
    });
    const response = await fetch(`${url}/rest/v1/timi_orders?${query}`, {
      headers: headers(key), cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Não foi possível carregar os pedidos.");
    return NextResponse.json({ orders: await response.json() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Erro inesperado." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  try {
    const body = await request.json() as { orderId?: unknown };
    const orderId = typeof body.orderId === "string" ? body.orderId : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(orderId)) {
      return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
    }
    const { url, key } = config();
    const lookup = new URLSearchParams({ select: "id,name,intent", id: `eq.${orderId}`, status: "eq.request_received", intent: "eq.website", limit: "1" });
    const orderResponse = await fetch(`${url}/rest/v1/timi_orders?${lookup}`, {
      headers: headers(key), cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!orderResponse.ok) throw new Error("Não foi possível validar o pedido.");
    const rows = await orderResponse.json();
    if (!Array.isArray(rows) || !rows[0]) return NextResponse.json({ error: "Pedido não encontrado ou já tratado." }, { status: 404 });

    const base = String(rows[0].name).normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "promotor";
    const slug = `${base}-${randomUUID().replace(/-/g, "").slice(0, 8)}`;
    const activated = await fetch(`${url}/rest/v1/rpc/timi_admin_activate_order`, {
      method: "POST", headers: headers(key),
      body: JSON.stringify({ p_order_id: orderId, p_slug: slug }),
      cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    if (!activated.ok) {
      console.error("TIMI test activation failed", activated.status, (await activated.text()).slice(0, 300));
      throw new Error("Não foi possível ativar o perfil. Confirma o estado do pedido.");
    }
    const result = await activated.json() as { slug?: string };
    const finalSlug = result.slug || slug;
    return NextResponse.json({ ok: true, slug: finalSlug, url: `/p/${finalSlug}`, mode: "complimentary" });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Erro inesperado." }, { status: 503 });
  }
}
