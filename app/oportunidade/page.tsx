import Link from "next/link";
import { ArrowLeft, ArrowRight, Bike, CheckCircle2, CircleHelp, FileText, GitBranch, ShieldCheck, Users, Wallet } from "lucide-react";

const steps = [
  { n: "01", title: "Conhece os equipamentos", text: "Explora as bicicletas e scooters elétricas apresentadas e consulta as condições associadas a cada opção." },
  { n: "02", title: "Percebe o modelo", text: "Vê como funciona a participação, quais são as regras de recomendação e em que condições podem existir comissões." },
  { n: "03", title: "Fala com o representante", text: "Coloca as tuas dúvidas, confirma a documentação e avalia se faz sentido para ti. Não avances sem compreender os custos e as condições." },
];

const questions = [
  ["Tenho de comprar um equipamento para participar?", "As opções, os requisitos e os valores aplicáveis devem ser confirmados na documentação oficial e com o representante. Esta página não substitui esses termos."],
  ["Os rendimentos apresentados são garantidos?", "Não. Qualquer valor diário, mensal ou projeção deve ser entendido como um exemplo do plano apresentado, sujeito às condições, disponibilidade e riscos aplicáveis. Não existe garantia de rendimento."],
  ["Como funcionam as recomendações?", "A apresentação descreve níveis de recomendação L1 e L2. A elegibilidade, base de cálculo, momento de pagamento e eventuais exclusões devem ser confirmados antes de aderir."],
  ["Existem níveis e benefícios adicionais?", "O material apresenta níveis de progressão e benefícios associados. A atribuição depende dos critérios e regras oficiais; pede sempre a versão atualizada e os requisitos completos."],
  ["Quem esclarece as minhas dúvidas?", "O representante associado a esta página pode explicar o processo e encaminhar-te para a documentação oficial. Confirma sempre a informação diretamente antes de tomar uma decisão."],
];

