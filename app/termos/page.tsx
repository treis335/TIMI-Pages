import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Condições de utilização | TIMI Pages",
  description: "Condições preliminares da plataforma independente TIMI Pages.",
};

const sections = [
  ["1. O serviço", "TIMI Pages é uma ferramenta independente para criar, personalizar, publicar e alojar landing pages. Disponibiliza um único modelo de página pessoal, com estrutura igual para todos e conteúdos editáveis pelo utilizador."],
  ["2. Independência e limites", "TIMI Pages não é o site oficial da TIMI, não atua em nome da TIMI e não valida identidades, condição de representante, elegibilidade, contactos, vendas, comissões, rendimentos ou qualquer atividade TIMI. A criação de uma conta ou publicação de uma página não constitui aprovação ou certificação por parte da TIMI."],
  ["3. Conta e acesso", "A conta é criada com nome, número de telemóvel e palavra-passe. O número é utilizado como identificador de acesso, não é verificado por SMS e não serve para confirmar identidade. Não existe envio de emails ou SMS pela plataforma. A recuperação de acesso será feita por processo manual de suporte, cujos contactos serão publicados antes do lançamento."],
  ["4. Conteúdos publicados", "O utilizador é responsável pela exatidão, legitimidade e atualização dos conteúdos que publica, bem como por obter as autorizações necessárias para utilizar fotografias, marcas, logótipos, textos e contactos. Não deve publicar informação enganosa, ilícita, confidencial ou pertencente a terceiros sem autorização."],
  ["5. Contactos", "O formulário de contacto público está desativado por defeito. Se vier a ser ativado, os dados submetidos serão disponibilizados ao responsável pela página para responder ao pedido, nos termos da política de privacidade e do consentimento apresentado no formulário. A plataforma não qualifica nem verifica os contactos."],
  ["6. Disponibilidade e publicação", "A plataforma procurará manter o serviço disponível, mas não garante disponibilidade ininterrupta. Poderá limitar ou suspender conteúdos que violem a lei, direitos de terceiros ou estas condições. O utilizador deve guardar cópias dos conteúdos que considere importantes."],
  ["7. Preços e pagamentos", "Não existe atualmente checkout, cobrança, pagamento de comissões ou renovação automática ativa. Qualquer preço, duração, renovação, política de cancelamento e condições de pagamento será apresentado e aceite antes de existir uma contratação comercial."],
  ["8. Identificação do prestador", "A identificação legal do prestador, morada, contactos, informação fiscal aplicável e meios de resolução de litígios têm de ser completados e revistos antes da abertura comercial."],
];

export default function TermsPage() {
  return <main className="demo-page legal-page">
    <header className="demo-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Voltar</Link></header>
    <article className="legal-card">
      <div className="eyebrow">REGRAS CLARAS</div>
      <h1>Condições de utilização</h1>
      <p className="legal-lead">Condições preliminares para revisão. A versão contratual final e a identificação do prestador serão completadas antes de aceitar pagamentos ou abrir o serviço comercialmente.</p>
      {sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <p className="legal-warning">Pré-lançamento: estas condições não substituem a revisão jurídica nem constituem uma oferta comercial ativa.</p>
      <div className="legal-related-links"><Link href="/privacidade" className="text-link">Política de privacidade <span>↗</span></Link><Link href="/cookies" className="text-link">Política de cookies <span>↗</span></Link></div>
    </article>
  </main>;
}
