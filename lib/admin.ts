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
