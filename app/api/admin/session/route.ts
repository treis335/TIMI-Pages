import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";
import { adminCookie, isAdminRequest, sameOrigin } from "../../../../lib/admin";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();
    const allowedEmail = process.env.TIMI_ADMIN_EMAIL?.trim().toLowerCase();
    const signedInEmail = data.user?.email?.trim().toLowerCase();
    const verified = Boolean(data.user?.email_confirmed_at);

    if (error || !allowedEmail || !signedInEmail || signedInEmail !== allowedEmail || !verified) {
      return NextResponse.json(
        { authenticated: false },
        { headers: { "Set-Cookie": adminCookie("clear"), "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(
      { authenticated: true },
      { headers: { "Set-Cookie": adminCookie("set"), "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { authenticated: false },
      { headers: { "Set-Cookie": adminCookie("clear"), "Cache-Control": "no-store" } },
    );
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Pedido não autorizado." }, { status: 403 });
  try {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  } catch {
    // The local admin session is cleared even if the provider session already expired.
  }
  return NextResponse.json({ ok: true }, {
    headers: { "Set-Cookie": adminCookie("clear"), "Cache-Control": "no-store" },
  });
}
