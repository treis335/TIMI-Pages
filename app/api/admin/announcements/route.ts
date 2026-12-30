import { NextResponse } from "next/server";
import { isAdminRequest, sameOrigin } from "../../../../lib/admin";

export const runtime = "nodejs";

function config() {
  const url = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing database configuration");
  return { url, headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" } };
}

export async function GET(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  try {
    const { url, headers } = config();
    const query = new URLSearchParams({ select: "id,title,body,category,published,published_at,created_at", order: "published_at.desc", limit: "100" });
    const response = await fetch(`${url}/rest/v1/timi_announcements?${query}`, { headers, cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Announcement lookup failed");
    return NextResponse.json({ announcements: await response.json() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar as publicações." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return NextResponse.json({ error: "Formato inválido." }, { status: 415 });
  try {
    const body = await request.json() as Record<string, unknown>;
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const message = typeof body.body === "string" ? body.body.trim() : "";
    const category = typeof body.category === "string" ? body.category : "update";
    if (title.length < 3 || title.length > 120 || message.length < 3 || message.length > 3000 || !["product", "update", "campaign", "news"].includes(category)) {
      return NextResponse.json({ error: "Verifica o título, mensagem e categoria." }, { status: 400 });
    }
    const { url, headers } = config();
    const response = await fetch(`${url}/rest/v1/timi_announcements?select=id,title,body,category,published,published_at,created_at`, {
      method: "POST",
      headers: { ...headers, Prefer: "return=representation" },
      body: JSON.stringify({ title, body: message, category, published: true, published_at: new Date().toISOString() }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Announcement insert failed");
    const rows = await response.json() as unknown[];
    return NextResponse.json({ announcement: rows[0] }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível publicar a novidade." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  try {
    const body = await request.json() as Record<string, unknown>;
    const id = typeof body.id === "string" ? body.id : "";
    if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "Publicação inválida." }, { status: 400 });
    const { url, headers } = config();
    const query = new URLSearchParams({ id: `eq.${id}` });
    const response = await fetch(`${url}/rest/v1/timi_announcements?${query}`, { method: "DELETE", headers, cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Announcement delete failed");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Não foi possível apagar a publicação." }, { status: 503 });
  }
}
