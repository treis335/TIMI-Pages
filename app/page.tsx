import Link from "next/link";
import { ArrowUpRight, Bike, Globe2, ShieldAlert } from "lucide-react";
import "./timi-funnel.css";

const OFFICIAL_URL = "https://www.timiglobal.org/";

function OfficialLink({ className = "" }: { className?: string }) {
  return (
    <a className={`timi-cta ${className}`} href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
      Consultar site da TIMI <ArrowUpRight size={19} strokeWidth={2.3} />
    </a>
  );
}

export default function Home() {
  return (
    <main className="timi-page">
      <header className="timi-header">
        <Link href="/" className="timi-logo" aria-label="Página informativa independente sobre a TIMI">TIMI<span>®</span></Link>
        <OfficialLink className="timi-header-cta" />
      </header>

      <section className="timi-hero">
        <div className="timi-hero-image" role="img" aria-label="Bicicleta numa cidade, imagem ilustrativa" />
        <div className="timi-hero-content">
          <span className="timi-eyebrow"><i /> MOBILIDADE PARTILHADA</span>
          <h1>Uma nova forma de pôr as cidades <em>em movimento.</em></h1>
          <p>A TIMI apresenta publicamente uma proposta de mobilidade partilhada com bicicletas e bicicletas elétricas.</p>
          <p className="timi-hero-detail">Esta página é uma apresentação independente. Para conheceres o serviço, a sua disponibilidade e as condições aplicáveis, consulta diretamente a informação publicada pela empresa.</p>
          <OfficialLink />
          <span className="timi-hero-note">Informação pública · Consulta sempre as fontes oficiais.</span>
        </div>
        <span className="timi-image-note">MOBILIDADE ELÉTRICA · IMAGEM ILUSTRATIVA</span>
      </section>

      <section className="timi-how">
        <div className="timi-section-heading">
          <span>CONHECE A PROPOSTA</span>
          <h2>Informação clara. Decisões informadas.</h2>
        </div>
        <div className="timi-steps">
          <article>
            <span className="timi-step-icon"><Bike size={25} /></span>
            <small>01</small>
            <h3>Mobilidade partilhada</h3>
            <p>Conhece a proposta de utilização de bicicletas partilhadas apresentada publicamente pela TIMI.</p>
          </article>
          <article>
            <span className="timi-step-icon"><Globe2 size={25} /></span>
            <small>02</small>
            <h3>Informação da empresa</h3>
            <p>Consulta nos canais oficiais como a empresa descreve o projeto, os serviços e a sua operação.</p>
          </article>
          <article>
            <span className="timi-step-icon"><ShieldAlert size={25} /></span>
            <small>03</small>
            <h3>Confirma antes de aderir</h3>
            <p>Confirma diretamente com a empresa todas as condições, custos, responsabilidades e riscos aplicáveis.</p>
          </article>
        </div>
      </section>

      <section className="timi-final">
        <span>CONSULTA A FONTE ORIGINAL</span>
        <h2>Conhece a informação<br /><em>diretamente na origem.</em></h2>
        <p>Esta página não recebe inscrições, pagamentos ou fundos.</p>
        <OfficialLink />
      </section>

      <footer className="timi-footer">
        <div className="timi-footer-top">
          <Link href="/" className="timi-logo">TIMI<span>®</span></Link>
          <nav>
            <Link href="/projeto">Fontes e documentação</Link>
            <Link href="/informacao">Informação legal</Link>
          </nav>
        </div>
        <p><ShieldAlert size={14} /> Página independente e não oficial. O autor não é representante, agente, consultor financeiro ou porta-voz da TIMI. Não é prestado aconselhamento nem feita qualquer recomendação de investimento.</p>
        <small>Conteúdo informativo · Não afiliado à comunicação oficial da empresa</small>
      </footer>
    </main>
  );
}