export default function OpportunityPage() {
  return <main className="timi-opportunity-page">
    <header className="timi-opportunity-nav">
      <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
      <nav><Link href="/demo">Ver exemplos</Link><Link href="/entrar">Entrar</Link></nav>
    </header>

    <section className="timi-opportunity-hero">
      <div className="timi-opportunity-hero-copy">
        <span className="timi-opportunity-eyebrow">MOBILIDADE ELÉTRICA · OPORTUNIDADE TIMI</span>
        <h1>Conhece a oportunidade.<br/><em>Ao teu ritmo.</em></h1>
        <p>Aqui encontras uma explicação simples sobre os equipamentos, como funciona a participação e o que deves confirmar antes de decidir. Se tiveres dúvidas, podes falar com a pessoa que te enviou esta página.</p>
        <div className="timi-opportunity-actions"><a className="timi-opportunity-primary" href="#como-funciona">Conhecer o modelo <ArrowRight size={17}/></a><a className="timi-opportunity-secondary" href="#perguntas">Ver perguntas frequentes</a></div>
        <div className="timi-opportunity-trust"><span><CheckCircle2 size={15}/> Informação organizada</span><span><CheckCircle2 size={15}/> Sem promessas de ganhos</span><span><CheckCircle2 size={15}/> Contacto direto</span></div>
      </div>
      <div className="timi-opportunity-hero-visual">
        <div className="timi-opportunity-visual-top"><span>ECOSSISTEMA DE MOBILIDADE</span><span>01 / 03</span></div>
        <div className="timi-opportunity-vehicle"><Bike size={86} strokeWidth={1}/></div>
        <div className="timi-opportunity-visual-bottom"><b>Bicicletas e scooters elétricas</b><span>Conhece os equipamentos e as opções disponíveis na apresentação.</span></div>
      </div>
    </section>

    <section className="timi-opportunity-section" id="como-funciona">
      <div className="timi-opportunity-heading"><span className="timi-opportunity-eyebrow">COMEÇA PELO ESSENCIAL</span><h2>É simples.<br/><em>Começa por conhecer.</em></h2><p>Lê a informação com calma. Não precisas de decidir agora.</p></div>
      <div className="timi-opportunity-steps">{steps.map(s=><article key={s.n}><span>{s.n}</span><div><h3>{s.title}</h3><p>{s.text}</p></div><ArrowRight size={18}/></article>)}</div>
    </section>

    <section className="timi-opportunity-model">
      <div className="timi-opportunity-model-intro"><span className="timi-opportunity-eyebrow">O MODELO APRESENTADO</span><h2>Equipamentos.<br/><em>Recomendação. Progressão.</em></h2><p>A apresentação TIMI reúne várias dimensões. Cada uma deve ser analisada separadamente, incluindo os requisitos, os custos, os prazos e as condições de elegibilidade.</p></div>
      <div className="timi-opportunity-model-grid">
        <article><span><Bike size={20}/></span><small>01 · EQUIPAMENTOS</small><h3>Bicicletas e scooters</h3><p>Consulta as opções, os níveis identificados no plano e os respetivos valores e condições atualizados.</p></article>
        <article><span><Wallet size={20}/></span><small>02 · PLANO ECONÓMICO</small><h3>Valores e projeções</h3><p>Analisa a base de cálculo, os custos, os períodos e as condições por detrás de cada exemplo de rendimento.</p></article>
        <article><span><GitBranch size={20}/></span><small>03 · RECOMENDAÇÃO</small><h3>Recomendações</h3><p>A apresentação inclui regras para recomendações diretas e indiretas. Confirma sempre quando existe direito a comissão e como é calculada.</p></article>
        <article><span><Users size={20}/></span><small>04 · PROGRESSÃO</small><h3>Equipa e níveis</h3><p>Conhece os critérios de progressão e os benefícios descritos no material, sem confundir elegibilidade com atribuição automática.</p></article>
      </div>
    </section>

    <section className="timi-opportunity-transparency">
      <div className="timi-opportunity-transparency-icon"><ShieldCheck size={24}/></div>
      <div><span className="timi-opportunity-eyebrow">TRANSPARÊNCIA PRIMEIRO</span><h2>Os números precisam<br/><em>de contexto.</em></h2><p>Os valores e projeções apresentados em materiais comerciais não constituem garantia de rendimento. Antes de qualquer decisão, confirma a versão atual do plano, todos os custos, regras de pagamento, condições de cancelamento, riscos e enquadramento contratual. Não tomes uma decisão com base apenas em simulações ou testemunhos.</p></div>
      <div className="timi-opportunity-checklist"><b>Antes de avançar, confirma:</b><span><CheckCircle2 size={16}/> Custos totais e pagamentos</span><span><CheckCircle2 size={16}/> Regras e condições de comissões</span><span><CheckCircle2 size={16}/> Critérios de progressão e benefícios</span><span><CheckCircle2 size={16}/> Contrato, cancelamento e riscos</span></div>
    </section>

    <section className="timi-opportunity-faq" id="perguntas"><div><span className="timi-opportunity-eyebrow">DÚVIDAS FREQUENTES</span><h2>Antes de falares<br/><em>com alguém.</em></h2><p>Se uma resposta não estiver clara, pede a documentação oficial e esclarecimentos por escrito.</p></div><div className="timi-opportunity-questions">{questions.map(([q,a])=><details key={q}><summary>{q}<CircleHelp size={17}/></summary><p>{a}</p></details>)}</div></section>

    <section className="timi-opportunity-cta"><FileText size={22}/><span className="timi-opportunity-eyebrow">O PRÓXIMO PASSO É TEU</span><h2>Ficaste com dúvidas?<br/><em>Podemos ajudar.</em></h2><p>Deixa os teus contactos. A pessoa que te apresentou esta página poderá falar contigo e esclarecer as tuas dúvidas. Não ficas obrigado a avançar.</p><Link href="/checkout?intent=opportunity">Quero saber mais <ArrowRight size={17}/></Link></section>
    <footer className="timi-opportunity-footer"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><span>Informação introdutória · Confirma sempre as condições oficiais e atualizadas.</span><Link href="/privacidade">Privacidade</Link></footer>
  </main>;
}
