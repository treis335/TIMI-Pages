import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de cookies | TIMI",
  description: "Informação sobre cookies e conteúdos externos nesta apresentação independente da TIMI.",
};

const sections = [
  ["1. Cookies próprios", "Esta página não utiliza intencionalmente cookies próprios para autenticação, contas, preferências, analítica ou publicidade. Não existe área de utilizador nem sessão de início de sessão."],
  ["2. Vídeos do YouTube", "Os vídeos não são carregados automaticamente. Só depois de selecionares «Reproduzir vídeo» é estabelecida uma ligação ao YouTube através do domínio youtube-nocookie.com. A partir desse momento, a Google/YouTube poderá receber informação técnica, como o endereço IP e dados do navegador, e utilizar tecnologias próprias relacionadas com a reprodução."],
  ["3. Imagens e tipos de letra externos", "Algumas imagens podem ser disponibilizadas pela Unsplash e os tipos de letra pelo Google Fonts. Ao abrir a página, o teu navegador pode ligar-se a esses fornecedores e transmitir dados técnicos, como o endereço IP e informação do navegador. Estes pedidos não são cookies definidos diretamente por esta página."],
  ["4. Alojamento e registos técnicos", "O fornecedor de alojamento pode utilizar mecanismos técnicos necessários para entregar, proteger e diagnosticar o serviço. A existência e duração de eventuais cookies ou registos técnicos do fornecedor dependem da configuração e das políticas desse serviço."],
  ["5. Analítica e publicidade", "Não foram configuradas intencionalmente ferramentas próprias de analítica ou publicidade nesta página."],
  ["6. Como gerir", "Podes bloquear ou apagar cookies nas definições do teu navegador. Para evitar a ligação ao YouTube, basta não selecionar «Reproduzir vídeo». A gestão de tecnologias de terceiros também pode ser feita através das definições e políticas dos respetivos fornecedores."],
  ["7. Alterações", "Esta política será atualizada se forem adicionados cookies próprios, ferramentas de medição, publicidade ou outros serviços externos."],
];

export default function CookiesPage() {
  return <main className="demo-page legal-page">
    <header className="demo-nav">
      <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
      <Link href="/" className="back-link"><ArrowLeft size={16}/> Voltar</Link>
    </header>
    <article className="legal-card">
      <div className="eyebrow">TRANSPARÊNCIA DIGITAL</div>
      <h1>Política de cookies</h1>
      <p className="legal-lead">A página não utiliza cookies próprios de autenticação ou de análise. Alguns conteúdos externos só são carregados quando solicitados pelo visitante.</p>
      {sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <p className="legal-warning">Os serviços externos e o alojamento podem processar dados técnicos. A configuração efetiva deve ser revista sempre que forem alterados os fornecedores ou os conteúdos incorporados.</p>
      <Link href="/privacidade" className="text-link">Consultar a política de privacidade <span>↗</span></Link>
    </article>
  </main>;
}
