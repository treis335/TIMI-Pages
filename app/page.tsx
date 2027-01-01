import Link from "next/link";
import { ArrowUpRight, Bike, CarFront, Users, ShieldAlert } from "lucide-react";
import "./timi-funnel.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

// Imagens temporárias. Substituir pelas fotografias oficiais TIMI.
const MEDIA = {
  hero: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=2200&q=90",
  bikes: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=85",
  electric: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85",
};

function JoinLink({ className = "" }: { className?: string }) {
  return (
    <a className={`timi-v2-cta ${className}`} href={REGISTER_URL} target="_blank" rel="noreferrer">
      Quero fazer parte <ArrowUpRight size={18} strokeWidth={2.2} />
    </a>
  );
}

export default function Home() {
  return (
    <main className="timi-v2">
      <header className="timi-v2-header">
        <Link href="/" className="timi-v2-logo" aria-label="TIMI página inicial">TIMI<span>®</span></Link>
        <JoinLink className="timi-v2-header-cta" />
      </header>

      <section className="timi-v2-hero">
        <div className="timi-v2-hero-photo">
          <img src={MEDIA.hero} alt="Mobilidade urbana, fotografia ilustrativa" />
          <div className="timi-v2-photo-shade" />
          <span className="timi-v2-photo-tag">MOBILIDADE PARTILHADA · IMAGEM ILUSTRATIVA</span>
        </div>
        <div className="timi-v2-hero-copy">
          <span className="timi-v2-kicker"><i /> UMA NOVA FORMA DE PARTICIPAR</span>
          <h1>A mobilidade<br />está a mudar.<br /><em>Faz parte.</em></h1>
          <p>Conhece a TIMI e participa num projeto ligado ao futuro da mobilidade partilhada.</p>
          <JoinLink />
          <div className="timi-v2-hero-foot"><span>Registo direto na plataforma TIMI</span><span className="timi-v2-line" /></div>
        </div>
        <div className="timi-v2-hero-index"><b>01</b><span>O FUTURO MOVE-SE</span></div>
      </section>

      <section className="timi-v2-intro">
        <div className="timi-v2-intro-label"><span>01 / A VISÃO</span><i /></div>
        <div className="timi-v2-intro-content">
          <h2>Mais do que mobilidade.<br /><em>Uma oportunidade para fazer parte.</em></h2>
          <p>A TIMI está ligada a soluções de mobilidade partilhada, aproximando pessoas de novas formas de utilização e participação.</p>
        </div>
      </section>

      <section className="timi-v2-world">
        <article className="timi-v2-world-card timi-v2-world-bike">
          <img src={MEDIA.bikes} alt="Bicicleta, fotografia ilustrativa" />
          <div className="timi-v2-world-overlay" />
          <div className="timi-v2-world-copy"><span>01 — MOBILIDADE URBANA</span><h3>Uma cidade<br />em movimento.</h3><p>Bicicletas partilhadas e novas possibilidades de deslocação.</p></div>
          <Bike className="timi-v2-world-icon" size={30} />
        </article>
        <article className="timi-v2-world-card timi-v2-world-electric">
          <img src={MEDIA.electric} alt="Veículo de duas rodas, fotografia ilustrativa" />
          <div className="timi-v2-world-overlay" />
          <div className="timi-v2-world-copy"><span>02 — NOVAS SOLUÇÕES</span><h3>Mobilidade<br />mais flexível.</h3><p>Um projeto que também contempla veículos elétricos partilhados.</p></div>
          <CarFront className="timi-v2-world-icon" size={30} />
        </article>
      </section>

      <section className="timi-v2-participate">
        <div className="timi-v2-participate-mark"><Users size={27} /></div>
        <div className="timi-v2-participate-copy">
          <span>FAZ PARTE DA COMUNIDADE TIMI</span>
          <h2>Descobre a plataforma.<br /><em>Começa a tua participação.</em></h2>
          <p>Cria a tua conta diretamente na plataforma e consulta as modalidades de participação disponíveis.</p>
        </div>
        <JoinLink />
      </section>

      <section className="timi-v2-film">
        <div className="timi-v2-film-heading"><span>03 / CONHECE A TIMI</span><h2>Vê o projeto<br /><em>em movimento.</em></h2></div>
        <div className="timi-v2-film-placeholder">
          <div className="timi-v2-film-grid" />
          <div className="timi-v2-film-center"><span>TIMI</span><b>APRESENTAÇÃO OFICIAL</b><small>VÍDEO A ADICIONAR</small></div>
          <span className="timi-v2-film-corner">FILME  /  001</span>
        </div>
      </section>

      <section className="timi-v2-last">
        <span>O PRÓXIMO PASSO É TEU</span>
        <h2>Faz parte<br />do movimento.</h2>
        <p>Inscreve-te na plataforma TIMI e dá o primeiro passo.</p>
        <JoinLink />
        <small>O botão abre diretamente a página de registo TIMI.</small>
      </section>

      <footer className="timi-v2-footer">
        <div className="timi-v2-footer-top"><Link href="/" className="timi-v2-logo">TIMI<span>®</span></Link><nav><Link href="/projeto">Documentação</Link><Link href="/termos">Termos</Link><Link href="/privacidade">Privacidade</Link></nav></div>
        <p><ShieldAlert size={14} /> A participação pode envolver risco financeiro. Rendimentos ou resultados apresentados pela plataforma não são garantidos. Consulta os documentos e as condições oficiais antes de tomares qualquer decisão.</p>
        <span>Apresentação independente · TIMI</span>
      </footer>

      <div className="timi-v2-mobile-bar"><JoinLink /></div>
    </main>
  );
}
