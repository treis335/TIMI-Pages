import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Bike, CheckCircle2, CircleDollarSign,
  ShieldCheck, Users, Wallet, Zap
} from "lucide-react";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

function JoinButton({ children, secondary = false }: { children: ReactNode; secondary?: boolean }) {
  return (
    <a
      href={REGISTER_URL}
      target="_blank"
      rel="noreferrer"
      className={secondary ? "timi-join timi-join-secondary" : "timi-join"}
    >
      {children}<ArrowUpRight size={18} />
    </a>
  );
}

const benefits = [
  {
    icon: <Bike size={23} />,
    title: "Participação em equipamentos",
    text: "Conhece os equipamentos de mobilidade elétrica e as modalidades de participação disponibilizadas na plataforma TIMI."
  },
  {
    icon: <Wallet size={23} />,
    title: "Rendimento associado à atividade",
    text: "O programa apresenta receitas diárias estimadas ligadas aos equipamentos participantes, criando a possibilidade de rendimento passivo, de acordo com o seu funcionamento e as regras em vigor."
  },
  {
    icon: <Users size={23} />,
    title: "Recomendações e equipa",
    text: "Partilha a oportunidade, convida novos participantes e consulta as regras de comissões e incentivos da rede."
  },
  {
    icon: <Zap size={23} />,
    title: "Acompanhamento na plataforma",
    text: "Consulta registos de equipamentos, atividade, receitas, equipa e movimentos diretamente na tua conta."
  }
];

