import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldAlert, ExternalLink, Info, Users, Coins, Bike, Award, FileCheck2 } from "lucide-react";
import "./projeto.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";
// Substituir pelo ficheiro oficial quando as fotografias forem fornecidas.
const PROJECT_HERO_IMAGE = "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1600&q=85";

const equipment = [
  ["T3", "560", "13", "390", "16"],
  ["T4", "1.300", "30", "900", "38"],
  ["T5", "2.700", "63", "1.890", "78"],
  ["T6", "5.200", "121", "3.630", "150"],
  ["T7", "10.000", "233", "6.990", "290"],
  ["T8", "20.000", "466", "13.980", "575"],
  ["T9", "40.000", "933", "27.990", "1.150"],
  ["T10", "80.000", "1.866", "55.980", "2.300"],
  ["T11", "160.000", "3.733", "111.990", "4.600"],
];

const commissions = [
  ["T3", "560", "56", "11,20"],
  ["T4", "1.300", "195", "39"],
  ["T5", "2.700", "405", "81"],
  ["T6", "5.200", "832", "208"],
  ["T7", "10.000", "1.600", "400"],
  ["T8", "20.000", "3.400", "1.000"],
  ["T9", "40.000", "6.800", "2.000"],
  ["T10", "80.000", "14.400", "4.800"],
];

const agentLevels = [
  ["Agente inicial", "3 membros L1", "80", "—", "—", "—"],
  ["Agente nível 1", "5 membros L1", "120", "30", "60", "90"],
  ["Agente nível 2", "Formar 2 agentes nível 1", "200", "60", "120", "180"],
  ["Agente nível 3", "Formar 2 agentes nível 2", "400", "120", "240", "360"],
  ["Agente nível 4", "Formar 2 agentes nível 3", "800", "250", "500", "750"],
  ["Agente nível 5", "Equipa de 700 pessoas", "1.600", "500", "1.000", "1.500"],
  ["Gerente A", "Equipa de 1.500 pessoas", "3.000", "1.000", "2.000", "3.000"],
  ["Gerente B", "Equipa de 4.000 pessoas", "7.000", "2.500", "5.000", "7.500"],
  ["Gerente sénior", "Equipa de 11.000 pessoas", "15.000", "5.000", "10.000", "15.000"],
  ["Gerente regional", "Equipa de 25.000 pessoas", "30.000", "12.000", "24.000", "36.000"],
];

const eliteExamples = [
  { title: "Elite S · 5 convites T3", commission: "56 × 5 = 280", promotion: "200", team: "300", total: "780 USDT" },
  { title: "Elite SS · 5 convites T4", commission: "195 × 5 = 975", promotion: "200", team: "1.000", total: "2.175 USDT" },
];

const recruitmentTotals = [
  ["1.º membro", "56", "195"],
  ["2.º membro", "112", "390"],
  ["3.º membro", "398", "1.165"],
  ["4.º membro", "454", "1.360"],
  ["5.º membro", "780", "2.175"],
];

