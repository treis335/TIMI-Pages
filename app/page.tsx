import Link from "next/link";
import { ArrowUpRight, Bike, CircleDollarSign, Globe2, ShieldAlert } from "lucide-react";
import "./timi-funnel.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

function JoinLink({ className = "" }: { className?: string }) {
  return (
    <a className={`timi-cta ${className}`} href={REGISTER_URL} target="_blank" rel="noreferrer">
      Quero fazer parte <ArrowUpRight size={19} strokeWidth={2.3} />
    </a>
  );
}

export default function Home() {
  return (
    <main className="timi-page">
      <header className="timi-header">
        <Link href="/" className="timi-logo" aria-label="TIMI página inicial">TIMI<span>®</span></Link>
        <JoinLink className="timi-header-cta" />
      </header>

      <section className="timi-hero">
        <div className="timi-hero-image" role="img" aria-label="Bicicleta numa cidade, imagem ilustrativa" />
        <div className="timi-hero-content">
          <span className="timi-eyebrow"><i /> UMA OPORTUNIDADE PARA FAZER PARTE</span>
          <h1>Investe numa ideia que põe o mundo <em>em movimento.</em></h1>
          <p>A TIMI liga-te a um projeto internacional de bicicletas elétricas partilhadas, com bicicletas disponibilizadas para aluguer em diferentes locais do mundo.</p>
          <p className="timi-hero-detail">Ao aderires, participas nesta atividade e poderás beneficiar dos rendimentos gerados pelos alugueres, de acordo com as regras e condições do programa.</p>
          <JoinLink />
          <span className="timi-hero-note">Dá o primeiro passo. Descobre a oportunidade TIMI.</span>
        </div>
        <span className="timi-image-note">MOBILIDADE ELÉTRICA · IMAGEM ILUSTRATIVA</span>
      </section>


      <section className="timi-video" aria-labelledby="timi-video-title">
        <div className="timi-video-heading">
          <span>CONHECE O PROJETO</span>
          <h2 id="timi-video-title">Vê a TIMI em <em>movimento.</em></h2>
          <p>Descobre mais sobre o projeto através do vídeo de apresentação.</p>
        </div>
        <div className="timi-video-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/--sCm6fQ2_A"
            title="Vídeo promocional da TIMI"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="timi-video-action">
          <span>JÁ CONHECES O PROJETO?</span>
          <JoinLink />
        </div>
      </section>

      <section className="timi-how">
        <div className="timi-section-heading">
          <span>UMA IDEIA SIMPLES</span>
          <h2>Faz parte do movimento.</h2>
        </div>
        <div className="timi-steps">
          <article>
            <span className="timi-step-icon"><CircleDollarSign size={25} /></span>
            <small>01</small>
            <h3>Participa no projeto</h3>
            <p>Dá o primeiro passo para investires no projeto de mobilidade partilhada da TIMI.</p>
          </article>
          <article>
            <span className="timi-step-icon"><Bike size={25} /></span>
            <small>02</small>
            <h3>Bicicletas em aluguer</h3>
            <p>A rede disponibiliza bicicletas elétricas para utilização e aluguer.</p>
          </article>
          <article>
            <span className="timi-step-icon"><Globe2 size={25} /></span>
            <small>03</small>
            <h3>Participa nos rendimentos</h3>
            <p>A tua participação pode dar acesso a uma parte dos rendimentos dos alugueres, conforme as condições do programa.</p>
          </article>
        </div>
      </section>

      <section className="timi-final">
        <span>O TEU PRÓXIMO PASSO COMEÇA AQUI</span>
        <h2>Não fiques a ver o mundo passar.<br /><em>Faz parte do movimento.</em></h2>
        <p>Cria a tua conta e dá o primeiro passo para conheceres o projeto.</p>
        <JoinLink />
      </section>

      <footer className="timi-footer">
        <div className="timi-footer-top">
          <Link href="/" className="timi-logo">TIMI<span>®</span></Link>
          <nav>
            <Link href="/projeto">Documentação</Link>
            <Link href="/termos">Termos</Link>
            <Link href="/privacidade">Privacidade</Link>
          </nav>
        </div>
        <p><ShieldAlert size={14} /> A participação pode envolver risco financeiro. Os rendimentos não são garantidos e dependem da atividade e das condições aplicáveis. Consulta a documentação e as condições oficiais antes de tomares uma decisão.</p>
        <small>Apresentação independente · TIMI</small>
      </footer>

      <div className="timi-mobile-cta"><JoinLink /></div>
    </main>
  );
}
