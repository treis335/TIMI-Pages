import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import "../projeto/projeto.css";

export const metadata = {
  title: "Informação legal | Página independente sobre a TIMI",
  description: "Âmbito e limites desta página informativa independente.",
};

export default function InformationPage() {
  return (
    <main className="timi-project">
      <header className="project-nav">
        <Link href="/" className="project-brand">TIMI<span>®</span></Link>
        <Link href="/" className="project-back"><ArrowLeft size={16}/> Página inicial</Link>
      </header>
      <section className="documents-page">
        <span className="project-eyebrow">INFORMAÇÃO LEGAL</span>
        <h1>Sobre esta página.</h1>
        <p>Esta é uma página informativa independente, criada por uma pessoa que conheceu a TIMI através de um link de referência. Não é o site oficial da TIMI e o seu autor não se apresenta como representante, agente vinculado, funcionário, consultor financeiro ou porta-voz da empresa.</p>
        <h2>Âmbito da informação</h2>
        <p>O conteúdo limita-se a encaminhar os visitantes para informação pública disponibilizada pela própria empresa. Não constitui aconselhamento financeiro, jurídico ou fiscal, nem uma recomendação para investir, aderir ou transferir dinheiro.</p>
        <h2>Sem garantias ou intermediação</h2>
        <p>Não são prometidos rendimentos, resultados, reembolsos ou valorização. O autor desta página não define nem controla os serviços, contratos, operações, pagamentos, decisões ou obrigações da TIMI. Qualquer informação sobre condições, riscos, custos ou direitos deve ser confirmada diretamente com a entidade responsável e nos documentos contratuais aplicáveis.</p>
        <h2>Inscrições e pagamentos</h2>
        <p>Esta página não disponibiliza formulários de inscrição, não processa pagamentos e não recebe fundos. Não introduzas dados pessoais ou bancários nesta página.</p>
        <h2>Identificação e revisão</h2>
        <p>Esta informação não substitui termos e condições completos nem uma política de privacidade. A identificação legal e os contactos do responsável pela publicação, bem como a análise jurídica da atividade concreta, têm de ser concluídos antes de qualquer promoção comercial ou recolha de dados.</p>
        <Link href="/" className="project-return-link">Voltar à página inicial</Link>
      </section>
    </main>
  );
}
