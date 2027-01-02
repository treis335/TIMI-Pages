import type { MetadataRoute } from "next";

const PAGE_SIZE = 1000;
const MAX_PROFILES = 50000;

async function getPublicProfileSlugs(): Promise<string[]> {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  const slugs: string[] = [];
  const now = new Date().toISOString();

  for (let offset = 0; offset < MAX_PROFILES; offset += PAGE_SIZE) {
    const query = new URLSearchParams({
      select: "slug",
      active: "eq.true",
      expires_at: `gt.${now}`,
      order: "slug.asc",
      limit: String(PAGE_SIZE),
      offset: String(offset),
    });

    try {
      const response = await fetch(
        `${url}/rest/v1/timi_public_profiles?${query}`,
        {
          headers: {
            apikey: key,
            Authorization: `Bearer ${key}`,
          },
          next: { revalidate: 3600 },
        },
      );
      if (!response.ok) return slugs;

      const rows = (await response.json()) as Array<{ slug?: string }>;
      for (const row of rows) {
        if (typeof row.slug === "string" && /^[a-z0-9-]{2,80}$/.test(row.slug)) {
          slugs.push(row.slug);
        }
      }
      if (rows.length < PAGE_SIZE) break;
    } catch {
      return slugs;
    }
  }

  return slugs;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://timipages.pt";
  const staticPages = ["", "/demo", "/preview", "/informacao", "/privacidade", "/cookies", "/termos"].map((path) => ({
    url: new URL(path || "/", base).toString(),
    changeFrequency: path === "" ? "weekly" as const : "monthly" as const,
    priority: path === "" ? 1 : 0.5,
  }));

  const profileSlugs = await getPublicProfileSlugs();
  const profilePages: MetadataRoute.Sitemap = profileSlugs.map((slug) => ({
    url: new URL(`/p/${encodeURIComponent(slug)}`, base).toString(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticPages, ...profilePages];
}
