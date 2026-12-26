import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacidade | TIMI Pages",
  description: "Informação sobre os dados pessoais tratados no pedido de criação de uma página TIMI Pages.",
};

const sections = [
  ["1. Quem trata os dados", "TIMI Pages é um serviço independente. Antes da abertura ao público, esta página tem de ser completada com a identificação legal e os contactos do responsável pelo tratamento. Não submetas dados pessoais enquanto essa identificação não estiver disponível."],
  ["2. Que dados são pedidos", "Os formulários podem recolher nome, endereço de email, telefone/WhatsApp, apresentação, localidade, endereço de fotografia, mensagem e registo da tua autorização. Quando pedes informações numa página pessoal, os dados que submetes são encaminhados para o representante identificado nessa página. Não incluas dados sensíveis nem informação de terceiros."],
  ["3. Para que são utilizados", "Os dados do formulário de adesão são utilizados para gerir o pedido de criação da página. Os dados submetidos no formulário de contacto de uma página pessoal são disponibilizados ao respetivo representante para que possa responder ao pedido de informação. Não são vendidos nem utilizados pela TIMI Pages para criar listas de publicidade."],
  ["4. Fundamento e escolha", "O envio do formulário depende da tua autorização para tratar os dados necessários à resposta ao pedido. Podes retirar essa autorização e pedir que o pedido seja apagado, sem afetar o tratamento realizado anteriormente."],
  ["5. Conservação e fornecedores", "Os dados só devem ser conservados durante o período necessário para responder ao pedido e cumprir obrigações legais aplicáveis. Os representantes devem utilizar os contactos apenas para responder ao pedido recebido e respeitar os pedidos de apagamento. A infraestrutura de alojamento e base de dados prevista é independente de outros projetos. Os fornecedores, localização do alojamento, papéis de cada interveniente e prazos concretos de conservação têm de ser identificados nesta política antes do lançamento."],
  ["6. Os teus direitos", "Podes solicitar acesso, retificação, apagamento, limitação ou oposição ao tratamento, nos termos da lei aplicável, e apresentar reclamação à Comissão Nacional de Proteção de Dados. Para exercer os teus direitos, utiliza o contacto do responsável pelo tratamento, que deverá ser publicado aqui antes do lançamento."],
  ["7. Segurança", "São aplicadas medidas técnicas para limitar o acesso aos pedidos e proteger as credenciais de serviço. Nenhum sistema pode garantir segurança absoluta."],
  ["8. Atualizações", "Esta informação pode ser revista quando o serviço, os fornecedores ou as operações de tratamento mudarem. A versão aplicável e a data de atualização devem ser indicadas antes da abertura do serviço."],
];

export default function PrivacyPage() {
  return <main className="demo-page legal-page">
    <header className="demo-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Voltar</Link></header>
    <article className="legal-card">
      <div className="eyebrow">TRANSPARÊNCIA</div>
      <h1>Política de privacidade</h1>
      <p className="legal-lead">Esta é a estrutura informativa do pré-lançamento. A identificação legal do responsável, contactos, fornecedores, localização do alojamento e prazos de conservação têm de ser preenchidos e confirmados antes de recolher dados de clientes.</p>
      {sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <p className="legal-warning">Pré-lançamento: não publicar o formulário para utilização comercial até completar e validar os elementos identificados nesta página.</p>
      <Link href="/checkout" className="text-link">Voltar ao pedido <span>↗</span></Link>
    </article>
  </main>;
}
