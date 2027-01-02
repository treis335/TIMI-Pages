import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacidade | TIMI",
  description: "Informação sobre privacidade nesta página independente de apresentação da TIMI.",
};

const sections = [
  ["1. Âmbito desta página", "Esta é uma página independente de apresentação. Não disponibiliza contas, áreas reservadas, formulários de contacto, comentários ou funcionalidades para publicar perfis. Não pedimos que introduzas aqui o teu nome, email, telefone, palavra-passe ou outros dados pessoais."],
  ["2. Registo na plataforma TIMI", "Quando selecionas um botão de registo, és encaminhado para um site externo da plataforma TIMI através de um link de referência. Qualquer informação que decidas fornecer nesse site é recolhida e tratada pelos responsáveis dessa plataforma, de acordo com os respetivos termos e políticas. Esta página não recebe os dados que introduzires no registo externo."],
  ["3. Dados técnicos e alojamento", "Como acontece com qualquer site, o fornecedor de alojamento e a infraestrutura técnica podem processar informação necessária para entregar e proteger a página, como endereço IP, data e hora do pedido, endereço solicitado, navegador e dados técnicos de diagnóstico. Esta informação é tratada ao nível do serviço de alojamento, não através de formulários ou bases de dados próprios desta página. Os detalhes e prazos dependem dos registos e condições do fornecedor de alojamento."],
  ["4. Vídeos, imagens e tipos de letra", "Os vídeos do YouTube só são incorporados depois de selecionares «Reproduzir vídeo». Nesse momento, o teu navegador liga-se ao YouTube e a Google poderá receber dados técnicos e informação sobre a reprodução. Algumas imagens podem ser carregadas a partir da Unsplash e os tipos de letra a partir do Google Fonts; esses fornecedores podem receber pedidos técnicos do teu navegador quando os recursos são carregados."],
  ["5. Analítica, publicidade e armazenamento", "Esta página não tem formulários próprios, sistema de contas, base de dados de visitantes, ferramentas próprias de analítica ou publicidade configuradas intencionalmente. Não guardamos localmente os dados de registo da TIMI nem recebemos os dados submetidos na plataforma externa."],
  ["6. Ligações externas", "Ao saíres desta página através de um link, passas a estar sujeito às políticas, termos e práticas do site de destino. Recomendamos que consultes a política de privacidade da TIMI antes de forneceres informação pessoal na respetiva plataforma."],
  ["7. Responsável e contacto", "Esta apresentação é mantida de forma independente. Os dados de identificação e contacto do responsável por esta página devem ser disponibilizados neste documento antes de qualquer utilização comercial que os torne legalmente obrigatórios."],
  ["8. Atualizações", "Esta informação será atualizada se forem adicionados formulários, funcionalidades, ferramentas de medição, publicidade ou outros serviços que alterem o tratamento de dados."],
];

export default function PrivacyPage() {
  return <main className="demo-page legal-page">
    <header className="demo-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Voltar</Link></header>
    <article className="legal-card">
      <div className="eyebrow">TRANSPARÊNCIA</div>
      <h1>Política de privacidade</h1>
      <p className="legal-lead">Esta página serve apenas para apresentar informação sobre a TIMI e encaminhar visitantes para a plataforma externa. Não existe registo de utilizadores nem recolha de contactos através desta página.</p>
      {sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <p className="legal-warning">Nota: o fornecedor de alojamento e os serviços externos podem tratar dados técnicos quando visitas a página ou reproduzes conteúdos. Esta política não substitui a política de privacidade da plataforma TIMI.</p>
      <div className="legal-related-links"><Link href="/cookies" className="text-link">Política de cookies <span>↗</span></Link><Link href="/termos" className="text-link">Condições de utilização <span>↗</span></Link></div>
    </article>
  </main>;
}
