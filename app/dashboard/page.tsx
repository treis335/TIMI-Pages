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

  return <main className="account-shell">
    <header className="account-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><span className="account-user">{data.user.phone || "Conta TIMI"}</span></header>
    <DashboardClient /><AccountSecurity userId={data.user.id} phone={data.user.phone || ""} />
  </main>;
}
