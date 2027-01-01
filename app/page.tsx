import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Bike, Check, ChevronDown, CircleHelp, ShieldCheck, Users, Wallet } from "lucide-react";
import "./timi-funnel.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

// Substituir estes caminhos quando forem fornecidos os ficheiros oficiais.
const MEDIA = {
  hero: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1500&q=90",
  mobility: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1100&q=85",
  videoCover: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1500&q=85",
};

function JoinButton({ children = "Criar conta na TIMI", className = "" }: { children?: ReactNode; className?: string }) {
  return <a className={`funnel-cta ${className}`} href={REGISTER_URL} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={17}/></a>;
}

const faqs = [
  ["O que é a TIMI?", "A proposta apresentada pela TIMI está ligada à mobilidade partilhada, à participação em equipamentos e a um programa de recomendação."],
  ["Como começo?", "Podes criar uma conta na plataforma e consultar as modalidades, os contratos, os custos e as condições. O registo, por si só, não te obriga a investir."],
  ["Os rendimentos são garantidos?", "Não. Os valores de rendimento presentes no material da equipa são valores anunciados, não auditados nem garantidos. Existe risco de perda de capital."],
  ["Como funcionam as recomendações?", "O plano descreve comissões de recomendação direta e de segundo nível, sujeitas a critérios e condições. Consulta a tabela detalhada na página do projeto."],
];

