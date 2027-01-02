import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacidade | TIMI Pages",
  description: "Informação preliminar sobre os dados tratados pela plataforma independente TIMI Pages.",
};

const sections = [
  ["1. Responsável pelo tratamento", "A TIMI Pages é uma plataforma independente de criação e alojamento de landing pages. Esta página ainda não contém a identificação legal completa do responsável pelo tratamento nem os respetivos contactos. Esses elementos têm de ser preenchidos e confirmados antes da abertura comercial."],
  ["2. Dados da conta", "Para criar uma conta são pedidos o nome, o número de telemóvel e uma palavra-passe. O número funciona apenas como identificador de acesso e não é confirmado por SMS. A autenticação é processada pelo Supabase Auth; a aplicação não guarda a palavra-passe em texto simples. Não enviamos emails, SMS ou códigos de autenticação."],
  ["3. Dados da landing page", "O utilizador pode publicar nome, apresentação, localidade, contacto WhatsApp, fotografia e outros textos escolhidos por si. Estes conteúdos ficam visíveis publicamente no endereço da página. Não publiques dados pessoais de terceiros sem autorização."],
  ["4. Formulários de contacto", "O formulário de contacto público está desativado por defeito. Só será ativado quando a política estiver completa e os textos de consentimento forem validados. Quando estiver ativo, poderá recolher nome, email, WhatsApp opcional e mensagem, para encaminhar o pedido ao responsável pela página. A TIMI Pages não verifica a identidade, a condição de representante, a veracidade dos dados ou a atividade TIMI."],
  ["5. Fornecedores e alojamento", "A plataforma utiliza Supabase para autenticação, base de dados e armazenamento de fotografias, e Vercel para alojamento da aplicação. A localização, os papéis de cada fornecedor, os prazos de conservação e os mecanismos de transferência de dados devem ser confirmados e descritos em detalhe antes do lançamento comercial."],
  ["6. Conservação e direitos", "Os prazos concretos de conservação ainda têm de ser definidos. Antes do lançamento, serão publicados os meios de contacto para solicitar acesso, retificação, apagamento, limitação ou oposição ao tratamento, bem como para apresentar reclamação à Comissão Nacional de Proteção de Dados, nos termos aplicáveis."],
  ["7. Segurança", "A plataforma utiliza controlos de acesso, sessões protegidas, permissões de base de dados e limites de tentativas. Nenhum sistema pode garantir segurança absoluta."],
  ["8. Serviços externos", "A página pode carregar imagens da Unsplash, tipos de letra do Google Fonts e vídeos do YouTube. Estes fornecedores podem receber dados técnicos do teu dispositivo quando o respetivo conteúdo é solicitado. Os vídeos são carregados apenas depois de selecionares a opção de reprodução. Consulta a Política de Cookies para mais informação."],
  ["9. Atualizações", "Esta política será atualizada quando os dados tratados, fornecedores ou funcionalidades mudarem. A versão final e a data de entrada em vigor serão publicadas antes da abertura comercial."],
];

export default function PrivacyPage() {
  return <main className="demo-page legal-page">
    <header className="demo-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Voltar</Link></header>
    <article className="legal-card">
      <div className="eyebrow">TRANSPARÊNCIA</div>
      <h1>Política de privacidade</h1>
      <p className="legal-lead">Documento preliminar de pré-lançamento. A identificação legal do responsável, contactos, prazos de conservação e restantes elementos obrigatórios têm de ser completados e revistos antes da abertura comercial.</p>
      {sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <p className="legal-warning">Pré-lançamento: o formulário de contacto permanece desativado até à conclusão e validação desta política.</p>
      <div className="legal-related-links"><Link href="/cookies" className="text-link">Política de cookies <span>↗</span></Link><Link href="/termos" className="text-link">Condições de utilização <span>↗</span></Link></div>
    </article>
  </main>;
}
