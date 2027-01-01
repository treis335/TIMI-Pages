import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import "./projeto.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

export default function ProjetoPage() {
  return (
    <main className="timi-project">
      <header className="project-nav">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <Link href="/" className="project-back"><ArrowLeft size={16}/> Página inicial</Link>
        <a className="project-join" href={REGISTER_URL} target="_blank" rel="noreferrer">Inscrever-me <ArrowUpRight size={16}/></a>
      </header>
      <section className="documents-page">
        <span className="project-eyebrow">TIMI · DOCUMENTAÇÃO</span>
        <div className="documents-icon"><FileText size={30}/></div>
        <h1>Informação e documentos.</h1>
        <p>Esta área ficará disponível para consultar os documentos oficiais, apresentações e condições atualizadas da TIMI.</p>
        <div className="documents-placeholder">DOCUMENTOS PDF A ADICIONAR</div>
        <a className="project-join project-join-large" href={REGISTER_URL} target="_blank" rel="noreferrer">Inscrever-me agora <ArrowUpRight size={18}/></a>
        <Link href="/" className="project-return-link">Voltar à página inicial</Link>
      </section>
      <footer className="project-footer">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <p>Apresentação independente. A participação pode envolver risco financeiro. Consulta e compreende os contratos e condições oficiais antes de tomares qualquer decisão.</p>
      </footer>
    </main>
  );
}
