import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";
import { getOrClaimProfile } from "../../../../lib/account";

export const runtime = "nodejs";
const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function getOwnedProfile() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user || !data.user.email_confirmed_at) return null;
  const profile = await getOrClaimProfile(data.user);
  return profile ? { profile } : null;
}
function config() {
  const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!base || !key) throw new Error("Missing server configuration");
  return { base, key };
}
export async function GET() {
  try {
    const owned = await getOwnedProfile();
    if (!owned) return json({ error: "Inicia sessão para continuar." }, 401);
    const { base, key } = config();
    const query = new URLSearchParams({ select: "id,name,email,whatsapp,message,status,created_at", profile_id: "eq." + String(owned.profile.id), order: "created_at.desc", limit: "100" });
    const response = await fetch(base + "/rest/v1/timi_leads?" + query, {
      headers: { apikey: key, Authorization: "Bearer " + key }, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Lead lookup failed");
    return json({ leads: await response.json() });
  } catch { return json({ error: "Não foi possível carregar os contactos." }, 503); }
}
export async function PATCH(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return json({ error: "Pedido não autorizado." }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return json({ error: "Formato inválido." }, 415);
  try {
    const owned = await getOwnedProfile();
    if (!owned) return json({ error: "Inicia sessão para continuar." }, 401);
    const body = await request.json() as Record<string, unknown>;
    const id = typeof body.id === "string" ? body.id : "";
    const status = typeof body.status === "string" ? body.status : "";
    if (!/^[0-9a-f-]{36}$/i.test(id) || !["new","contacted","qualified","not_interested"].includes(status)) return json({ error: "Estado inválido." }, 400);
    const { base, key } = config();
    const query = new URLSearchParams({ id: "eq." + id, profile_id: "eq." + String(owned.profile.id), select: "id,status" });
    const response = await fetch(base + "/rest/v1/timi_leads?" + query, {
      method: "PATCH",
      headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json", Prefer: "return=representation" },
      body: JSON.stringify({ status }), cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Lead update failed");
    const rows = await response.json() as { id: string; status: string }[];
    if (!rows[0]) return json({ error: "Contacto não encontrado." }, 404);
    return json({ lead: rows[0] });
  } catch { return json({ error: "Não foi possível atualizar o contacto." }, 503); }
}

export async function DELETE(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return json({ error: "Pedido não autorizado." }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return json({ error: "Formato inválido." }, 415);
  try {
    const owned = await getOwnedProfile();
    if (!owned) return json({ error: "Inicia sessão para continuar." }, 401);
    const body = await request.json() as Record<string, unknown>;
    const id = typeof body.id === "string" ? body.id : "";
    if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Contacto inválido." }, 400);
    const { base, key } = config();
    const query = new URLSearchParams({ id: "eq." + id, profile_id: "eq." + String(owned.profile.id) });
    const response = await fetch(base + "/rest/v1/timi_leads?" + query, {
      method: "DELETE",
      headers: { apikey: key, Authorization: "Bearer " + key, Prefer: "return=minimal" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Lead delete failed");
    return json({ ok: true });
  } catch {
    return json({ error: "Não foi possível apagar o contacto." }, 503);
  }
}
