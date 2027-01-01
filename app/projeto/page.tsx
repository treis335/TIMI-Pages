import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import "./projeto.css";

const OFFICIAL_URL = "https://www.timiglobal.org/";

export default function ProjetoPage() {
  return (
    <main className="timi-project">
      <header className="project-nav">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <Link href="/" className="project-back"><ArrowLeft size={16}/> Página inicial</Link>
        <a className="project-join" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Site oficial <ArrowUpRight size={16}/></a>
      </header>
      <section className="documents-page">
        <span className="project-eyebrow">FONTES E DOCUMENTAÇÃO</span>
        <div className="documents-icon"><FileText size={30}/></div>
        <h1>Consulta a informação original.</h1>
        <p>Não foram disponibilizados ao autor desta página contratos ou documentação completa que permitam explicar ou validar as condições de qualquer participação. Consulta diretamente a empresa e solicita-lhe os documentos aplicáveis.</p>
        <div className="documents-placeholder">DOCUMENTAÇÃO A CONFIRMAR DIRETAMENTE COM A EMPRESA</div>
        <a className="project-join project-join-large" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Consultar TIMI <ArrowUpRight size={18}/></a>
        <Link href="/informacao" className="project-return-link">Informação legal desta página</Link>
      </section>
      <footer className="project-footer">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <p>Página independente e não oficial. Não representa a empresa nem promove a aquisição de produtos ou investimentos.</p>
      </footer>
    </main>
  );
}
