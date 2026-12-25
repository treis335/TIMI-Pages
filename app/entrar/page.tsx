import Link from "next/link";
import LoginForm from "./login-form";

export const metadata = { title: "Área do representante | TIMI Pages" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const messages: Record<string, string> = {
    "invalid-link": "O link não é válido. Pede um novo acesso.",
    "expired-link": "Este link já expirou ou foi utilizado. Pede um novo.",
    "verify-email": "Confirma o teu email antes de continuares.",
    "auth-error": "Não foi possível validar o acesso. Tenta novamente.",
  };

  return <main className="account-shell">
    <header className="account-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="account-back">Voltar ao início</Link></header>
    <section className="account-auth-card">
      <span className="account-eyebrow">ÁREA DO REPRESENTANTE</span>
      <h1>Entra na tua conta.</h1>
      <p>Recebe um link seguro no teu email. Sem palavras-passe para memorizar.</p>
      {status && messages[status] && <div className="account-alert">{messages[status]}</div>}
      <LoginForm />
      <small>Usa o mesmo email que indicaste quando pediste a tua página.</small>
      <Link href="/demo" className="account-demo-link">Ainda não tens página? Explora a demonstração.</Link>
    </section>
  </main>;
}
