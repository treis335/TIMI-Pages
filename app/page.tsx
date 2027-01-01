import Link from "next/link";
import { ArrowUpRight, Bike, CircleDollarSign, Globe2, ShieldCheck } from "lucide-react";
import "./timi-funnel.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

function JoinLink({ className = "" }: { className?: string }) {
  return (
    <a className={`timi-cta ${className}`} href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
      Conhecer a TIMI <ArrowUpRight size={19} strokeWidth={2.3} />
    </a>
  );
}

export default function Home() {
  return (
    <main className="timi-page">
      <header className="timi-header">
        <Link href="/" className="timi-logo" aria-label="Apresentação independente da TIMI">TIMI<span>®</span></Link>
        <JoinLink className="timi-header-cta" />
      </header>

      <section className="timi-hero">
        <div className="timi-hero-image" role="img" aria-label="Bicicleta numa cidade, imagem ilustrativa" />
        <div className="timi-hero-content">
          <span className="timi-eyebrow"><i /> DESCOBRE A TIMI</span>
          <h1>O futuro da mobilidade está <em>em movimento.</em></h1>
          <p>Conhece a TIMI e o seu projeto de mobilidade partilhada, com bicicletas e bicicletas elétricas disponibilizadas para utilização em diferentes locais.</p>
          <p className="timi-hero-detail">Queres saber mais? Vê o vídeo, explora a informação e, se fizer sentido para ti, podes criar a tua conta através do meu link de referência.</p>
          <JoinLink />
          <span className="timi-hero-note">Apresentação independente · Registo realizado na plataforma TIMI.</span>
        </div>
        <span className="timi-image-note">MOBILIDADE ELÉTRICA · IMAGEM ILUSTRATIVA</span>
      </section>

      <section className="timi-video" aria-labelledby="timi-video-title">
        <div className="timi-video-heading">
          <span>CONHECE O PROJETO</span>
          <h2>Vê a TIMI em <em>movimento.</em></h2>
          <p>Um vídeo para conheceres melhor a proposta da TIMI.</p>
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
          <span>QUERES CONHECER MELHOR A TIMI?</span>
          <JoinLink />
        </div>
      </section>

      <section className="timi-how">
        <div className="timi-section-heading">
          <span>O QUE VAIS ENCONTRAR</span>
          <h2>Uma ideia de mobilidade partilhada.</h2>
        </div>
        <div className="timi-steps">
          <article>
            <span className="timi-step-icon"><Bike size={25} /></span>
            <small>01</small>
            <h3>Bicicletas partilhadas</h3>
            <p>Conhece a proposta de bicicletas convencionais e elétricas para utilização e aluguer.</p>
          </article>
          <article>
            <span className="timi-step-icon"><Globe2 size={25} /></span>
            <small>02</small>
            <h3>Um projeto internacional</h3>
            <p>Explora a informação que a TIMI disponibiliza sobre o projeto e os locais onde opera.</p>
          </article>
          <article>
            <span className="timi-step-icon"><CircleDollarSign size={25} /></span>
            <small>03</small>
            <h3>Conhece as condições</h3>
            <p>Consulta diretamente na plataforma as opções disponíveis, os custos e as regras aplicáveis.</p>
          </article>
        </div>
      </section>

      <section className="timi-final">
        <span>O TEU PRÓXIMO PASSO</span>
        <h2>Descobre a TIMI.<br /><em>Vê se faz sentido para ti.</em></h2>
        <p>Se quiseres avançar, podes criar a tua conta através do meu link de referência.</p>
        <JoinLink />
        <small>O registo e qualquer adesão são tratados diretamente na plataforma TIMI.</small>
      </section>

      <footer className="timi-footer">
        <div className="timi-footer-top">
          <Link href="/" className="timi-logo">TIMI<span>®</span></Link>
          <nav>
            <Link href="/projeto">Sobre o projeto</Link>
            <Link href="/informacao">Informação da página</Link>
          </nav>
        </div>
        <p><ShieldCheck size={14} /> Esta é uma página pessoal e independente, criada por um participante da TIMI. Não é o site oficial e o autor não é funcionário nem representante oficial da empresa. O link de registo é um link de referência e poderá beneficiar o autor nos termos do programa. Não são garantidos rendimentos ou resultados; confirma sempre as condições diretamente na plataforma.</p>
        <small>Apresentação independente · Informação sujeita às condições oficiais da TIMI.</small>
      </footer>

      <div className="timi-mobile-cta"><JoinLink /></div>
    </main>
  );
}
