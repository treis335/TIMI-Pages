import Link from "next/link";
import { ArrowUpRight, Bike, Globe2, Play, Sparkles } from "lucide-react";
import "./timi-funnel.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

function JoinLink({ className = "" }: { className?: string }) {
  return (
    <a className={`timi-cta ${className}`} href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
      Quero conhecer a TIMI <ArrowUpRight size={19} strokeWidth={2.3} />
    </a>
  );
}

export default function Home() {
  return (
    <main className="timi-page">
      <header className="timi-header">
        <Link href="/" className="timi-logo" aria-label="TIMI">TIMI<span>®</span></Link>
        <JoinLink className="timi-header-cta" />
      </header>

      <section className="timi-hero">
        <div className="timi-hero-image" role="img" aria-label="Bicicleta elétrica numa cidade" />
        <div className="timi-hero-content">
          <span className="timi-eyebrow"><i /> MOBILIDADE EM MOVIMENTO</span>
          <h1>Há uma nova forma de <em>ir mais longe.</em></h1>
          <p>Descobre a TIMI: um projeto de mobilidade partilhada que coloca bicicletas e bicicletas elétricas em movimento.</p>
          <div className="timi-hero-actions">
            <JoinLink />
            <a className="timi-watch-link" href="#video"><Play size={16} fill="currentColor" /> Ver apresentação</a>
          </div>
          <span className="timi-hero-note">Conhece o projeto. Explora a informação. Decide ao teu ritmo.</span>
        </div>
        <span className="timi-image-note">TIMI · MOBILIDADE PARTILHADA</span>
      </section>

      <section className="timi-intro-strip" aria-label="Sobre a TIMI">
        <div><Bike size={19} /><span>BICICLETAS PARTILHADAS</span></div>
        <div><Sparkles size={18} /><span>MOBILIDADE ELÉTRICA</span></div>
        <div><Globe2 size={19} /><span>UM PROJETO INTERNACIONAL</span></div>
      </section>

      <section className="timi-video" id="video" aria-labelledby="timi-video-title">
        <div className="timi-video-heading">
          <span>ENTRA NO UNIVERSO TIMI</span>
          <h2>Vê. Descobre. <em>Imagina.</em></h2>
          <p>Começa por conhecer melhor o projeto através desta apresentação.</p>
        </div>
        <div className="timi-video-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/--sCm6fQ2_A"
            title="Vídeo de apresentação da TIMI"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="timi-video-action">
          <span>JÁ CONSEGUES IMAGINAR-TE NESTE PROJETO?</span>
          <JoinLink />
        </div>
      </section>

      <section className="timi-how">
        <div className="timi-section-heading">
          <span>COMEÇA POR AQUI</span>
          <h2>Conhecer é o primeiro passo.</h2>
          <p>Uma forma simples de descobrires o que a TIMI tem para apresentar.</p>
        </div>
        <div className="timi-steps">
          <article className="timi-step-card">
            <div className="timi-step-top"><span className="timi-step-icon"><Play size={22} /></span><span className="timi-step-number">01 <i>/ 03</i></span></div>
            <div className="timi-step-copy"><h3>Vê a apresentação</h3><p>Conhece a ideia e percebe como funciona o conceito de mobilidade partilhada.</p></div>
          </article>
          <article className="timi-step-card">
            <div className="timi-step-top"><span className="timi-step-icon"><Bike size={24} /></span><span className="timi-step-number">02 <i>/ 03</i></span></div>
            <div className="timi-step-copy"><h3>Explora o projeto</h3><p>Descobre a proposta da TIMI, as bicicletas e a informação disponível na plataforma.</p></div>
          </article>
          <article className="timi-step-card">
            <div className="timi-step-top"><span className="timi-step-icon"><ArrowUpRight size={23} /></span><span className="timi-step-number">03 <i>/ 03</i></span></div>
            <div className="timi-step-copy"><h3>Conhece as condições</h3><p>Consulta as opções, os custos e as regras diretamente na plataforma TIMI.</p></div>
          </article>
        </div>
      </section>

      <section className="timi-testimonials" aria-labelledby="timi-testimonials-title">
        <div className="timi-testimonials-heading">
          <span>EXPERIÊNCIAS TIMI</span>
          <h2>Histórias que dão <em>rosto</em> ao projeto.</h2>
          <p>Conhece a experiência de quem já está a explorar este universo.</p>
        </div>
        <article className="timi-testimonial-card">
          <div className="timi-testimonial-person">
            <img src="/timi-testimonial.svg" alt="Retrato ilustrativo de uma pessoa" />
            <div>
              <strong>Nome a substituir</strong>
              <span>Participante TIMI</span>
            </div>
          </div>
          <div className="timi-testimonial-quote">
            <span className="timi-quote-mark">“</span>
            <blockquote>Estou a conhecer melhor o projeto e a descobrir como funciona. Gosto de poder explorar tudo ao meu ritmo.</blockquote>
            <span className="timi-testimonial-placeholder">TESTEMUNHO DE EXEMPLO · SUBSTITUIR ANTES DE PUBLICAR</span>
          </div>
        </article>
      </section>

      <section className="timi-final">
        <span>O PRÓXIMO PASSO É TEU</span>
        <h2>O futuro está em movimento.<br /><em>Vem descobri-lo.</em></h2>
        <p>Entra na plataforma TIMI e conhece todos os detalhes do projeto.</p>
        <JoinLink />
        <small>O registo é efetuado diretamente na plataforma TIMI.</small>
      </section>

      <footer className="timi-footer">
        <div className="timi-footer-top">
          <Link href="/" className="timi-logo">TIMI<span>®</span></Link>
        </div>
        <p className="timi-footer-disclosure">Página de apresentação independente. Não é o site oficial da TIMI nem representa a empresa. Consulta sempre a informação e as condições oficiais antes de qualquer adesão.</p>
        <small>© {new Date().getFullYear()} · Apresentação da TIMI</small>
      </footer>

      <div className="timi-mobile-cta"><JoinLink /></div>
    </main>
  );
}