const officialLinks = [
  ["Site indicado como oficial", "https://timivav.com"],
  ["Plataforma de registo", REGISTER_URL],
  ["Consulta de registo MSB (FinCEN)", "https://www.fincen.gov/msb-state-selector"],
  ["Registo empresarial da Califórnia", "https://bizfileonline.sos.ca.gov/search/business"],
  ["Registo empresarial de Hong Kong", "https://www.e-services.cr.gov.hk/"],
  ["Lojas parceiras (TIMI)", "https://timivav.com/#/news/newss"],
  ["Parceria de painéis publicitários", "https://tinyurl.com/TIMI-Outdoorda"],
  ["Centros de experiência", "https://tinyurl.com/TIMI-Experience-Center"],
  ["Documento PDF indicado pela equipa", "https://9847232.top/"],
  ["Página indicada para prevenção contra fraudes", "https://timiim.com/"],
  ["Voz de confiança TIMI", "https://timiuss.com"],
  ["X / Twitter", "https://x.com/TIMISHARED?s=20"],
  ["YouTube", "https://www.youtube.com/@TIMI-y9y"],
];

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="project-table-wrap"><table className="project-table"><thead><tr>{headers.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

export default function ProjetoPage() {
  return (
    <main className="timi-project">
      <header className="project-nav">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <Link href="/" className="project-back"><ArrowLeft size={16}/> Voltar à página inicial</Link>
        <a className="project-join" href={REGISTER_URL} target="_blank" rel="noreferrer">Criar conta <ArrowUpRight size={16}/></a>
      </header>

      <section className="project-hero">
        <span className="project-eyebrow">GUIA INFORMATIVO · DOCUMENTAÇÃO PARTILHADA PELA EQUIPA</span>
        <h1>Conhece o modelo.<br/><em>Analisa os números.</em></h1>
        <p>Uma explicação organizada do plano TIMI descrito no material que nos foi fornecido: equipamentos, rendimentos anunciados, comissões, progressão de equipa e benefícios.</p>
        <div className="project-hero-image">
          <img src={PROJECT_HERO_IMAGE} alt="Bicicleta em ambiente urbano" />
          <span>Mobilidade · Imagem ilustrativa, não representa um ativo TIMI verificado</span>
        </div>
      </section>

      <nav className="project-quick-nav" aria-label="Atalhos do plano"><a href="#equipment">Equipamentos</a><a href="#commissions">Comissões</a><a href="#team">Equipa e prémios</a><a href="#risks">Riscos e dúvidas</a></nav>\n\n      <section className="project-overview"><div><span className="project-eyebrow">RESUMO RÁPIDO</span><h2>O que vais encontrar <em>nesta página.</em></h2><p>Primeiro percebe a estrutura. Depois consulta os valores e as condições detalhadas.</p></div><div className="project-overview-grid"><article><Bike/><b>Equipamentos</b><span>Montantes e rendimentos anunciados.</span></article><article><Coins/><b>Comissões</b><span>Convites diretos e segundo nível.</span></article><article><Users/><b>Equipa</b><span>Níveis, prémios e exemplos Elite.</span></article></div></section>\n\n      <section className="project-disclosure">
        <ShieldAlert size={25}/>
        <div><strong>Leitura importante antes de considerar qualquer participação</strong><p>Os valores abaixo são transcritos do material atribuído à TIMI. Não foram auditados nem comprovam pagamentos, receitas operacionais, solvabilidade ou capacidade de reembolso. As taxas anunciadas são muito elevadas. Não são rendimentos garantidos. Podes perder parte ou a totalidade do capital. Não invistas dinheiro de que precises e não recrutres outras pessoas sem lhes explicares estes riscos.</p></div>
      </section>

      <section className="project-section-block">
        <div className="project-section-heading"><span className="project-eyebrow">01 · A PROPOSTA</span><h2>Participação associada<br/><em>a equipamentos.</em></h2><p>O documento descreve bicicletas partilhadas para as categorias T3 e T4 e veículos elétricos partilhados para categorias superiores, associando a cada nível um montante e um rendimento diário anunciado.</p></div>
        <div className="project-two-cards">
          <article><Bike/><span>PARCEIRO A</span><h3>Bicicletas partilhadas</h3><p>O documento associa os rendimentos das categorias iniciais a bicicletas partilhadas.</p></article>
          <article><Coins/><span>PARCEIRO B</span><h3>Veículos elétricos</h3><p>O documento associa os rendimentos das categorias superiores a veículos elétricos partilhados.</p></article>
        </div>
      </section>

      <section className="project-section-block project-dark-block">
        <div className="project-section-heading"><span className="project-eyebrow">02 · TABELA DE EQUIPAMENTOS</span><h2>Montantes e rendimentos<br/><em>anunciados no documento.</em></h2><p>Valores em USDT. O documento refere um período de parceria de 365 dias úteis, com renovação sujeita a acordo. A tabela de 30 dias usa 30 dias úteis, não um mês de calendário.</p></div>
        <DataTable headers={["Nível","Montante","Diário anunciado","30 dias úteis","Diário após Agente N1*"]} rows={equipment}/>
        <p className="project-table-note">* O material apresenta uma tabela de aumento diário após promoção a Agente de Nível 1 ou superior. A aplicação, duração, fonte de financiamento e condições deste subsídio não estão demonstradas. T9 e T10 são indicados como ofertas por tempo limitado.</p>
      </section>

      <section className="project-section-block">
        <div className="project-section-heading"><span className="project-eyebrow">03 · COMO FUNCIONA A REDE</span><h2>Recomendação direta<br/><em>e segundo nível.</em></h2><p>L1 é uma pessoa que convidas diretamente. L2 é alguém convidado por um membro L1. O plano atribui comissões diferentes conforme o nível de equipamento adquirido pelo novo parceiro.</p></div>
        <DataTable headers={["Equipamento","Compra indicada","Comissão L1","Comissão L2"]} rows={commissions}/>
        <div className="project-callout"><Users size={22}/><p>Exemplo descrito: se convidas A e A convida B, A é o teu L1 e B é o teu L2. A comissão L2 é atribuída ao patrocinador original segundo a tabela do plano. A tabela fornecida apresenta comissões até T10; não indica comissão L1/L2 para T11.</p></div>
      </section>

      <section className="project-section-block project-dark-block">
        <div className="project-section-heading"><span className="project-eyebrow">04 · OS PRIMEIROS CINCO CONVITES</span><h2>Exemplos acumulados<br/><em>apresentados pela TIMI.</em></h2><p>O documento exemplifica cinco convites diretos, todos com o mesmo nível de equipamento. Os totais incluem comissões e prémios de promoção indicados no material.</p></div>
        <DataTable headers={["Etapa","Total T3 indicado","Total T4 indicado"]} rows={recruitmentTotals}/>
        <div className="project-note-grid">
          <article><span>EXEMPLO ELITE S</span><h3>780 USDT</h3><p>5 convites T3: 280 de comissões + 200 de bónus de promoção + 300 de bónus adicional de equipa.</p></article>
          <article><span>EXEMPLO ELITE SS</span><h3>2.175 USDT</h3><p>5 convites T4: 975 de comissões + 200 de bónus de promoção + 1.000 de bónus adicional de equipa.</p></article>
        </div>
        <p className="project-table-note">Os exemplos dependem de cinco adesões com aquisição de equipamento e do cumprimento/aprovação dos requisitos. O material diz que alguns bónus adicionais devem ser solicitados ao gestor. Não são pagamentos comprovados nem garantidos.</p>
      </section>

      <section className="project-section-block">
        <div className="project-section-heading"><span className="project-eyebrow">05 · AJUDA À EQUIPA</span><h2>Bónus de apoio<br/><em>ao desenvolvimento.</em></h2><p>Depois da promoção Elite, o documento descreve recompensas por ajudar membros L1 a construir as respetivas equipas.</p></div>
        <div className="project-two-cards">
          <article><span>ELITE S</span><h3>200 USDT</h3><p>Por ajudar um membro L1 a formar uma equipa de cinco pessoas. O exemplo de cinco membros L1 apoiados totaliza 1.000 USDT.</p></article>
          <article><span>ELITE SS</span><h3>500 USDT</h3><p>Por ajudar um membro L1 a formar uma equipa de cinco pessoas. O exemplo de cinco membros L1 apoiados totaliza 2.500 USDT.</p></article>
        </div>
        <p className="project-table-note">O material não esclarece todos os critérios de validação, prazos, limites, origem dos fundos ou se os bónus são cumulativos com outras campanhas.</p>
      </section>

      <section className="project-section-block project-dark-block">
        <div className="project-section-heading"><span className="project-eyebrow">06 · PROGRESSÃO</span><h2>Níveis de agente<br/><em>e metas de equipa.</em></h2><p>O documento associa progressão, bónus e benefícios ao número de membros e à formação de outros agentes.</p></div>
        <DataTable headers={["Nível","Requisito descrito","Bónus promoção","Bónus 10 dias","20 dias","30 dias"]} rows={agentLevels}/>
        <p className="project-table-note">O material refere pagamentos de salário nos dias 1, 11 e 21 de cada mês, mas também apresenta uma linha de 30/60/90 USDT para Agente N1 e valores diferentes para outros níveis. A relação entre estas rubricas, a elegibilidade e a continuidade dos pagamentos precisa de confirmação escrita.</p>
      </section>

      <section className="project-section-block">
        <div className="project-section-heading"><span className="project-eyebrow">07 · BENEFÍCIOS ADICIONAIS</span><h2>Subsídios e apoio<br/><em>mencionados no plano.</em></h2></div>
        <div className="project-benefit-list">
          <article><Award/><div><h3>Aumento diário após Agente Nível 1</h3><p>O plano apresenta uma tabela de rendimento diário aumentado para agentes aprovados. Os valores constam da tabela de equipamentos acima; a fonte financeira e as condições detalhadas não são explicadas.</p></div></article>
          <article><FileCheck2/><div><h3>Benefícios médicos</h3><p>O documento descreve reembolsos sujeitos a nível, pontuação, comprovativos e aprovação. Porém, a validade indicada é de 1 de janeiro a 31 de dezembro de 2026. Não assumas que continua em vigor em 2027 sem uma política renovada por escrito.</p></div></article>
          <article><Award/><div><h3>Prémios e benefícios por escalão</h3><p>São mencionados dispositivos, ouro, automóvel e habitação para escalões superiores. Não há aqui confirmação de entrega, disponibilidade, valor de mercado, impostos ou condições completas.</p></div></article>
        </div>
      </section>

      <section className="project-section-block project-dark-block">
        <div className="project-section-heading"><span className="project-eyebrow">08 · IDENTIDADE E DOCUMENTAÇÃO</span><h2>Dados e ligações<br/><em>partilhados pela equipa.</em></h2><p>O material identifica a entidade como TIMI Sharing Technology Co Ltd e indica o número 31000310065469. As ligações abaixo foram fornecidas pela equipa; a sua presença não confirma, por si só, a identidade, autorização ou legitimidade da atividade.</p></div>
        <div className="project-company-card"><strong>TIMI Sharing Technology Co Ltd</strong><span>Número indicado no material: 31000310065469</span><span>Website indicado: timivav.com</span></div>
        <div className="project-links">{officialLinks.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer"><span>{label}</span><ExternalLink size={15}/></a>)}</div>
        <div className="project-callout"><Info size={22}/><p><strong>Nota sobre FinCEN:</strong> o registo MSB não é uma licença de investimento nem uma aprovação ou recomendação do governo dos EUA. A própria FinCEN diz que não verifica os dados apresentados pelo registante e que a inclusão na pesquisa não certifica a legitimidade da empresa. Consulta o aviso oficial antes de interpretar qualquer referência a “licença MSB”. <a href="https://www.fincen.gov/msb-registration-web-site/" target="_blank" rel="noreferrer">Consultar esclarecimento da FinCEN <ExternalLink size={13}/></a>.</p></div>
      </section>

      <section className="project-section-block">
        <div className="project-section-heading"><span className="project-eyebrow">09 · PONTOS POR ESCLARECER</span><h2>O que deves confirmar<br/><em>antes de qualquer pagamento.</em></h2></div>
        <div className="project-questions">
          {[
            "Que entidade jurídica assina o contrato e recebe efetivamente os USDT?",
            "Que prova independente existe das bicicletas e veículos em operação, da sua propriedade e das receitas geradas?",
            "Como são calculados e financiados os rendimentos diários anunciados? Existem contas auditadas?",
            "O que acontece ao capital no fim dos 365 dias úteis? Existe reembolso contratual ou apenas renovação?",
            "Quais são as regras de levantamento, taxas, limites, bloqueios e rede blockchain utilizada?",
            "Os bónus dependem de compras/recrutamento? O que acontece se não houver novos membros?",
            "Porque diferem os valores de bónus de promoção (80, 120 e 200 USDT) entre secções do documento?",
            "O plano de saúde e as campanhas continuam válidos em 2027? Onde está a versão atualizada e assinada?",
            "Que licenças/autorização são necessárias nos países onde a empresa capta participantes?"
          ].map((q,i)=><div key={q}><span>0{i+1}</span><p>{q}</p></div>)}
        </div>
      </section>

      <section className="project-disclosure project-disclosure-bottom">
        <ShieldAlert size={25}/>
        <div><strong>Risco elevado e informação não verificada</strong><p>Os rendimentos diários e as recompensas de recrutamento apresentados são alegações do material recebido. A combinação de retornos anunciados muito elevados com comissões multinível torna essencial uma verificação independente da atividade, receitas, contratos, entidade legal e possibilidade real de levantamento. Esta página não recomenda a participação nem constitui aconselhamento financeiro.</p></div>
      </section>

      <section className="project-bottom">
        <span className="project-eyebrow">INFORMA-TE ANTES DE DECIDIR</span>
        <h2>Conhece todos os detalhes.<br/><em>Não avances com dúvidas.</em></h2>
        <p>Consulta a documentação, confirma as condições diretamente com a entidade responsável e avalia os riscos por tua conta.</p>
        <a className="project-join project-join-large" href={REGISTER_URL} target="_blank" rel="noreferrer">Aceder à plataforma TIMI <ArrowUpRight size={18}/></a>
        <Link href="/" className="project-return-link">Voltar à apresentação</Link>
      </section>

      <footer className="project-footer">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <p>Apresentação independente baseada em material fornecido pela equipa. Valores e condições não auditados. A participação pode envolver perda total do capital; rendimentos não são garantidos.</p>
      </footer>
    </main>
  );
}
