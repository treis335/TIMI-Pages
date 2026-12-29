import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../../lib/admin";

export const runtime = "nodejs";

function config() {
  const url = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing database configuration");
  return { url, key };
}

async function count(url: string, key: string, table: string, filters: Record<string, string>) {
  const query = new URLSearchParams({ select: "id", ...filters });
  const response = await fetch(`${url}/rest/v1/${table}?${query}`, {
    method: "HEAD",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: "count=exact",
      Range: "0-0",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Count query failed");
  const range = response.headers.get("content-range") || "";
  const total = range.split("/")[1];
  return total && total !== "*" ? Number(total) : 0;
}

export async function GET(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  try {
    const { url, key } = config();
    const now = new Date().toISOString();
    const [orders, pendingOrders, opportunityRequests, activeProfiles, pendingRewards, availableRewards] = await Promise.all([
      count(url, key, "timi_orders", { intent: "eq.website" }),
      count(url, key, "timi_orders", { intent: "eq.website", status: "eq.request_received" }),
      count(url, key, "timi_orders", { intent: "eq.opportunity", status: "eq.request_received" }),
      count(url, key, "timi_profiles", { active: "eq.true", expires_at: `gt.${now}` }),
      count(url, key, "timi_referral_rewards", { status: "eq.pending" }),
      count(url, key, "timi_referral_rewards", { status: "eq.available" }),
    ]);
    return NextResponse.json({
      orders, pendingOrders, opportunityRequests, activeProfiles, pendingRewards, availableRewards,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar as estatísticas." }, { status: 503 });
  }
}
