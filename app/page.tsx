import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Bike, Check, ChevronDown, CircleHelp,
  Coins, ShieldCheck, Sparkles, Users, Wallet, Zap, Play, Image as ImageIcon
} from "lucide-react";
import "./timi-funnel.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

function JoinButton({ children = "Quero conhecer a TIMI", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <a className={`funnel-cta ${className}`} href={REGISTER_URL} target="_blank" rel="noreferrer">
      {children}<ArrowUpRight size={18} />
    </a>
  );
}

const pillars = [
  { icon: Bike, number: "01", title: "Mobilidade elétrica", text: "Uma área em transformação, com equipamentos e soluções de mobilidade que estão no centro da proposta TIMI." },
  { icon: Coins, number: "02", title: "Participação e rendimento", text: "O programa apresenta modalidades de participação associadas a equipamentos e receitas. Consulta sempre os valores, prazos e condições em vigor." },
  { icon: Users, number: "03", title: "Recomendação e equipa", text: "Partilha a oportunidade com outras pessoas. O plano prevê benefícios e comissões de recomendação, sujeitos às respetivas regras." }
];

const steps = [
  ["Cria a tua conta", "Faz o registo na plataforma oficial TIMI através do convite."],
  ["Conhece as modalidades", "Analisa os equipamentos, montantes, regras, custos e condições antes de escolher."],
  ["Acompanha a tua atividade", "Consulta na plataforma os movimentos, resultados e informação da tua participação."]
];

const faqs = [
  ["O que é a TIMI?", "A TIMI apresenta uma proposta ligada à mobilidade elétrica, com equipamentos e um programa de participação e recomendação. Consulta a informação oficial para conhecer a entidade responsável, os produtos e os termos aplicáveis."],
  ["Como posso começar?", "O primeiro passo é criar uma conta através do registo oficial. Depois, consulta as modalidades disponíveis e toda a documentação antes de tomares qualquer decisão."],
  ["É possível obter rendimento passivo?", "A plataforma apresenta receitas e benefícios associados à participação em equipamentos e ao programa de recomendação. Os resultados não são garantidos e dependem das condições, atividade, custos e regras em vigor."],
  ["Tenho de investir logo após o registo?", "Não tomes qualquer decisão financeira sem primeiro conheceres as opções, os valores mínimos, os custos, os riscos e as condições de saída. O registo não deve ser confundido com uma decisão de investimento."],
  ["Como funcionam as recomendações?", "O programa prevê comissões e incentivos por recomendação, de acordo com níveis e critérios definidos no plano oficial. Confirma os requisitos e a forma de cálculo na documentação atual."],
  ["Onde consulto as condições oficiais?", "Na plataforma TIMI, antes de qualquer depósito ou aquisição. Confirma também a identidade da entidade contratante, os termos, as regras de levantamento e os riscos."]
];

