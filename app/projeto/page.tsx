import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import "./projeto.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

const sections = [
  { title: "O que é o projeto", body: "Esta secção será preenchida com a descrição oficial da TIMI, a entidade responsável, o modelo de negócio e a atividade desenvolvida." },
  { title: "Como funciona a participação", body: "Aqui serão explicadas as modalidades disponíveis, os equipamentos associados, os requisitos de adesão, os custos e as condições aplicáveis." },
  { title: "Possíveis rendimentos", body: "Os valores, percentagens, exemplos e periodicidade só serão publicados depois de recebermos e verificarmos os dados e regras oficiais. Não existem rendimentos garantidos." },
  { title: "Recomendação e equipa", body: "Esta área irá detalhar o plano de recomendação, níveis, critérios de elegibilidade, cálculo de comissões e condições de pagamento." },
];

export default function ProjetoPage() {
  return (
    <main className="timi-project">
      <header className="project-nav">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <Link href="/" className="project-back"><ArrowLeft size={16}/> Voltar à página inicial</Link>
        <a className="project-join" href={REGISTER_URL} target="_blank" rel="noreferrer">Criar conta <ArrowUpRight size={16}/></a>
      </header>

      <section className="project-hero">
        <span className="project-eyebrow">INFORMAÇÃO DO PROJETO</span>
        <h1>Percebe como funciona.<br/><em>Decide com informação.</em></h1>
        <p>Uma página dedicada a explicar a proposta TIMI em detalhe. Os dados financeiros e as condições específicas serão apresentados com base na documentação oficial.</p>
        <div className="project-hero-image">
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=85" alt="Mobilidade ativa e bicicleta" />
          <span>Mobilidade elétrica · Imagem ilustrativa</span>
        </div>
      </section>

      <section className="project-content">
        <div className="project-content-heading">
          <span className="project-eyebrow">O QUE PRECISAS DE SABER</span>
          <h2>O projeto, explicado<br/><em>ponto por ponto.</em></h2>
          <p>Sem estimativas inventadas ou promessas de retorno. Informação clara, organizada e sujeita a confirmação documental.</p>
        </div>
        <div className="project-sections">
          {sections.map((section, index) => (
            <article className="project-section" key={section.title}>
              <span className="project-number">0{index + 1}</span>
              <div><h3>{section.title}</h3><p>{section.body}</p></div>
              <FileText size={20}/>
            </article>
          ))}
        </div>
      </section>

      <section className="project-returns">
        <div className="project-returns-icon"><CheckCircle2 size={25}/></div>
        <div><span className="project-eyebrow">DADOS E SIMULAÇÕES</span><h2>Os números entram aqui quando estiverem confirmados.</h2><p>Quando forneceres a tabela oficial, acrescentamos os montantes de participação, exemplos de cálculo, periodicidade, custos, limites, condições de levantamento e cenários de risco. Cada simulação será identificada como estimativa e acompanhada das respetivas condições.</p></div>
      </section>

      <section className="project-verify">
        <ShieldCheck size={25}/>
        <div><h2>Antes de participares</h2><p>Confirma a identidade da entidade contratante, os documentos legais, os termos, a origem das receitas, os custos, a possibilidade de perda de capital e as regras de levantamento. Não invistas dinheiro de que precises nem tomes decisões com base em rendimentos anunciados como garantidos.</p></div>
      </section>

      <section className="project-bottom">
        <span className="project-eyebrow">QUERES EXPLORAR A PLATAFORMA?</span>
        <h2>Começa por conhecer.<br/><em>Depois decide.</em></h2>
        <a className="project-join project-join-large" href={REGISTER_URL} target="_blank" rel="noreferrer">Aceder ao registo TIMI <ArrowUpRight size={18}/></a>
        <Link href="/" className="project-return-link">Voltar à apresentação</Link>
      </section>

      <footer className="project-footer">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <p>Esta página é uma apresentação independente e não constitui aconselhamento financeiro. A participação pode envolver risco de perda de capital e qualquer rendimento é variável e não garantido.</p>
      </footer>
    </main>
  );
}
