import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "timi_admin_session";
const MAX_AGE = 60 * 60 * 8;

function signature(expiresAt: number, secret: string) {
  return createHmac("sha256", secret)
    .update(`timi-pages-admin-session-v1:${expiresAt}`)
    .digest("hex");
}

export function verifyAdminPassword(value: unknown) {
  const secret = process.env.TIMI_ADMIN_SECRET || "";
  if (!secret || typeof value !== "string" || value.length > 512) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function isAdminRequest(request: Request) {
  const secret = process.env.TIMI_ADMIN_SECRET || "";
  if (!secret) return false;
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.split(";").map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`));
  const [expiresText, received] = (match?.slice(COOKIE_NAME.length + 1) || "").split(".");
  if (!expiresText || !received || !/^\d+$/.test(expiresText)) return false;
  const expiresAt = Number(expiresText);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= now || expiresAt > now + MAX_AGE) return false;
  const expected = signature(expiresAt, secret);
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function adminCookie(value: "set" | "clear") {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  if (value === "clear") return `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`;
  const expiresAt = Math.floor(Date.now() / 1000) + MAX_AGE;
  const secret = process.env.TIMI_ADMIN_SECRET || "";
  return `${COOKIE_NAME}=${expiresAt}.${signature(expiresAt, secret)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${MAX_AGE}${secure}`;
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === new URL(request.url).origin);
}

export async function checkAdminLoginRateLimit(request: Request) {
  const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  const secret = process.env.TIMI_RATE_LIMIT_SECRET || key;
  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || (process.env.NODE_ENV === "production" ? "" : "local-development");
  if (!base || !key || !secret || secret.length < 32 || !ip) return false;
  const fingerprint = createHmac("sha256", secret).update("admin:" + ip).digest("hex");
  try {
    const response = await fetch(base + "/rest/v1/rpc/timi_consume_order_rate_limit", {
      method: "POST",
      headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ p_fingerprint: fingerprint, p_limit: 5, p_window_seconds: 900 }),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return false;
    return await response.json() === true;
  } catch {
    return false;
  }
}
