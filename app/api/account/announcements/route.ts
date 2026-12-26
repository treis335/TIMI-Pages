import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";
import { getOrClaimProfile } from "../../../../lib/account";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user || !data.user.email_confirmed_at) return NextResponse.json({ error: "Inicia sessão para continuar." }, { status: 401 });
    const profile = await getOrClaimProfile(data.user);
    if (!profile) return NextResponse.json({ announcements: [] }, { headers: { "Cache-Control": "no-store" } });
    const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
    const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
    if (!base || !key) throw new Error("Missing database configuration");
    const query = new URLSearchParams({ select: "id,title,body,category,published_at", published: "eq.true", order: "published_at.desc", limit: "30" });
    const response = await fetch(`${base}/rest/v1/timi_announcements?${query}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Announcement lookup failed");
    return NextResponse.json({ announcements: await response.json() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar as novidades." }, { status: 503 });
  }
}
