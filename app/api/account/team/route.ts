import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";
import { getOrClaimProfile } from "../../../../lib/account";

export const runtime = "nodejs";

type Order = { id: string; status: string; created_at: string; payment_confirmed_at: string | null };

async function countOrders(base: string, headers: Record<string, string>, filters: Record<string, string>) {
  const query = new URLSearchParams({ select: "id", ...filters });
  const response = await fetch(`${base}/rest/v1/timi_orders?${query}`, {
    method: "HEAD",
    headers: { ...headers, Prefer: "count=exact", Range: "0-0" },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Team order count failed");
  const total = response.headers.get("content-range")?.split("/")[1];
  return total && total !== "*" ? Number(total) : 0;
}

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user || !data.user.email_confirmed_at) return NextResponse.json({ error: "Inicia sessão para continuar." }, { status: 401 });
    const profile = await getOrClaimProfile(data.user);
    if (!profile) return NextResponse.json({ error: "Ainda não existe uma página ativa associada a esta conta." }, { status: 404 });

    const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
    const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
    if (!base || !key) throw new Error("Missing server configuration");
    const headers = { apikey: key, Authorization: `Bearer ${key}` };
    const referralFilter = { referred_by_order_id: `eq.${String(profile.order_id)}` };

    const ordersQuery = new URLSearchParams({
      select: "id,status,created_at,payment_confirmed_at",
      ...referralFilter,
      order: "created_at.desc",
      limit: "500",
    });
    const ordersResponse = await fetch(`${base}/rest/v1/timi_orders?${ordersQuery}`, {
      headers, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!ordersResponse.ok) throw new Error("Team orders lookup failed");
    const orders = await ordersResponse.json() as Order[];

    const [totalOrders, confirmedSales, pendingOrders] = await Promise.all([
      countOrders(base, headers, referralFilter),
      countOrders(base, headers, { ...referralFilter, payment_confirmed_at: "not.is.null" }),
      countOrders(base, headers, { ...referralFilter, status: "eq.request_received" }),
    ]);

    let members: { id: string; name: string; slug: string | null; status: string; created_at: string; active: boolean; paid: boolean }[] = [];
    if (orders.length > 0) {
      const profilesQuery = new URLSearchParams({
        select: "order_id,name,slug,photo_url,active,expires_at",
        order_id: `in.(${orders.map((order) => order.id).join(",")})`,
        limit: "500",
      });
      const profilesResponse = await fetch(`${base}/rest/v1/timi_profiles?${profilesQuery}`, {
        headers, cache: "no-store", signal: AbortSignal.timeout(8000),
      });
      if (!profilesResponse.ok) throw new Error("Team profiles lookup failed");
      const profiles = await profilesResponse.json() as { order_id: string; name: string; slug: string; photo_url: string | null; active: boolean; expires_at: string }[];
      const byOrder = new Map(profiles.map((item) => [item.order_id, item]));
      members = orders.map((order) => {
        const member = byOrder.get(order.id);
        return {
          id: order.id,
          name: member?.name || "Novo representante",
          slug: member?.slug || null,
          photo_url: member?.photo_url || null,
          status: order.status,
          created_at: order.created_at,
          active: Boolean(member?.active && new Date(member.expires_at).getTime() > Date.now()),
          paid: Boolean(order.payment_confirmed_at),
        };
      });
    }

    return NextResponse.json({
      members,
      summary: {
        totalOrders,
        confirmedSales,
        pendingOrders,
        activePages: members.filter((member) => member.active).length,
        truncated: totalOrders > orders.length,
      },
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar a equipa." }, { status: 503 });
  }
}