export default function Home() {
  return (
    <main className="timi-site">
      <header className="timi-header">
        <Link href="/" className="timi-logo">TIMI<span>.</span></Link>
        <nav aria-label="Navegação principal">
          <a href="#oportunidade">A oportunidade</a>
          <a href="#funcionamento">Como funciona</a>
          <JoinButton>Inscrever-me</JoinButton>
        </nav>
      </header>

      <section className="timi-hero">
        <div className="timi-hero-glow" />
        <div className="timi-hero-copy">
          <span className="timi-eyebrow"><span /> MOBILIDADE ELÉTRICA · OPORTUNIDADE TIMI</span>
          <h1>Entra na nova mobilidade.<br /><em>Participa na oportunidade.</em></h1>
          <p className="timi-hero-lead">
            A TIMI combina equipamentos de mobilidade elétrica com um modelo de participação
            que permite acompanhar receitas associadas aos equipamentos e benefícios por
            recomendação, de acordo com as regras do programa.
          </p>
          <div className="timi-hero-actions">
            <JoinButton>Quero fazer parte da TIMI</JoinButton>
            <a className="timi-text-link" href="#oportunidade">Descobrir a oportunidade <ArrowRight size={17} /></a>
          </div>
          <div className="timi-proofline">
            <span><CheckCircle2 size={16} /> Equipamentos e atividade</span>
            <span><CheckCircle2 size={16} /> Programa de recomendações</span>
            <span><CheckCircle2 size={16} /> Acompanhamento na plataforma</span>
          </div>
        </div>

        <div className="timi-hero-art" aria-label="Mobilidade elétrica TIMI">
          <div className="timi-art-orbit orbit-one" />
          <div className="timi-art-orbit orbit-two" />
          <div className="timi-art-label"><span className="timi-live-dot" /> A MOBILIDADE ESTÁ A MUDAR</div>
          <div className="timi-bike-visual">
            <Bike size={210} strokeWidth={1} />
            <span>MOVE WITH TIMI</span>
          </div>
          <div className="timi-art-bottom">
            <div><small>UM MODELO</small><b>Mobilidade + participação</b></div>
            <Zap size={24} />
          </div>
        </div>
      </section>

      <section className="timi-statement">
        <p>Não se trata apenas de acompanhar uma nova forma de mobilidade.</p>
        <h2>É também uma oportunidade para <em>participares no seu crescimento.</em></h2>
      </section>

      <section id="oportunidade" className="timi-section">
        <div className="timi-section-heading">
          <span className="timi-eyebrow">A OPORTUNIDADE TIMI</span>
          <h2>Várias formas de participar.<br /><em>Uma só plataforma.</em></h2>
          <p>Descobre os principais elementos do modelo TIMI e percebe como se relacionam antes de tomares uma decisão.</p>
        </div>
        <div className="timi-benefit-grid">
          {benefits.map((benefit, index) => (
            <article className="timi-benefit-card" key={benefit.title}>
              <div className="timi-benefit-icon">{benefit.icon}</div>
              <small>0{index + 1}</small>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="timi-opportunity-band">
        <div className="timi-band-icon"><CircleDollarSign size={28} /></div>
        <div>
          <span className="timi-eyebrow">RENDIMENTO E PARTICIPAÇÃO</span>
          <h2>Uma possibilidade de rendimento que pode continuar ao longo do tempo.</h2>
          <p>
            A plataforma apresenta receitas diárias estimadas e registos de rendimento
            associados aos equipamentos participantes. A atividade, os valores efetivos,
            os períodos de funcionamento, os encargos e as condições de levantamento
            dependem sempre das regras e dos resultados reais do programa.
          </p>
        </div>
        <div className="timi-band-note">
          <ShieldCheck size={20} />
          <span>Consulta as condições atuais antes de investir. Os rendimentos não são garantidos.</span>
        </div>
      </section>

      <section id="funcionamento" className="timi-section timi-how">
        <div className="timi-section-heading">
          <span className="timi-eyebrow">COMEÇA COM INFORMAÇÃO</span>
          <h2>Como entrar na TIMI.</h2>
          <p>O percurso começa no registo oficial. A partir daí, consulta as opções disponíveis e decide como pretendes participar.</p>
        </div>
        <div className="timi-steps">
          <article><b>01</b><div><h3>Faz o registo</h3><p>Cria a tua conta através da plataforma oficial TIMI.</p></div></article>
          <article><b>02</b><div><h3>Conhece as opções</h3><p>Consulta equipamentos, valores, regras de participação e condições aplicáveis.</p></div></article>
          <article><b>03</b><div><h3>Acompanha a atividade</h3><p>Usa a plataforma para consultar os registos, os resultados e a tua rede de recomendações.</p></div></article>
        </div>
      </section>

      <section className="timi-network">
        <div className="timi-network-visual">
          <div className="network-node node-main"><Users size={25} /><b>A tua rede</b></div>
          <div className="network-line line-a" /><div className="network-line line-b" />
          <div className="network-node node-left"><span>01</span><b>Convite</b></div>
          <div className="network-node node-right"><span>02</span><b>Equipa</b></div>
        </div>
        <div className="timi-network-copy">
          <span className="timi-eyebrow">CRESCE EM COMUNIDADE</span>
          <h2>Partilha a oportunidade.<br /><em>Constrói a tua rede.</em></h2>
          <p>O programa inclui incentivos e comissões de recomendação em vários níveis. A elegibilidade, os níveis, os cálculos e os pagamentos seguem exclusivamente o plano de compensação oficial em vigor.</p>
          <a href="#inscricao" className="timi-text-link">Quero conhecer o programa <ArrowRight size={17} /></a>
        </div>
      </section>

      <section className="timi-final-cta" id="inscricao">
        <div className="timi-final-glow" />
        <span className="timi-eyebrow">O PRÓXIMO PASSO É TEU</span>
        <h2>Descobre o que a TIMI<br /><em>pode representar para ti.</em></h2>
        <p>Faz o teu registo oficial, consulta toda a informação disponível e avalia a oportunidade com clareza.</p>
        <JoinButton>Inscrição oficial TIMI</JoinButton>
        <small>O registo é feito diretamente na plataforma oficial.</small>
      </section>

      <footer className="timi-footer">
        <Link href="/" className="timi-logo">TIMI<span>.</span></Link>
        <span>Apresentação independente da oportunidade TIMI.</span>
        <div><Link href="/termos">Termos e condições</Link><Link href="/privacidade">Privacidade</Link></div>
      </footer>
      <div className="timi-legal-note">
        A participação envolve risco financeiro. Receitas apresentadas na plataforma podem ser estimativas e não constituem promessa ou garantia de rendimento. Os resultados podem variar e dependem, entre outros fatores, da atividade dos equipamentos, das regras do programa, de custos, taxas e condições de levantamento. Antes de investir, confirma a identidade da entidade responsável, a documentação contratual, os riscos e todas as condições oficiais. Esta página é informativa e não constitui aconselhamento financeiro.
      </div>
    </main>
  );
}
