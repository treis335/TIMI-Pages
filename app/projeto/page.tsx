import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./projeto.css";

const OFFICIAL_URL = "https://www.timiglobal.org/";
const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

export default function ProjetoPage() {
  return (
    <main className="timi-project">
      <header className="project-nav">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <Link href="/" className="project-back"><ArrowLeft size={16}/> Página inicial</Link>
        <a className="project-join" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Site oficial <ArrowUpRight size={16}/></a>
      </header>
      <section className="documents-page">
        <span className="project-eyebrow">SOBRE O PROJETO</span>
        <h1>Conhece a TIMI diretamente.</h1>
        <p>Esta página apresenta, de forma independente, informação pública sobre a TIMI. Para conheceres os serviços, os locais de operação, as opções disponíveis e as condições aplicáveis, consulta os canais e documentos publicados pela própria empresa.</p>
        <a className="project-join project-join-large" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Consultar site oficial <ArrowUpRight size={18}/></a>
        <a className="project-return-link" href={REGISTER_URL} target="_blank" rel="noopener noreferrer">Criar conta através do meu link de referência</a>
        <p className="project-note">O registo é efetuado na plataforma TIMI. Consulta os termos e as condições antes de aderires.</p>
        <Link href="/informacao" className="project-return-link">Informação sobre esta página</Link>
      </section>
      <footer className="project-footer">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <p>Página pessoal e independente. Não é o site oficial nem representa a empresa.</p>
      </footer>
    </main>
  );
}
