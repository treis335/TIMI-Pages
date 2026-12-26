import { ImageResponse } from "next/og";

export const alt = "Página pessoal TIMI Pages";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Theme = "signature" | "editorial" | "minimal" | "studio" | "horizon" | "atelier";
type Profile = { name: string; bio: string; headline: string | null; website_theme: Theme | null };

const palettes: Record<Theme, {
  background: string;
  accent: string;
  text: string;
  muted: string;
  portrait: string;
  label: string;
}> = {
  signature: {
    background: "linear-gradient(125deg, #08110e 0%, #14251d 58%, #315c3a 100%)",
    accent: "#a8f36b", text: "#f4f8f3", muted: "#c0cec3",
    portrait: "linear-gradient(145deg, #a8c99a, #426d4b)", label: "#b9d1b4",
  },
  editorial: {
    background: "linear-gradient(125deg, #f1e9dd 0%, #e5d7c5 58%, #b99b79 100%)",
    accent: "#8c6745", text: "#29251f", muted: "#655748",
    portrait: "linear-gradient(145deg, #c5a98b, #80694f)", label: "#76614d",
  },
  minimal: {
    background: "linear-gradient(125deg, #ffffff 0%, #f0f6f0 58%, #d7e7d8 100%)",
    accent: "#356b45", text: "#17231b", muted: "#53665a",
    portrait: "linear-gradient(145deg, #dce9dd, #9eb9a0)", label: "#53665a",
  },
  studio: {
    background: "linear-gradient(125deg, #111111 0%, #24201f 58%, #552d25 100%)",
    accent: "#ff704b", text: "#f7f3eb", muted: "#d0c4bd",
    portrait: "linear-gradient(145deg, #ff896b, #6b2e21)", label: "#e5b3a5",
  },
  horizon: {
    background: "linear-gradient(125deg, #edf3fb 0%, #dce8f8 58%, #a9c2eb 100%)",
    accent: "#315fcb", text: "#14243b", muted: "#52647d",
    portrait: "linear-gradient(145deg, #b7d0f7, #597fca)", label: "#526b91",
  },
  atelier: {
    background: "linear-gradient(125deg, #f7f0e7 0%, #ead8c5 58%, #c88768 100%)",
    accent: "#a64f35", text: "#30251f", muted: "#705b4e",
    portrait: "linear-gradient(145deg, #d9ad8b, #9b6049)", label: "#795b4b",
  },
};

const demo: Profile = {
  name: "Alex",
  bio: "Conhece a minha página pessoal.",
  headline: "APRESENTAÇÃO PESSOAL",
  website_theme: "signature",
};

async function getProfile(slug: string): Promise<Profile | null> {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_ANON_KEY;
  if (!url || !key) return slug === "alex-exemplo" ? demo : null;

  const query = new URLSearchParams({
    select: "name,bio,headline,website_theme",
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
  return rows[0] ?? (slug === "alex-exemplo" ? demo : null);
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = await getProfile(slug);
  const name = profile?.name ?? "Página pessoal";
  const bio = profile?.bio ?? "Conhece a minha página pessoal.";
  const headline = profile?.headline || "APRESENTAÇÃO PESSOAL";
  const theme: Theme = profile?.website_theme && profile.website_theme in palettes
    ? profile.website_theme
    : "signature";
  const palette = palettes[theme];
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: "66px 76px",
        background: palette.background,
        color: palette.text, fontFamily: "Arial",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 25, fontWeight: 700 }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: palette.accent, color: theme === "editorial" || theme === "minimal" || theme === "horizon" ? "#ffffff" : "#10170e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 31, fontWeight: 800 }}>t.</div>
            TIMI Pages
          </div>
          <div style={{ fontSize: 17, letterSpacing: 4, color: palette.label }}>PÁGINA PESSOAL</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 50 }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 790 }}>
            <div style={{ color: palette.accent, fontSize: 19, letterSpacing: 4, marginBottom: 22 }}>{headline.slice(0, 48)}</div>
            <div style={{ fontSize: 76, lineHeight: 1.04, fontWeight: 800, letterSpacing: -3, marginBottom: 22 }}>{name.slice(0, 48)}</div>
            <div style={{ color: palette.muted, fontSize: 27, lineHeight: 1.35 }}>{bio.slice(0, 115)}</div>
          </div>
          <div style={{ width: 210, height: 250, flexShrink: 0, borderRadius: theme === "studio" ? "8px 75px 8px 8px" : "48% 48% 28px 28px", border: "7px solid rgba(127,127,127,.16)", background: palette.portrait, display: "flex", alignItems: "center", justifyContent: "center", color: palette.text, fontSize: 82, fontWeight: 800 }}>{initials}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(127,127,127,.24)", paddingTop: 24, color: palette.muted, fontSize: 18 }}>
          <span>Uma apresentação. Um contacto direto.</span>
          <span style={{ color: palette.accent, fontWeight: 700 }}>TIMI PAGES</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
