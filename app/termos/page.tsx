import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Condições de utilização | TIMI",
  description: "Condições de utilização desta página independente de apresentação da TIMI.",
};

const sections = [
  ["1. Finalidade", "Esta página tem finalidade exclusivamente informativa e de apresentação independente da TIMI. Não é o site oficial da TIMI nem representa a empresa."],
  ["2. Sem contas ou recolha de contactos", "Não existe criação de contas, área reservada, backoffice, formulários de contacto, publicação de perfis ou armazenamento de dados pessoais de visitantes nesta página."],
  ["3. Ligações externas", "Os botões de registo encaminham para a plataforma externa da TIMI através de um link de referência. O registo, a eventual adesão e qualquer fornecimento de dados decorrem diretamente nessa plataforma e estão sujeitos aos respetivos termos e políticas."],
  ["4. Informação e condições", "O conteúdo desta página é uma apresentação geral e não substitui a informação, os termos ou os documentos oficiais da TIMI. As características dos serviços, opções de participação, custos, condições e riscos devem ser confirmados diretamente na plataforma e na documentação aplicável."],
  ["5. Sem garantias", "Não são prometidos rendimentos, resultados ou retornos garantidos. Qualquer decisão de adesão deve ser tomada apenas depois de leres e compreenderes as condições oficiais."],
  ["6. Disponibilidade", "A página é disponibilizada tal como está e pode ser alterada, suspensa ou retirada. Não é garantida disponibilidade ininterrupta nem que os links externos permaneçam inalterados."],
  ["7. Contacto e identificação", "Esta apresentação é mantida de forma independente. Os dados de identificação e contacto do responsável devem ser acrescentados antes de qualquer exploração comercial que os torne legalmente obrigatórios."],
];

export default function TermsPage() {
  return <main className="demo-page legal-page">
    <header className="demo-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Voltar</Link></header>
    <article className="legal-card">
      <div className="eyebrow">REGRAS CLARAS</div>
      <h1>Condições de utilização</h1>
      <p className="legal-lead">Estas condições descrevem o uso desta página informativa independente. O registo e a adesão à TIMI são tratados exclusivamente na plataforma externa.</p>
      {sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <p className="legal-warning">Estas condições não substituem os termos oficiais da TIMI nem constituem uma oferta comercial da empresa.</p>
      <div className="legal-related-links"><Link href="/privacidade" className="text-link">Política de privacidade <span>↗</span></Link><Link href="/cookies" className="text-link">Política de cookies <span>↗</span></Link></div>
    </article>
  </main>;
}
