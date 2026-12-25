import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Condições de utilização | TIMI Pages",
  description: "Condições previstas para o serviço independente TIMI Pages.",
};

const sections = [
  ["1. O serviço", "TIMI Pages é um serviço independente destinado a preparar e alojar páginas pessoais para promotores. Não é o site oficial da TIMI, não atua em nome da TIMI e não garante qualquer relação comercial, aprovação ou resultado associado à TIMI."],
  ["2. Estado de pré-lançamento", "O formulário atualmente disponível serve apenas para manifestar interesse. O envio não constitui contrato, não cria uma página publicada, não reserva um domínio e não implica pagamento."],
  ["3. Preços previstos", "A oferta planeada é de 100 € por 12 meses numa compra direta ou 50 € por 12 meses através de um link de recomendação direta válido. O preço, o conteúdo incluído, a data de início e as condições finais serão apresentados para aceitação antes de qualquer pagamento. Não existe cobrança nesta fase."],
  ["4. Recomendações diretas", "O modelo previsto atribui 20 € de saldo ao representante por cada compra direta validada através do seu link pessoal. Não existem níveis, comissões em cadeia ou recompensas por recomendações indiretas. As regras definitivas, validação, prazo de segurança, cancelamentos e eventual levantamento serão publicadas antes de ativar esta funcionalidade. Atualmente não existem pagamentos ou levantamentos de comissões."],
  ["5. Conteúdos e responsabilidades", "O utilizador é responsável pela exatidão e legitimidade dos textos, fotografias, marcas e contactos que fornece. Não deve publicar conteúdos sem autorização, enganosos, ilícitos ou que prometam rendimentos ou resultados não comprovados. A publicação depende de validação e da disponibilidade do serviço."],
  ["6. Marca e materiais TIMI", "O utilizador deve respeitar as regras e autorizações aplicáveis à utilização de marcas, logótipos e materiais de terceiros. TIMI Pages não concede direitos sobre marcas ou conteúdos TIMI."],
  ["7. Duração e renovação", "A duração prevista é de 12 meses a partir da ativação confirmada. Não existe renovação automática nesta fase. O preço de renovação e as condições serão comunicados antes da contratação."],
  ["8. Identificação do prestador e contacto", "Antes de aceitar pagamentos ou disponibilizar o serviço ao público, esta página deve identificar a pessoa ou entidade prestadora, morada profissional, contactos, informação fiscal aplicável e meios de resolução de litígios, após validação jurídica."],
];

export default function TermsPage() {
  return <main className="demo-page legal-page">
    <header className="demo-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Voltar</Link></header>
    <article className="legal-card">
      <div className="eyebrow">REGRAS CLARAS</div>
      <h1>Condições de utilização</h1>
      <p className="legal-lead">Condições preliminares para revisão. A versão contratual final e a identificação do prestador têm de estar completas antes de aceitar pagamentos.</p>
      {sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <p className="legal-warning">Pré-lançamento: estas condições não substituem a revisão jurídica nem constituem uma oferta de contratação ativa.</p>
      <Link href="/checkout" className="text-link">Voltar ao pedido <span>↗</span></Link>
    </article>
  </main>;
}