export default function Home() {
  return (
    <main className="timi-funnel">
      <header className="funnel-nav">
        <Link href="/" className="funnel-brand">TIMI<span>®</span></Link>
        <nav aria-label="Navegação principal">
          <a href="#proposta">A proposta</a>
          <a href="#passos">Como começar</a>
          <Link href="/projeto">Detalhes do plano</Link>
          <JoinButton className="funnel-nav-cta">Criar conta</JoinButton>
        </nav>
      </header>

      <section className="funnel-hero">
        <div className="funnel-hero-grid">
          <div className="funnel-hero-copy">
            <div className="funnel-kicker"><span/> MOBILIDADE · PARTICIPAÇÃO · COMUNIDADE</div>
            <h1>Descobre uma nova forma de olhar para a <em>mobilidade.</em></h1>
            <p className="funnel-hero-lead">Conhece a proposta TIMI, percebe como funciona a participação em equipamentos e explora o programa de recomendação.</p>
            <div className="funnel-hero-actions">
              <JoinButton>Explorar a TIMI <ArrowRight size={17}/></JoinButton>
              <Link className="funnel-link" href="/projeto">Ver o plano completo <ArrowUpRight size={16}/></Link>
            </div>
            <div className="funnel-points">
              <span><Check size={15}/> Informação organizada</span>
              <span><Check size={15}/> Condições para consultar</span>
              <span><Check size={15}/> Decisão sem pressão</span>
            </div>
          </div>
          <div className="funnel-hero-visual">
            <div className="funnel-hero-photo"><img src={MEDIA.hero} alt="Bicicleta de mobilidade urbana, imagem ilustrativa"/><span>IMAGEM ILUSTRATIVA · MOBILIDADE</span></div>
            <div className="funnel-hero-stamp"><Bike size={21}/><span><b>O futuro move-se.</b><small>Conhece a proposta TIMI.</small></span></div>
          </div>
        </div>
        <a href="#proposta" className="funnel-scroll">DESCOBRE A PROPOSTA <span>↓</span></a>
      </section>

      <section className="funnel-video-section" aria-label="Vídeo oficial de apresentação">
        <div className="funnel-video-copy">
          <span className="funnel-section-label">VÍDEO DE APRESENTAÇÃO</span>
          <h2>Vê. Percebe.<br/><em>Depois decide.</em></h2>
          <p>Este espaço está preparado para receber o vídeo oficial da TIMI. O vídeo será adicionado quando estiver disponível.</p>
        </div>
        <div className="funnel-video-window">
          <img src={MEDIA.videoCover} alt="Imagem ilustrativa para o espaço do vídeo"/>
          <div className="funnel-video-shade"/>
          <div className="funnel-video-placeholder"><span>VÍDEO OFICIAL A ADICIONAR</span><b>Apresentação TIMI</b><small>O vídeo correto será colocado aqui.</small></div>
          <div className="funnel-video-corner">TIMI · APRESENTAÇÃO</div>
        </div>
      </section>

      <section className="funnel-intro" id="proposta">
        <div className="funnel-section-label">A PROPOSTA, SEM COMPLICAÇÕES</div>
        <h2>Três ideias.<br/><em>Uma plataforma.</em></h2>
        <p>Começa por perceber estes três elementos. Na página seguinte encontras os valores, regras e detalhes descritos no plano partilhado.</p>
        <div className="funnel-pillar-grid">
          <article className="funnel-pillar"><div className="funnel-pillar-top"><span className="funnel-icon"><Bike size={23}/></span><small>01</small></div><h3>Mobilidade partilhada</h3><p>O projeto é apresentado em torno de bicicletas e veículos elétricos partilhados.</p></article>
          <article className="funnel-pillar"><div className="funnel-pillar-top"><span className="funnel-icon"><Wallet size={23}/></span><small>02</small></div><h3>Participação</h3><p>O plano descreve modalidades associadas a equipamentos e valores de rendimento anunciados.</p></article>
          <article className="funnel-pillar"><div className="funnel-pillar-top"><span className="funnel-icon"><Users size={23}/></span><small>03</small></div><h3>Recomendação</h3><p>Existe um programa de comissões e progressão de equipa, sujeito a regras específicas.</p></article>
        </div>
      </section>

      <section className="funnel-feature-band">
        <div className="funnel-feature-photo"><img src={MEDIA.mobility} alt="Bicicleta em ambiente urbano, imagem ilustrativa"/><span>IMAGEM ILUSTRATIVA</span></div>
        <div className="funnel-feature-copy">
          <span className="funnel-section-label">PERCEBE O PLANO</span>
          <h2>Todos os valores e regras, <em>num só lugar.</em></h2>
          <p>Consulta os níveis T3 a T11, os rendimentos anunciados, as comissões L1/L2, os exemplos Elite e os benefícios descritos no documento da equipa.</p>
          <Link href="/projeto" className="funnel-cta funnel-cta-light">Consultar o plano completo <ArrowRight size={17}/></Link>
        </div>
      </section>

      <section className="funnel-how" id="passos">
        <div className="funnel-how-heading"><span className="funnel-section-label">COMO COMEÇAR</span><h2>Três passos.<br/><em>Sem pressas.</em></h2><p>O mais importante é perceberes primeiro as condições.</p></div>
        <div className="funnel-steps">
          <article className="funnel-step"><span className="funnel-step-number">01</span><div><h3>Cria a tua conta</h3><p>Acede à plataforma através do convite de registo.</p></div><ArrowUpRight size={19}/></article>
          <article className="funnel-step"><span className="funnel-step-number">02</span><div><h3>Consulta as condições</h3><p>Confirma contrato, montantes, custos, riscos e regras de levantamento.</p></div><Check size={19}/></article>
          <article className="funnel-step"><span className="funnel-step-number">03</span><div><h3>Decide com informação</h3><p>Só avança se compreenderes o funcionamento e aceitares os riscos.</p></div><Check size={19}/></article>
        </div>
      </section>

      <section className="funnel-network">
        <div className="funnel-network-art"><div className="funnel-network-orbit"/><div className="funnel-network-center"><Users size={30}/><b>Comunidade</b><small>PROGRAMA DE RECOMENDAÇÃO</small></div><div className="funnel-network-node node-one"><span>01</span><b>Partilha</b></div><div className="funnel-network-node node-two"><span>02</span><b>Acompanha</b></div><div className="funnel-network-node node-three"><span>03</span><b>Desenvolve</b></div></div>
        <div className="funnel-network-copy"><span className="funnel-section-label">RECOMENDAÇÃO E EQUIPA</span><h2>Partilha a informação. <em>Constrói relações.</em></h2><p>O plano inclui comissões por recomendação direta e de segundo nível. Consulta os requisitos e confirma as condições de pagamento antes de participar.</p><Link href="/projeto" className="funnel-link">Ver comissões e níveis <ArrowRight size={17}/></Link></div>
      </section>

      <section className="funnel-faq" id="perguntas">
        <div className="funnel-faq-heading"><span className="funnel-section-label">PERGUNTAS FREQUENTES</span><h2>O essencial,<br/><em>respondido.</em></h2><p>Se tiveres dúvidas, não avances antes de as esclarecer.</p></div>
        <div className="funnel-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18}/></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="funnel-risk">
        <ShieldCheck size={23}/>
        <div><b>Informação e risco</b><p>Os rendimentos e bónus apresentados no plano são valores anunciados no material recebido, não verificados de forma independente. Não são garantidos. A participação pode implicar perda parcial ou total do capital. Confirma a entidade contratante, os contratos, a origem das receitas e as condições de levantamento.</p></div>
      </section>

      <section className="funnel-final">
        <div className="funnel-final-glow"/>
        <span className="funnel-section-label">O TEU PRÓXIMO PASSO</span>
        <h2>Conhece primeiro.<br/><em>Decide depois.</em></h2>
        <p>Explora o plano completo e consulta a plataforma TIMI para obteres a informação e as condições em vigor.</p>
        <JoinButton>Ir para o registo TIMI</JoinButton>
        <small><ShieldCheck size={14}/> O registo é feito diretamente na plataforma indicada pela equipa.</small>
      </section>

      <footer className="funnel-footer">
        <div className="funnel-footer-main"><Link href="/" className="funnel-brand">TIMI<span>®</span></Link><p>Mobilidade · Participação · Comunidade</p></div>
        <div className="funnel-footer-links"><Link href="/projeto">Plano e informação</Link><Link href="/termos">Termos</Link><Link href="/privacidade">Privacidade</Link><a href={REGISTER_URL} target="_blank" rel="noreferrer">Plataforma TIMI</a></div>
        <div className="funnel-disclaimer">Esta é uma apresentação independente baseada em informação partilhada pela equipa. Não constitui aconselhamento financeiro. Rendimentos não garantidos. Existe risco de perda de capital.</div>
      </footer>
      <div className="funnel-mobile-cta"><JoinButton>Conhecer a TIMI</JoinButton></div>
    </main>
  );
}
