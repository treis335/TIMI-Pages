import Link from "next/link";
import LoginForm from "./login-form";

export const metadata = { title: "Entrar na tua conta | TIMI Pages" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const messages: Record<string, string> = {
    "invalid-link": "O acesso não é válido. Tenta novamente.",
    "expired-link": "A sessão expirou. Entra novamente com Google.",
    "verify-email": "A conta Google não devolveu um email verificado.",
    "auth-error": "Não foi possível iniciar sessão com Google. Tenta novamente.",
  };

  return <main className="account-shell">
    <header className="account-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="account-back">Voltar ao início</Link></header>
    <section className="account-auth-card">
      <span className="account-eyebrow">A TUA ÁREA TIMI PAGES</span>
      <h1>Entra na tua conta.</h1>
      <p>Entra no painel temporário ou utiliza a tua conta Google quando a autenticação definitiva estiver configurada.</p>
      {status && messages[status] && <div className="account-alert">{messages[status]}</div>}
      <LoginForm />
      <small>Usa a mesma conta Google associada à tua página.</small>
      <Link href="/demo" className="account-demo-link">Ainda não tens página? Explora a demonstração.</Link>
    </section>
  </main>;
}
