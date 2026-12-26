import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../../lib/admin";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Sessão de administração inválida." }, { status: 401 });
  }

  try {
    const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
    const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
    if (!base || !key) throw new Error("Missing database configuration");
    const headers = { apikey: key, Authorization: `Bearer ${key}` };
    const profilesQuery = new URLSearchParams({
      select: "id,order_id,slug,name,active,expires_at,created_at",
      order: "created_at.desc",
      limit: "500",
    });
    const profilesResponse = await fetch(`${base}/rest/v1/timi_profiles?${profilesQuery}`, {
      headers, cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    if (!profilesResponse.ok) throw new Error("Profiles lookup failed");
    const profiles = await profilesResponse.json() as {
      id: string; order_id: string; slug: string; name: string;
      active: boolean; expires_at: string; created_at: string;
    }[];
    if (profiles.length === 0) {
      return NextResponse.json({ representatives: [] }, { headers: { "Cache-Control": "no-store" } });
    }

    const orderQuery = new URLSearchParams({
      select: "id,email,whatsapp,status,referred_by_slug,created_at",
      id: `in.(${profiles.map((profile) => profile.order_id).join(",")})`,
      limit: "500",
    });
    const ordersResponse = await fetch(`${base}/rest/v1/timi_orders?${orderQuery}`, {
      headers, cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    if (!ordersResponse.ok) throw new Error("Orders lookup failed");
    const orders = await ordersResponse.json() as {
      id: string; email: string; whatsapp: string; status: string;
      referred_by_slug: string | null; created_at: string;
    }[];
    const ordersById = new Map(orders.map((order) => [order.id, order]));
    const profilesBySlug = new Map(profiles.map((profile) => [profile.slug, profile]));
    const now = Date.now();

    const representatives = profiles.map((profile) => {
      const order = ordersById.get(profile.order_id);
      const referrer = order?.referred_by_slug ? profilesBySlug.get(order.referred_by_slug) : undefined;
      const active = profile.active && new Date(profile.expires_at).getTime() > now;
      return {
        id: profile.id,
        name: profile.name,
        slug: profile.slug,
        email: order?.email || "",
        whatsapp: order?.whatsapp || "",
        orderStatus: order?.status || "unknown",
        active,
        expiresAt: profile.expires_at,
        createdAt: profile.created_at,
        referredBy: referrer?.name || null,
        referredBySlug: order?.referred_by_slug || null,
      };
    });

    return NextResponse.json({ representatives }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar os representantes." }, { status: 503 });
  }
}
