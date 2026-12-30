import Link from "next/link";
import LoginForm from "./login-form";
export const metadata = { title: "Entrar ou criar conta | TIMI Pages" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
 const { status } = await searchParams;
 const messages: Record<string,string> = { "auth-error":"Não foi possível iniciar sessão. Confirma os dados e tenta novamente." };
 return <main className="account-shell">
  <header className="account-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="account-back">Voltar ao início</Link></header>
  <section className="account-auth-card">
   <span className="account-eyebrow">A TUA ÁREA TIMI PAGES</span>
   <h1>A tua conta, sem complicações.</h1>
   <p>Entra ou cria a tua conta com o número de telemóvel e uma palavra-passe. Não enviamos SMS nem códigos.</p>
   {status && messages[status] && <div className="account-alert">{messages[status]}</div>}
   <LoginForm />
   <small>Esqueceste-te da palavra-passe? Contacta a equipa TIMI para validar a tua identidade e recuperar o acesso. Nunca partilhes a tua palavra-passe.</small>
   <Link href="/demo" className="account-demo-link">Ainda não tens página? <span>Explora os modelos e personaliza um exemplo.</span></Link>
  </section>
 </main>;
}