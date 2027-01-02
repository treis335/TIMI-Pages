export const RESERVED_SLUGS = new Set([
  "www", "api", "admin", "app", "checkout", "login", "register",
  " suporte", "support", "help", "mail", "ftp", "status", "billing",
]);

export function normalizeSlug(value: string) {
  return value.trim().toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "");
}

export function validateSlug(value: string) {
  const slug = normalizeSlug(value);
  if (!/^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/.test(slug)) {
    return { valid: false, slug, message: "Usa 3 a 30 caracteres: letras, números e hífen." };
  }
  if (RESERVED_SLUGS.has(slug)) {
    return { valid: false, slug, message: "Este nome está reservado. Escolhe outro." };
  }
  return { valid: true, slug, message: "" };
}

export function isValidTimiUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "timikfu.com" || url.hostname.endsWith(".timikfu.com"));
  } catch {
    return false;
  }
}
