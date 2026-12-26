import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../../lib/supabase/server";
import { getOrClaimProfile } from "../../../../../lib/account";

export const runtime = "nodejs";

const MAX_BYTES = 4 * 1024 * 1024;
const BUCKET = "timi-profile-photos";

async function authenticatedUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user || !data.user.email_confirmed_at) return null;
  return data.user;
}

function detectImage(bytes: Uint8Array): { mime: string; extension: string } | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { mime: "image/jpeg", extension: "jpg" };
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) return { mime: "image/png", extension: "png" };
  if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") return { mime: "image/webp", extension: "webp" };
  return null;
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  }
  if (!(request.headers.get("content-type") || "").toLowerCase().includes("multipart/form-data")) {
    return NextResponse.json({ error: "Formato de imagem inválido." }, { status: 415 });
  }
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BYTES + 64 * 1024) {
    return NextResponse.json({ error: "A imagem não pode ultrapassar 4 MB." }, { status: 413 });
  }

  try {
    const user = await authenticatedUser();
    if (!user) return NextResponse.json({ error: "Inicia sessão para continuar." }, { status: 401 });
    const profile = await getOrClaimProfile(user);
    if (!profile) return NextResponse.json({ error: "Ainda não existe uma página ativa associada a este email." }, { status: 404 });

    const reader = request.body?.getReader();
    if (!reader) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES + 64 * 1024) {
        await reader.cancel();
        return NextResponse.json({ error: "A imagem não pode ultrapassar 4 MB." }, { status: 413 });
      }
      chunks.push(value);
    }
    const body = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
    const boundedRequest = new Request(request.url, { method: "POST", headers: request.headers, body });
    const form = await boundedRequest.formData();
    const file = form.get("photo");
    if (!(file instanceof File)) return NextResponse.json({ error: "Seleciona uma fotografia." }, { status: 400 });
    if (file.size < 1 || file.size > MAX_BYTES) return NextResponse.json({ error: "A imagem não pode ultrapassar 4 MB." }, { status: 413 });

    const bytes = new Uint8Array(await file.arrayBuffer());
    const detected = detectImage(bytes);
    if (!detected || file.type !== detected.mime) {
      return NextResponse.json({ error: "O ficheiro não é uma imagem JPG, PNG ou WebP válida." }, { status: 400 });
    }

    const base = process.env.TIMI_SUPABASE_URL?.replace(/\/$/, "");
    const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
    if (!base || !key) throw new Error("Missing server configuration");

    const path = `${String(profile.id)}/${crypto.randomUUID()}.${detected.extension}`;
    const upload = await fetch(`${base}/storage/v1/object/${BUCKET}/${path}`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": detected.mime, "Cache-Control": "31536000" },
      body: bytes,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!upload.ok) throw new Error("Storage upload failed");

    const photoUrl = `${base}/storage/v1/object/public/${BUCKET}/${path}`;
    const query = new URLSearchParams({
      id: `eq.${String(profile.id)}`,
      owner_user_id: `eq.${user.id}`,
      select: "id",
    });
    const update = await fetch(`${base}/rest/v1/timi_profiles?${query}`, {
      method: "PATCH",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" },
      body: JSON.stringify({ photo_url: photoUrl }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!update.ok) throw new Error("Profile photo update failed");
    const rows = await update.json() as { id: string }[];
    if (!rows[0]) throw new Error("Profile photo update did not match an owned profile");

    return NextResponse.json({ photo_url: photoUrl }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar a fotografia. Tenta novamente." }, { status: 503 });
  }
}
