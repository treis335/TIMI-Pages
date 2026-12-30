import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Globe2, LayoutTemplate, Smartphone } from "lucide-react";

const models = [
  { number: "01", title: "Landing page da TIMI Pages", description: "A página institucional do produto: explica o serviço, apresenta as vantagens e encaminha visitantes para criar uma conta.", href: "/", action: "Ver a landing page da aplicação", tag: "MODELO INSTITUCIONAL", icon: Globe2 },
  { number: "02", title: "Landing page para representantes TIMI", description: "Uma página pessoal para apresentar o representante, partilhar a sua mensagem e disponibilizar contactos diretos. O formulário opcional permanece desativado até à validação da privacidade.", href: "/preview", action: "Personalizar este modelo", tag: "MODELO PESSOAL", icon: LayoutTemplate },
];

export default function DemoPage() {
  return <main className="showroom-page">
    <header className="showroom-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><div className="showroom-nav-actions"><span><LayoutTemplate size={14}/> DOIS MODELOS</span><Link href="/" className="showcase-back"><ArrowLeft size={15}/> Início</Link></div></header>
    <section className="showroom-hero" style={{ minHeight: "auto", paddingBottom: 52 }}>
      <div className="showroom-hero-copy"><span className="showcase-kicker">SIMPLES. DIRETO. SEM COMPLICAÇÕES.</span><h1>Dois modelos.<br/><em>Um objetivo claro.</em></h1><p>A TIMI Pages é uma ferramenta independente para criar e alojar landing pages. Escolhe o modelo que corresponde ao que procuras.</p><div className="showroom-proof"><span><Check size={14}/> Adaptados a telemóvel</span><span><Check size={14}/> Conteúdo personalizável</span><span><Check size={14}/> Sem validação factual pela plataforma</span></div></div>
      <div className="showroom-hero-art"><div className="showroom-device showroom-device-front"><div className="showroom-device-top"/><div className="showroom-device-photo"/><b>TIMI Pages</b><span>Uma página, um link.</span><i>Explorar <ArrowRight size={10}/></i></div><div className="showroom-floating-label"><Smartphone size={16}/><span><b>Mobile first</b><small>Feito para todos os ecrãs</small></span></div></div>
    </section>
    <section className="showroom-gallery-section" id="modelos">
      <div className="showroom-section-heading"><div><span className="showcase-kicker">APENAS DOIS MODELOS</span><h2>Escolhe o teu<br/><em>ponto de partida.</em></h2></div><p>Não existem seis temas nem variantes de apresentação. Cada modelo tem uma função específica.</p></div>
      <div className="showroom-grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,360px),1fr))" }}>
        {models.map((model) => {
          return <article className="showroom-card" key={model.number}>
            <div className={"showroom-screen shot-" + (model.number === "01" ? "signature" : "atelier")}>
              <div className="showroom-screen-nav"><b>t.</b><span>{model.number === "01" ? "Produto" : "Sobre mim"}</span><span>{model.number === "01" ? "Ajuda" : "Contacto"}</span><i/></div>
              <div className="showroom-screen-content"><small>{model.tag}</small><strong>{model.number === "01" ? "Cria a tua landing page." : "Olá, sou Alex."}</strong><p>{model.number === "01" ? "Uma ferramenta simples para a tua presença online." : "A minha página pessoal e formas de contacto."}</p><span className="showroom-screen-button">{model.number === "01" ? "Começar" : "Fala comigo"} <ArrowRight size={11}/></span></div>
              <div className="showroom-screen-portrait"><span>{model.number === "01" ? "t." : "A"}</span><small>{model.number === "01" ? "TIMI PAGES" : "REPRESENTANTE"}</small></div><div className="showroom-screen-bottom"><i/><i/><i/></div><span className="showroom-screen-number">{model.number}</span>
            </div>
            <div className="showroom-card-copy"><div><span className="showroom-card-index">{model.tag}</span><h3>{model.title}</h3></div><p>{model.description}</p><Link className="showcase-primary" href={model.href}>{model.action} <ArrowRight size={16}/></Link></div>
          </article>;
        })}
      </div>
    </section>
    <section className="showroom-final"><span className="showcase-kicker">A FERRAMENTA É TUA</span><h2>Cria. Personaliza.<br/><em>Partilha.</em></h2><p>A TIMI Pages disponibiliza a tecnologia. O conteúdo e a informação publicados são da responsabilidade de quem cria a página.</p><Link href="/entrar?mode=register" className="showcase-primary">Criar conta <ArrowRight size={17}/></Link></section>
    <footer className="showcase-footer"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><span>Serviço independente de criação de landing pages.</span><Link href="/">Voltar ao início</Link></footer>
  </main>;
}
