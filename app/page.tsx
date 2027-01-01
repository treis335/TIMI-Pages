import Link from "next/link";
import { ArrowUpRight, Play, ShieldAlert } from "lucide-react";
import "./timi-funnel.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

// Substituir pelas fotografias e pelo vídeo oficiais quando forem enviados.
const MEDIA = {
  hero: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=2000&q=90",
  videoCover: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1600&q=85",
};

function RegisterButton({ className = "" }: { className?: string }) {
  return (
    <a className={`timi-register ${className}`} href={REGISTER_URL} target="_blank" rel="noreferrer">
      Inscrever-me agora <ArrowUpRight size={19} />
    </a>
  );
}

export default function Home() {
  return (
    <main className="timi-sales">
      <header className="sales-header">
        <Link href="/" className="sales-logo">TIMI<span>®</span></Link>
        <RegisterButton className="sales-header-cta" />
      </header>

      <section className="sales-hero">
        <img className="sales-hero-image" src={MEDIA.hero} alt="Mobilidade urbana, imagem ilustrativa" />
        <div className="sales-hero-overlay" />
        <div className="sales-hero-content">
          <span className="sales-eyebrow">TIMI · MOBILIDADE PARTILHADA</span>
          <h1>O futuro da mobilidade<br /><em>também pode começar contigo.</em></h1>
          <p>Descobre a TIMI e junta-te a uma nova visão da mobilidade partilhada.</p>
          <RegisterButton />
          <span className="sales-hero-note">O teu próximo passo começa aqui.</span>
        </div>
        <span className="sales-image-caption">IMAGEM ILUSTRATIVA</span>
      </section>

      <section className="sales-intro">
        <span className="sales-eyebrow">FAZ PARTE DA TIMI</span>
        <h2>Uma oportunidade para<br /><em>participar e partilhar.</em></h2>
        <p>A TIMI apresenta um projeto ligado à mobilidade partilhada e uma comunidade de participantes.</p>
        <div className="sales-highlights">
          <article><span>01</span><div><b>Mobilidade</b><p>Um projeto associado a bicicletas e veículos elétricos partilhados.</p></div></article>
          <article><span>02</span><div><b>Participação</b><p>Possibilidade de conhecer as modalidades de participação disponibilizadas pela plataforma.</p></div></article>
          <article><span>03</span><div><b>Comunidade</b><p>Uma rede onde podes partilhar a plataforma com outras pessoas.</p></div></article>
        </div>
        <RegisterButton />
      </section>

      <section className="sales-video">
        <div className="sales-video-copy">
          <span className="sales-eyebrow">CONHECE A TIMI</span>
          <h2>Vê o projeto.<br /><em>Junta-te à comunidade.</em></h2>
          <p>Em breve, poderás ver aqui o vídeo oficial de apresentação.</p>
        </div>
        <div className="sales-video-frame">
          <img src={MEDIA.videoCover} alt="Mobilidade urbana, imagem ilustrativa" />
          <div className="sales-video-overlay" />
          <div className="sales-video-label"><span><Play size={16} /></span><b>Vídeo oficial TIMI</b><small>A adicionar</small></div>
          <span className="sales-image-caption">IMAGEM ILUSTRATIVA</span>
        </div>
      </section>

      <section className="sales-final">
        <span className="sales-eyebrow">O TEU PRÓXIMO PASSO</span>
        <h2>Estás pronto para<br /><em>conhecer a TIMI?</em></h2>
        <p>Cria a tua conta diretamente na plataforma TIMI.</p>
        <RegisterButton />
        <small>O registo é efetuado no site da plataforma TIMI.</small>
      </section>

      <footer className="sales-footer">
        <div className="sales-footer-top">
          <Link href="/" className="sales-logo">TIMI<span>®</span></Link>
          <div><Link href="/termos">Termos</Link><Link href="/privacidade">Privacidade</Link><Link href="/projeto">Documentação</Link></div>
        </div>
        <p><ShieldAlert size={14} /> A participação pode envolver risco financeiro. Rendimentos, quando apresentados pela plataforma, não são garantidos. Consulta e compreende os contratos e condições oficiais antes de tomares qualquer decisão.</p>
        <span>Apresentação independente · TIMI</span>
      </footer>

      <div className="sales-mobile-cta"><RegisterButton /></div>
    </main>
  );
}
