import { randomUUID } from "node:crypto";

type AuthUser = { id: string; user_metadata?: Record<string, unknown> };
const PROFILE_SELECT = "id,order_id,slug,name,bio,whatsapp,city,photo_url,website_theme,website_layout,headline,about_title,about_text,cta_label,contact_text,active,expires_at,owner_user_id";

function serviceConfig() {
  const url = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("A ligação segura à base de dados não está configurada.");
  return { url, key };
}

async function rest(path: string, init: RequestInit = {}) {
  const { url, key } = serviceConfig();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...(init.headers || {}) },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Não foi possível consultar a conta.");
  return response.status === 204 ? [] : response.json();
}

function makeSlug(value: string) {
  const base = value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "pagina";
  return `${base}-${randomUUID().replace(/-/g, "").slice(0, 8)}`;
}

export async function getOrClaimProfile(user: AuthUser) {
  const query = new URLSearchParams({ select: PROFILE_SELECT, owner_user_id: `eq.${user.id}`, limit: "1" });
  const rows = await rest(`timi_profiles?${query}`) as Record<string, unknown>[];
  return rows[0] || null;
}

export async function ensureRepresentativeProfile(user: AuthUser, requestedName?: string) {
  const existing = await getOrClaimProfile(user);
  if (existing) return existing;

  const metadataName = typeof user.user_metadata?.name === "string" ? user.user_metadata.name : "";
  const name = (requestedName || metadataName || "A minha página").trim().slice(0, 80) || "A minha página";
  const payload = {
    order_id: null, owner_user_id: user.id, slug: makeSlug(name), name,
    bio: "", whatsapp: "", city: null, photo_url: null, active: true,
    expires_at: "2099-12-31T23:59:59.000Z",
    website_theme: "signature", website_layout: "split",
    headline: "APRESENTAÇÃO PESSOAL", about_title: "Um pouco sobre mim",
    about_text: "Partilho aqui a minha apresentação e a melhor forma de entrares em contacto comigo.",
    cta_label: "Fala comigo", contact_text: "Se quiseres saber mais, envia-me uma mensagem.",
  };

  try {
    const rows = await rest("timi_profiles?select=" + PROFILE_SELECT, {
      method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(payload),
    }) as Record<string, unknown>[];
    if (rows[0]) return rows[0];
  } catch {
    const raced = await getOrClaimProfile(user);
    if (raced) return raced;
    throw new Error("Não foi possível criar a tua página. Tenta novamente.");
  }
  const raced = await getOrClaimProfile(user);
  if (raced) return raced;
  throw new Error("Não foi possível criar a tua página. Tenta novamente.");
}
