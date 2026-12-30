import Link from "next/link";
import LoginForm from "./login-form";

export const metadata = { title: "Entrar ou criar conta | TIMI Pages" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ status?: string; mode?: string }> }) {
  const { status, mode } = await searchParams;
  const defaultMode = mode === "register" ? "register" : "login";
  const messages: Record<string, string> = { "auth-error": "Não foi possível iniciar sessão. Confirma o número e a palavra-passe." };
  return <main className="account-shell">
    <header className="account-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="account-back">Voltar ao início</Link></header>
    <section className="account-auth-card">
      <span className="account-eyebrow">A TUA ÁREA TIMI PAGES</span><h1>A tua conta, sem complicações.</h1>
      <p>Entra ou cria a tua conta com o número de telemóvel e uma palavra-passe. Não enviamos SMS, emails ou códigos.</p>
      {status && messages[status] && <div className="account-alert">{messages[status]}</div>}
      <LoginForm defaultMode={defaultMode}/>
      <small>O número de telemóvel funciona apenas como nome de acesso. Não é verificado nem usado para confirmar a tua identidade. A recuperação é feita manualmente pela administração. Os contactos de suporte serão publicados antes da abertura comercial.</small>
      <Link href="/demo" className="account-demo-link">Queres conhecer o produto? <span>Vê os dois modelos disponíveis.</span></Link>
    </section>
  </main>;
}
