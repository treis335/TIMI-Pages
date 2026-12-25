import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Zap } from "lucide-react";

export default function DemoPage() {
  return <main className="demo-page"><header className="demo-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Voltar</Link></header>
    <section className="demo-wrap"><div className="demo-banner">DEMONSTRAÇÃO · PERFIL FICTÍCIO</div><div className="demo-cover"/><div className="demo-profile"><div className="demo-avatar">A</div><div className="profile-tag">PROMOTOR INDEPENDENTE</div><h1>Olá, sou o Alex.</h1><p className="demo-intro">Gosto de conhecer pessoas e partilhar soluções e projetos que possam ser interessantes para o dia a dia.</p><div className="demo-panel"><span className="feature-icon"><Zap size={18}/></span><div><b>Queres conhecer a proposta?</b><small>Posso explicar-te como funciona e responder às tuas questões.</small></div></div><div className="demo-panel"><span className="feature-icon"><MessageCircle size={18}/></span><div><b>Fala comigo</b><small>Escolhe o teu canal de contacto preferido.</small></div></div><button className="button button-primary button-wide" disabled>Contactar o promotor <ArrowRight size={17}/></button><p className="demo-disclaimer">Este perfil é apenas uma demonstração. Nome, texto e elementos apresentados são fictícios. Não representa uma oferta oficial nem promete resultados financeiros.</p></div></section>
    <div className="demo-bottom"><p>Queres uma página assim, com a tua identidade?</p><Link className="button button-primary" href="/#preco">Criar a minha página <ArrowRight size={17}/></Link></div>
  </main>;
}
