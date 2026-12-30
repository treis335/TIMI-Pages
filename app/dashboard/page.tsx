import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import DashboardClient from "./dashboard-client";
import AccountSecurity from "./security";

export const dynamic = "force-dynamic";
export const metadata = { title: "O meu espaço | TIMI Pages" };

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) redirect("/entrar");
  const phone = typeof data.user.app_metadata?.login_phone === "string" ? data.user.app_metadata.login_phone : "";
  return <main className="account-shell">
    <header className="account-nav">
      <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
      <span className="account-user">{phone || "A tua conta"}</span>
    </header>
    <DashboardClient />
    <AccountSecurity phone={phone}/>
  </main>;
}
