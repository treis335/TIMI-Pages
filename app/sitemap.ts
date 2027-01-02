import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://timipages.pt";
  const paths = ["", "/informacao", "/projeto", "/privacidade", "/cookies", "/termos"];

  return paths.map((path) => ({
    url: new URL(path || "/", base).toString(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.5,
  }));
}
