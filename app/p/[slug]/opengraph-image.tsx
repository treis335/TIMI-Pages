import { ImageResponse } from "next/og";

export const alt = "Página pessoal TIMI Pages";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Profile = { name: string; bio: string; headline: string | null };

async function getProfile(slug: string): Promise<Profile | null> {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_ANON_KEY;
  if (!url || !key) return slug === "alex-exemplo"
    ? { name: "Alex", bio: "Conhece a minha página pessoal.", headline: "APRESENTAÇÃO PESSOAL" }
    : null;

  const query = new URLSearchParams({
    select: "name,bio,headline",
    slug: `eq.${slug}`,
    active: "eq.true",
    expires_at: `gt.${new Date().toISOString()}`,
    limit: "1",
  });
  const response = await fetch(`${url}/rest/v1/timi_public_profiles?${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    cache: "no-store",
  });
  if (!response.ok) return null;
  const rows = await response.json();
  return rows[0] ?? (slug === "alex-exemplo"
    ? { name: "Alex", bio: "Conhece a minha página pessoal.", headline: "APRESENTAÇÃO PESSOAL" }
    : null);
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = await getProfile(slug);
  const name = profile?.name ?? "Página pessoal";
  const bio = profile?.bio ?? "Conhece a minha página pessoal.";
  const headline = profile?.headline || "APRESENTAÇÃO PESSOAL";
  const initials = name.trim().split(/\\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: "66px 76px",
        background: "linear-gradient(125deg, #08110e 0%, #14251d 58%, #315c3a 100%)",
        color: "#f4f8f3", fontFamily: "Arial",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 25, fontWeight: 700 }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: "#a8f36b", color: "#10170e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 31, fontWeight: 800 }}>t.</div>
            TIMI Pages
          </div>
          <div style={{ fontSize: 17, letterSpacing: 4, color: "#b9d1b4" }}>PÁGINA PESSOAL</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 50 }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 790 }}>
            <div style={{ color: "#a8f36b", fontSize: 19, letterSpacing: 4, marginBottom: 22 }}>{headline.slice(0, 48)}</div>
            <div style={{ fontSize: 76, lineHeight: 1.04, fontWeight: 800, letterSpacing: -3, marginBottom: 22 }}>{name.slice(0, 48)}</div>
            <div style={{ color: "#c0cec3", fontSize: 27, lineHeight: 1.35 }}>{bio.slice(0, 115)}</div>
          </div>
          <div style={{ width: 210, height: 250, flexShrink: 0, borderRadius: "48% 48% 28px 28px", border: "7px solid rgba(255,255,255,.16)", background: "linear-gradient(145deg, #a8c99a, #426d4b)", display: "flex", alignItems: "center", justifyContent: "center", color: "#102018", fontSize: 82, fontWeight: 800 }}>{initials}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,.2)", paddingTop: 24, color: "#c1d1c4", fontSize: 18 }}>
          <span>Uma apresentação. Um contacto direto.</span>
          <span style={{ color: "#a8f36b", fontWeight: 700 }}>TIMI PAGES</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
