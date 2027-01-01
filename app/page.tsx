import Link from "next/link";
import { ArrowUpRight, Bike, CarFront, House, Sparkles, ShieldAlert } from "lucide-react";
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
      Quero começar hoje <ArrowUpRight size={18} strokeWidth={2.2} />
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

      <section className="timi-v2-hero timi-v2-hero-opportunity">
        <div className="timi-v2-hero-photo">
          <img src={MEDIA.hero} alt="Mobilidade urbana, fotografia ilustrativa" />
          <div className="timi-v2-photo-shade" />
          <span className="timi-v2-photo-tag">MOBILIDADE PARTILHADA · IMAGEM ILUSTRATIVA</span>
        </div>
        <div className="timi-v2-hero-copy">
          <span className="timi-v2-kicker"><i /> UMA OPORTUNIDADE PARA TI</span>
          <h1>Queres ganhar<br />um extra?<br /><em>Começa hoje.</em></h1>
          <p>Descobre a oportunidade TIMI: desenvolve o teu próprio negócio, cria uma atividade que pode gerar rendimento extra e faz parte de um projeto de mobilidade em crescimento.</p>
          <JoinLink />
          <div className="timi-v2-hero-foot"><span>Registo direto · Entra e conhece a plataforma</span><span className="timi-v2-line" /></div>
        </div>
        <div className="timi-v2-hero-index"><b>01</b><span>A TUA PRÓXIMA OPORTUNIDADE</span></div>
      </section>

      <section className="timi-v2-opportunity-strip">
        <div><Sparkles size={20} /><span><b>Rendimento extra</b><small>Explora uma nova fonte de rendimento.</small></span></div>
        <div><House size={20} /><span><b>Possibilidade de trabalhar a partir de casa</b><small>Desenvolve a tua atividade com flexibilidade.</small></span></div>
        <div><ArrowUpRight size={20} /><span><b>Negócio próprio</b><small>Constrói algo teu, ao teu ritmo.</small></span></div>
      </section>

      <section className="timi-v2-intro">
        <div className="timi-v2-intro-label"><span>02 / A OPORTUNIDADE</span><i /></div>
        <div className="timi-v2-intro-content">
          <h2>Mais do que participar.<br /><em>É criar o teu próprio caminho.</em></h2>
          <p>A TIMI junta um projeto de mobilidade partilhada a uma oportunidade para desenvolveres a tua própria atividade. Podes dar a conhecer a plataforma, construir a tua rede e procurar gerar rendimento extra.</p>
          <JoinLink />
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
        <div className="timi-v2-participate-mark"><Sparkles size={27} /></div>
        <div className="timi-v2-participate-copy">
          <span>A TUA OPORTUNIDADE COMEÇA COM UM PASSO</span>
          <h2>Queres fazer mais<br /><em>com o teu tempo?</em></h2>
          <p>Conhece a TIMI, cria a tua conta e descobre como podes desenvolver esta oportunidade de negócio.</p>
        </div>
        <JoinLink />
      </section>

      <section className="timi-v2-last">
        <span>ESTÁS À ESPERA DE QUÊ?</span>
        <h2>O próximo passo<br />pode ser teu.</h2>
        <p>Regista-te diretamente na TIMI e descobre a oportunidade por dentro.</p>
        <JoinLink />
        <small>O botão abre diretamente a página de registo TIMI.</small>
      </section>

      <footer className="timi-v2-footer">
        <div className="timi-v2-footer-top"><Link href="/" className="timi-v2-logo">TIMI<span>®</span></Link><nav><Link href="/projeto">Documentação</Link><Link href="/termos">Termos</Link><Link href="/privacidade">Privacidade</Link></nav></div>
        <p><ShieldAlert size={14} /> A participação pode envolver risco financeiro. A possibilidade de rendimento depende da atividade desenvolvida e das condições aplicáveis; não existem ganhos garantidos. Consulta a documentação e as condições oficiais antes de tomares qualquer decisão.</p>
        <span>Apresentação independente · TIMI</span>
      </footer>

      <div className="timi-v2-mobile-bar"><JoinLink /></div>
    </main>
  );
}
