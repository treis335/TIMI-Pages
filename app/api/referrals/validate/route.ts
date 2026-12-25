import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug")?.trim().toLowerCase() || "";
  if (!/^[a-z0-9-]{2,60}$/.test(slug)) {
    return NextResponse.json({ valid: false }, { headers: { "Cache-Control": "no-store" } });
  }

  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return NextResponse.json({ valid: false, configured: false }, { headers: { "Cache-Control": "no-store" } });
  }

  try {
    const query = new URLSearchParams({
      select: "slug",
      slug: `eq.${slug}`,
      active: "eq.true",
      expires_at: `gt.${new Date().toISOString()}`,
      limit: "1",
    });
    const response = await fetch(`${url}/rest/v1/timi_public_profiles?${query}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error("Referral lookup failed");
    const rows = await response.json();
    return NextResponse.json(
      { valid: Array.isArray(rows) && rows.length === 1 },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ valid: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
