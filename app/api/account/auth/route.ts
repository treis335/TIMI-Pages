import { createHash } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";
import { ensureRepresentativeProfile } from "../../../../lib/account";

export const runtime = "nodejs";

function normalizePhone(value: string) {
  const compact = value.trim().replace(/[\s().-]/g, "");
  if (/^9\d{8}$/.test(compact)) return "+351" + compact;
  if (/^00351\d{9}$/.test(compact)) return "+" + compact.slice(2);
  if (/^\+\d{8,15}$/.test(compact)) return compact;
  return "";
}

// The phone is a login name only. It is not verified and no SMS is sent.
// A private deterministic email alias allows password auth without a phone provider.
function phoneIdentityEmail(phone: string) {
  const digest = createHash("sha256").update(phone).digest("hex");
  return `phone-${digest}@accounts.timi-pages.invalid`;
}

function adminClient() {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("A autenticação ainda não está configurada no servidor.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return NextResponse.json({ error: "Formato inválido." }, { status: 415 });

  try {
    const body = await request.json() as { action?: unknown; phone?: unknown; password?: unknown; name?: unknown };
    const action = body.action;
    const phone = typeof body.phone === "string" ? normalizePhone(body.phone) : "";
    const password = typeof body.password === "string" ? body.password : "";
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";

    if (action !== "login" && action !== "register") return NextResponse.json({ error: "Operação inválida." }, { status: 400 });
    if (!phone) return NextResponse.json({ error: "Número de telemóvel inválido. Em Portugal, escreve os 9 dígitos." }, { status: 400 });
    if (password.length < 8 || password.length > 128) return NextResponse.json({ error: "A palavra-passe deve ter entre 8 e 128 caracteres." }, { status: 400 });
    if (action === "register" && name.length < 2) return NextResponse.json({ error: "Indica o teu nome." }, { status: 400 });

    const email = phoneIdentityEmail(phone);
    if (action === "register") {
      const { error: createError } = await adminClient().auth.admin.createUser({
        email, password, email_confirm: true,
        user_metadata: { name },
        app_metadata: { login_phone: phone, login_method: "phone_password" },
      });
      if (createError) {
        if (createError.code === "email_exists" || /already|exists|registered/i.test(createError.message)) {
          return NextResponse.json({ error: "Este número já tem uma conta. Escolhe «Entrar»." }, { status: 409 });
        }
        console.error("TIMI account creation failed", createError.code || "unknown");
        return NextResponse.json({ error: "Não foi possível criar a conta. Tenta novamente mais tarde." }, { status: 400 });
      }
    }

    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      return NextResponse.json({ error: action === "login" ? "Número ou palavra-passe incorretos." : "A conta foi criada, mas não foi possível iniciar sessão. Tenta entrar novamente." }, { status: 401 });
    }

    await ensureRepresentativeProfile(data.user, name || undefined);
    return NextResponse.json({ authenticated: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("TIMI account auth error", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({
      error: error instanceof Error && error.message.includes("configurada") ? error.message : "Não foi possível concluir a autenticação. Verifica a ligação e tenta novamente.",
    }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
