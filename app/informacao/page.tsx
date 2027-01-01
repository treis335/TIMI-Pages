import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import "../projeto/projeto.css";

export const metadata = {
  title: "Sobre esta página | TIMI",
  description: "Informação sobre a apresentação independente da TIMI.",
};

export default function InformationPage() {
  return (
    <main className="timi-project">
      <header className="project-nav">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <Link href="/" className="project-back"><ArrowLeft size={16}/> Página inicial</Link>
      </header>
      <section className="documents-page">
        <span className="project-eyebrow">SOBRE ESTA PÁGINA</span>
        <h1>Uma apresentação independente.</h1>
        <p>Esta página foi criada por um participante comum da TIMI que pretende partilhar informação sobre o projeto e o seu link pessoal de referência. Não é o site oficial da TIMI e o autor não é funcionário, representante oficial ou porta-voz da empresa.</p>
        <h2>Link de referência</h2>
        <p>Os botões de registo encaminham para a plataforma da TIMI através de um link de referência associado ao autor desta página. O autor poderá beneficiar nos termos e regras do programa de referência da plataforma.</p>
        <h2>Informação e condições</h2>
        <p>O conteúdo desta página é uma apresentação geral e não substitui a informação, os termos ou os documentos oficiais da TIMI. As características dos serviços, opções de participação, custos, condições e riscos devem ser confirmados diretamente na plataforma e na documentação aplicável.</p>
        <h2>Sem garantias</h2>
        <p>Não são prometidos rendimentos, resultados ou retornos garantidos. Qualquer decisão de adesão deve ser tomada apenas depois de leres e compreenderes as condições oficiais.</p>
        <Link href="/" className="project-return-link">Voltar à página inicial</Link>
      </section>
    </main>
  );
}