export default function Home() {
  return (
    <main className="timi-funnel">
      <header className="funnel-nav">
        <Link href="/" className="funnel-brand">TIMI<span>®</span></Link>
        <nav aria-label="Navegação principal">
          <a href="#oportunidade">A oportunidade</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#perguntas">Perguntas frequentes</a>
          <JoinButton className="funnel-nav-cta">Aderir à TIMI</JoinButton>
        </nav>
      </header>

      <section className="funnel-hero">
        <div className="funnel-hero-grid">
          <div className="funnel-hero-copy">
            <div className="funnel-kicker"><span /> UMA NOVA FORMA DE PARTICIPAR</div>
            <h1>A mobilidade está a mudar. <em>A tua próxima oportunidade também pode.</em></h1>
            <p className="funnel-hero-lead">Descobre a proposta TIMI: mobilidade elétrica, participação em equipamentos e um programa de recomendação — reunidos numa única plataforma.</p>
            <div className="funnel-hero-actions">
              <JoinButton>Quero descobrir a TIMI</JoinButton>
              <Link className="funnel-link" href="/projeto">Conhecer o projeto <ArrowRight size={17} /></Link>
            </div>
            <div className="funnel-points">
              <span><Check size={15} /> Conhece o modelo</span>
              <span><Check size={15} /> Analisa as condições</span>
              <span><Check size={15} /> Decide com informação</span>
            </div>
          </div>
          <div className="funnel-hero-visual">
            <div className="funnel-visual-glow" />
            <div className="funnel-visual-ring ring-a" />
            <div className="funnel-visual-ring ring-b" />
            <div className="funnel-visual-card">
              <div className="funnel-visual-top"><span>THE NEXT MOVE</span><span className="funnel-live"><i /> TIMI</span></div>
              <div className="funnel-bike"><img src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1100&q=85" alt="Bicicleta em ambiente urbano" /><div className="funnel-bike-overlay">MOBILIDADE ELÉTRICA <span>Uma nova forma de olhar para a mobilidade.</span></div></div>
              <div className="funnel-visual-caption"><div><small>UM ECOSSISTEMA</small><b>Mobilidade. Participação. Comunidade.</b></div><Zap size={25} /></div>
            </div>
            <div className="funnel-float-card"><Sparkles size={17} /><span><b>Uma oportunidade para explorar</b><small>Conhece primeiro. Decide depois.</small></span></div>
          </div>
        </div>
        <a href="#oportunidade" className="funnel-scroll">DESCOBRE A PROPOSTA <span>↓</span></a>
      </section>

      <section className="funnel-video-section" aria-label="Vídeo de apresentação">
        <div className="funnel-video-copy">
          <span className="funnel-section-label">VÊ A APRESENTAÇÃO</span>
          <h2>Conhece a proposta <em>em poucos minutos.</em></h2>
          <p>Este espaço está preparado para receber o vídeo oficial de apresentação da TIMI.</p>
        </div>
        <div className="funnel-video-window">
          <img src="https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1400&q=85" alt="Ciclista numa estrada urbana" />
          <div className="funnel-video-shade" />
          <div className="funnel-video-placeholder"><span><Play size={24} fill="currentColor" /></span><b>Vídeo de apresentação</b><small>Link oficial a adicionar</small></div>
          <div className="funnel-video-corner">TIMI · APRESENTAÇÃO</div>
        </div>
      </section>

      <section className="funnel-image-story">
        <div className="funnel-image-story-heading">
          <span className="funnel-section-label">UM OLHAR SOBRE A MOBILIDADE</span>
          <h2>Uma área em movimento.<br /><em>Novas possibilidades.</em></h2>
        </div>
        <div className="funnel-image-grid">
          <figure className="funnel-image-large"><img src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=85" alt="Bicicleta junto a uma paisagem urbana" /><figcaption>Mobilidade elétrica</figcaption></figure>
          <figure><img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85" alt="Pessoa a pedalar ao ar livre" /><figcaption>Mobilidade no dia a dia</figcaption></figure>
        </div>
        <p className="funnel-image-note">Imagens ilustrativas. Não representam necessariamente equipamentos, instalações ou ativos da TIMI.</p>
      </section>

      <section className="funnel-intro" id="oportunidade">
        <div className="funnel-section-label">PORQUÊ CONHECER A TIMI?</div>
        <h2>Mais do que mobilidade.<br /><em>Uma oportunidade de participação.</em></h2>
        <p>A proposta TIMI combina uma área de atividade concreta com mecanismos de participação e recomendação. Percebe cada componente e avalia se faz sentido para os teus objetivos.</p>
        <div className="funnel-pillar-grid">
          {pillars.map(({ icon: Icon, number, title, text }) => (
            <article className="funnel-pillar" key={number}>
              <div className="funnel-pillar-top"><span className="funnel-icon"><Icon size={22} /></span><small>{number}</small></div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="funnel-project-teaser">
        <div><span className="funnel-section-label">QUERES PERCEBER TODOS OS DETALHES?</span><h2>Consulta o projeto antes de tomares uma decisão.</h2><p>Na página de informação reunimos a descrição do projeto, modalidades, condições e os dados de rendimento que forem confirmados oficialmente.</p></div>
        <Link href="/projeto" className="funnel-cta">Ver informação do projeto <ArrowRight size={18} /></Link>
      </section>

      <section className="funnel-feature-band">
        <div className="funnel-feature-mark"><Wallet size={28} /></div>
        <div className="funnel-feature-copy">
          <span className="funnel-section-label">PARTICIPAÇÃO E POTENCIAL DE RENDIMENTO</span>
          <h2>Conhece as modalidades de participação associadas aos equipamentos.</h2>
          <p>Na interface da plataforma surgem rubricas como rendimento diário, dividendos de equipamentos e benefícios de tarefas de equipa. A existência destas rubricas não garante pagamentos: os critérios, a origem das receitas, os valores e a elegibilidade têm de ser confirmados nos termos oficiais.</p>
          <div className="funnel-revenue-grid"><span><b>Rendimento diário</b><small>Valores e condições a confirmar</small></span><span><b>Dividendos de equipamentos</b><small>Conforme regras do programa</small></span><span><b>Tarefas de equipa</b><small>Benefícios sujeitos a critérios</small></span><span><b>Recomendação</b><small>Incentivos segundo o plano oficial</small></span></div><JoinButton className="funnel-cta-light">Consultar a plataforma TIMI</JoinButton>
        </div>
        <div className="funnel-feature-aside"><ShieldCheck size={20} /><span>Sem promessas de ganhos. Consulta as condições oficiais e avalia os riscos antes de investir.</span></div>
      </section>

      <section className="funnel-network">
        <div className="funnel-network-art">
          <div className="funnel-network-orbit" />
          <div className="funnel-network-center"><Users size={30} /><b>A tua rede</b><small>PARTILHA A OPORTUNIDADE</small></div>
          <div className="funnel-network-node node-one"><span>01</span><b>Recomenda</b></div>
          <div className="funnel-network-node node-two"><span>02</span><b>Desenvolve</b></div>
          <div className="funnel-network-node node-three"><span>03</span><b>Acompanha</b></div>
        </div>
        <div className="funnel-network-copy">
          <span className="funnel-section-label">CRESCE ATRAVÉS DA RECOMENDAÇÃO</span>
          <h2>Não precisas de guardar a oportunidade só para ti.</h2>
          <p>A TIMI disponibiliza um programa de recomendação com incentivos e comissões associados à atividade da rede. Os critérios, níveis, percentagens e condições de pagamento são os definidos no plano oficial em vigor.</p>
          <JoinButton>Quero conhecer o programa</JoinButton>
        </div>
      </section>

      <section className="funnel-how" id="como-funciona">
        <div className="funnel-how-heading">
          <span className="funnel-section-label">SIMPLES PARA COMEÇAR</span>
          <h2>O teu primeiro passo<br /><em>é conhecer.</em></h2>
          <p>Não avances às cegas. Segue estes passos e toma uma decisão informada.</p>
        </div>
        <div className="funnel-steps">
          {steps.map(([title, text], index) => (
            <article className="funnel-step" key={title}>
              <span className="funnel-step-number">0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
              {index === 0 ? <ArrowUpRight size={20} /> : <Check size={19} />}
            </article>
          ))}
        </div>
      </section>

      <section className="funnel-objections">
        <div><CircleHelp size={25} /><span className="funnel-section-label">ANTES DE DECIDIR</span></div>
        <h2>Uma boa oportunidade começa com <em>boas perguntas.</em></h2>
        <p>Confirma quem é a entidade responsável, como funciona a participação, de onde vêm as receitas, que custos existem, como são feitos os levantamentos e o que acontece em diferentes cenários.</p>
        <div className="funnel-checklist">
          <span><Check size={16} /> Identidade e documentação da entidade</span>
          <span><Check size={16} /> Regras, custos e prazos</span>
          <span><Check size={16} /> Riscos e condições de levantamento</span>
        </div>
      </section>

      <section className="funnel-faq" id="perguntas">
        <div className="funnel-faq-heading"><span className="funnel-section-label">TENS DÚVIDAS?</span><h2>Respostas antes<br /><em>de avançares.</em></h2><p>Informação clara para avaliares a proposta com calma.</p></div>
        <div className="funnel-faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>
          ))}
        </div>
      </section>

      <section className="funnel-final">
        <div className="funnel-final-glow" />
        <span className="funnel-section-label">A TUA PRÓXIMA ETAPA</span>
        <h2>Descobre a TIMI.<br /><em>Avalia a oportunidade.</em></h2>
        <p>Cria a tua conta na plataforma oficial, consulta as modalidades disponíveis e decide com toda a informação.</p>
        <JoinButton>Quero inscrever-me na TIMI</JoinButton>
        <small><ShieldCheck size={14} /> Registo efetuado diretamente na plataforma oficial TIMI.</small>
      </section>

      <footer className="funnel-footer">
        <div className="funnel-footer-main"><Link href="/" className="funnel-brand">TIMI<span>®</span></Link><p>Mobilidade, participação e comunidade.</p></div>
        <div className="funnel-footer-links"><Link href="/projeto">Informação do projeto</Link><Link href="/termos">Termos e condições</Link><Link href="/privacidade">Privacidade</Link><a href={REGISTER_URL} target="_blank" rel="noreferrer">Plataforma oficial</a></div>
        <div className="funnel-disclaimer">A participação pode envolver risco de perda de capital. Qualquer rendimento é variável e não garantido. As receitas e estimativas apresentadas pela plataforma não constituem promessa de retorno. Confirma a entidade responsável, a documentação contratual, os custos, os riscos, as regras de funcionamento e as condições de levantamento antes de efetuares qualquer investimento. Esta página é uma apresentação independente e não constitui aconselhamento financeiro.</div>
      </footer>

      <div className="funnel-mobile-cta"><JoinButton>Inscrever-me na TIMI</JoinButton></div>
    </main>
  );
}
