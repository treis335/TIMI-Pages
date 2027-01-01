import { NextResponse } from "next/server";
import { isAdminRequest, sameOrigin } from "../../../../lib/admin";

export const runtime = "nodejs";

function config() {
  const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!base || !key) throw new Error("Missing database configuration");
  return { base, headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" } };
}

export async function GET(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  try {
    const { base, headers } = config();
    const query = new URLSearchParams({ select: "id,slug,name,active,expires_at,created_at", order: "created_at.desc", limit: "500" });
    const response = await fetch(base + "/rest/v1/timi_profiles?" + query, {
      headers, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Page lookup failed");
    return NextResponse.json({ pages: await response.json() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar as páginas." }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return NextResponse.json({ error: "Formato inválido." }, { status: 415 });
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > 1024) return NextResponse.json({ error: "Pedido demasiado grande." }, { status: 413 });
    const body = JSON.parse(raw) as { id?: unknown; active?: unknown };
    const id = typeof body.id === "string" ? body.id : "";
    if (!/^[0-9a-f-]{36}$/i.test(id) || typeof body.active !== "boolean") return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
    const { base, headers } = config();
    const query = new URLSearchParams({ id: "eq." + id, select: "id,slug,name,active,expires_at,created_at" });
    const response = await fetch(base + "/rest/v1/timi_profiles?" + query, {
      method: "PATCH",
      headers: { ...headers, Prefer: "return=representation" },
      body: JSON.stringify({ active: body.active }),
      cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Page update failed");
    const rows = await response.json() as unknown[];
    if (!rows[0]) return NextResponse.json({ error: "Página não encontrada." }, { status: 404 });
    return NextResponse.json({ page: rows[0] }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível atualizar a página." }, { status: 503 });
  }
}
