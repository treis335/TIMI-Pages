import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../lib/supabase/server";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  const code = url.searchParams.get("code");

  try {
    const supabase = await createSupabaseServerClient();
    if (tokenHash && (type === "email" || type === "signup")) {
      const { error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type,
      });
      if (error) return NextResponse.redirect(new URL("/entrar?status=expired-link", url.origin));
    } else if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) return NextResponse.redirect(new URL("/entrar?status=expired-link", url.origin));
    } else {
      return NextResponse.redirect(new URL("/entrar?status=invalid-link", url.origin));
    }

    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user?.email_confirmed_at) {
      return NextResponse.redirect(new URL("/entrar?status=verify-email", url.origin));
    }
    const adminEmail = process.env.TIMI_ADMIN_EMAIL?.trim().toLowerCase();
    const signedInEmail = data.user.email?.trim().toLowerCase();
    const destination = adminEmail && signedInEmail === adminEmail ? "/admin" : "/dashboard";
    return NextResponse.redirect(new URL(destination, url.origin));
  } catch {
    return NextResponse.redirect(new URL("/entrar?status=auth-error", url.origin));
  }
}
