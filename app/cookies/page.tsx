import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de cookies | TIMI",
  description: "Informação sobre cookies, conteúdos incorporados e tecnologias semelhantes nesta apresentação independente da TIMI.",
};

const sections = [
  ["1. O que são cookies", "Cookies são pequenos ficheiros guardados no teu dispositivo. Tecnologias semelhantes podem armazenar ou consultar informação no navegador para manter sessões, proteger serviços ou recordar preferências."],
  ["2. Cookies estritamente necessários", "As áreas de conta da plataforma podem utilizar tecnologias técnicas de sessão e autenticação, através dos serviços Supabase, para permitir o início de sessão, manter a sessão ativa e proteger o acesso. Estas tecnologias são necessárias ao funcionamento das funcionalidades solicitadas."],
  ["3. Vídeos do YouTube", "Os vídeos não são carregados automaticamente. Só depois de selecionares «Reproduzir vídeo» é estabelecida uma ligação ao YouTube através do domínio youtube-nocookie.com. A partir desse momento, a Google/YouTube poderá receber informação técnica, como o endereço IP, dados do navegador e a interação com o vídeo, e utilizar tecnologias próprias. A utilização desses conteúdos fica também sujeita às políticas do YouTube/Google."],
  ["4. Imagens e tipos de letra externos", "Algumas imagens são disponibilizadas pela Unsplash e os tipos de letra podem ser carregados a partir do Google Fonts. Ao abrir a página, o teu navegador pode ligar-se a esses fornecedores e transmitir dados técnicos, como o endereço IP e informação do navegador. Estes pedidos não são cookies definidos diretamente por esta página, mas estão sujeitos às políticas dos respetivos fornecedores."],
  ["5. Analítica e publicidade", "Esta apresentação não foi configurada intencionalmente para instalar cookies próprios de publicidade ou de analítica. Se forem adicionadas ferramentas deste tipo, esta política será atualizada e será pedido consentimento antes da sua ativação, quando exigido por lei."],
  ["6. Como gerir", "Podes bloquear ou apagar cookies nas definições do teu navegador. A desativação de tecnologias estritamente necessárias pode impedir o acesso à conta ou a algumas funcionalidades. Para evitar o carregamento dos vídeos, basta não selecionar «Reproduzir vídeo»."],
  ["7. Alterações e contacto", "Os fornecedores, tecnologias e cookies podem mudar ao longo do tempo. Esta política deve ser revista sempre que a página ou os serviços integrados forem alterados. Os contactos do responsável pelo tratamento serão publicados na Política de Privacidade antes da abertura comercial."],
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
      <p className="legal-lead">Explicamos de forma simples que tecnologias podem ser utilizadas nesta página e como podes geri-las. A lista técnica final deve ser confirmada através de uma auditoria aos cookies e pedidos de rede no ambiente publicado.</p>
      {sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <p className="legal-warning">Nota: esta política é uma base de trabalho. Antes da publicação definitiva, é necessário confirmar os cookies efetivamente instalados por cada fornecedor e completar os dados do responsável pelo tratamento.</p>
      <Link href="/privacidade" className="text-link">Consultar a política de privacidade <span>↗</span></Link>
    </article>
  </main>;
}
