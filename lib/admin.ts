import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "timi_admin_session";
const MAX_AGE = 60 * 60 * 8;

function expectedToken() {
  const secret = process.env.TIMI_ADMIN_SECRET || "";
  return secret ? createHmac("sha256", secret).update("timi-pages-admin-session-v1").digest("hex") : "";
}

export function verifyAdminPassword(value: unknown) {
  const secret = process.env.TIMI_ADMIN_SECRET || "";
  if (!secret || typeof value !== "string" || value.length > 512) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function isAdminRequest(request: Request) {
  const expected = expectedToken();
  if (!expected) return false;
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE_NAME}=`));
  const received = match?.slice(COOKIE_NAME.length + 1) || "";
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function adminCookie(value: "set" | "clear") {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  if (value === "clear") return `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`;
  return `${COOKIE_NAME}=${expectedToken()}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${MAX_AGE}${secure}`;
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === new URL(request.url).origin);
}
