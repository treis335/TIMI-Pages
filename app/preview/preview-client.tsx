"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Monitor, Smartphone } from "lucide-react";

const themes = [
  { id: "signature", name: "Signature", description: "Escuro e moderno", tone: "Escuro" },
  { id: "editorial", name: "Editorial", description: "Elegante e intemporal", tone: "Editorial" },
  { id: "minimal", name: "Minimal", description: "Claro e essencial", tone: "Claro" },
  { id: "studio", name: "Studio", description: "Arrojado e gráfico", tone: "Expressivo" },
  { id: "horizon", name: "Horizon", description: "Luminoso e contemporâneo", tone: "Luminoso" },
  { id: "atelier", name: "Atelier", description: "Orgânico e acolhedor", tone: "Natural" },
] as const;

const layouts = [
  { id: "split", name: "Equilibrada", description: "Texto e fotografia lado a lado" },
  { id: "portrait-left", name: "Fotografia primeiro", description: "A imagem ganha destaque" },
  { id: "centered", name: "Centrada", description: "Apresentação alinhada ao centro" },
] as const;

export default function PreviewClient() {
  const [theme, setTheme] = useState<(typeof themes)[number]["id"]>("atelier");
  const [layout, setLayout] = useState<(typeof layouts)[number]["id"]>("split");
  const [name, setName] = useState("Alex Morgan");
  const [headline, setHeadline] = useState("APRESENTAÇÃO PESSOAL");
  const [bio, setBio] = useState("Partilho um pouco do meu percurso, das minhas ideias e daquilo que me entusiasma. Este é o meu espaço para criar novas conversas.");
  const [cta, setCta] = useState("Fala comigo");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const selectedTheme = themes.find((item) => item.id === theme)!;
  const selectedLayout = layouts.find((item) => item.id === layout)!;
  const checkoutUrl = `/checkout?theme=${theme}&layout=${layout}`;

  return (
    <main className="timi-customizer">
      <header className="timi-customizer-header">
        <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
        <div className="timi-customizer-header-right"><span>DEMONSTRAÇÃO INTERATIVA</span><Link href="/demo"><ArrowLeft size={15}/> Modelos</Link></div>
      </header>

      <section className="timi-customizer-intro">
        <div className="timi-customizer-step">PASSO 2 DE 3 <span/> PERSONALIZAÇÃO</div>
        <h1>Começa a dar forma<br/><em>à tua página.</em></h1>
        <p>Escolhe um estilo, ajusta a apresentação e vê o resultado antes de enviares o teu pedido. Podes alterar tudo mais tarde.</p>
        <div className="timi-funnel-progress"><span className="done">01 <small>Explorar</small></span><i/><span className="current">02 <small>Personalizar</small></span><i/><span>03 <small>Pedir contacto</small></span></div>
      </section>

      <section className="timi-customizer-workspace">
        <div className="timi-customizer-controls">
          <section className="timi-customizer-panel">
            <div className="timi-panel-heading"><span>01</span><div><h2>Identidade visual</h2><p>Escolhe o ambiente da tua página.</p></div></div>
            <div className="timi-customizer-themes">
              {themes.map((item) => <button key={item.id} type="button" aria-pressed={theme === item.id} className={theme === item.id ? "active" : ""} onClick={() => setTheme(item.id)}>
                <span className={"timi-theme-preview timi-theme-" + item.id}><i/><i/><i/></span><span className="timi-theme-copy"><b>{item.name}</b><small>{item.description}</small></span>{theme === item.id && <Check size={17}/>}
              </button>)}
            </div>
          </section>

          <section className="timi-customizer-panel">
            <div className="timi-panel-heading"><span>02</span><div><h2>Composição</h2><p>Define a disposição dos elementos.</p></div></div>
            <div className="timi-customizer-layouts">
              {layouts.map((item) => <button key={item.id} type="button" aria-pressed={layout === item.id} className={layout === item.id ? "active" : ""} onClick={() => setLayout(item.id)}>
                <span className={"timi-layout-thumb timi-layout-" + item.id}><i/><b/><em/></span><span><b>{item.name}</b><small>{item.description}</small></span>{layout === item.id && <Check size={16}/>}
              </button>)}
            </div>
          </section>

          <section className="timi-customizer-panel">
            <div className="timi-panel-heading"><span>03</span><div><h2>A tua apresentação</h2><p>Experimenta com os teus próprios textos.</p></div></div>
            <div className="timi-customizer-fields">
              <label>Nome apresentado<input value={name} maxLength={70} onChange={(e) => setName(e.target.value)}/></label>
              <label>Frase de destaque<input value={headline} maxLength={80} onChange={(e) => setHeadline(e.target.value)}/></label>
              <label>Apresentação<textarea value={bio} rows={4} maxLength={450} onChange={(e) => setBio(e.target.value)}/></label>
              <label>Texto do botão<input value={cta} maxLength={35} onChange={(e) => setCta(e.target.value)}/></label>
            </div>
            <p className="timi-customizer-note">Esta demonstração é local. Nada é publicado ou guardado nesta etapa.</p>
          </section>
        </div>

        <aside className="timi-customizer-preview">
          <div className="timi-preview-heading"><div><span>PRÉ-VISUALIZAÇÃO AO VIVO</span><b>O teu futuro website</b></div><div className="timi-device-switch"><button type="button" aria-label="Ver em computador" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}><Monitor size={16}/></button><button type="button" aria-label="Ver em telemóvel" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}><Smartphone size={16}/></button></div></div>
          <div className={"timi-preview-stage " + (device === "mobile" ? "mobile" : "desktop")}>
            <div className={"timi-preview-website guest-site-" + theme + " guest-site-layout-" + layout}>
              <div className="timi-preview-site-nav"><b>t<span>.</span></b><span>Sobre mim</span><span>Contacto</span></div>
              <div className="timi-preview-site-hero">
                <div className="timi-preview-site-copy"><small>{headline || "A TUA APRESENTAÇÃO"}</small><h3>Olá, sou<br/><em>{name || "O teu nome"}</em></h3><p>{bio || "A tua apresentação aparece aqui."}</p><span>{cta || "Fala comigo"} <ArrowRight size={14}/></span></div>
                <div className="timi-preview-site-photo"><i>{(name.trim()[0] || "A").toUpperCase()}</i><small>FOTOGRAFIA</small></div>
              </div>
              <div className="timi-preview-site-about"><small>UM POUCO SOBRE MIM</small><h4>Um espaço para te dar a conhecer.</h4><p>Uma apresentação pessoal, com a tua identidade e as tuas formas de contacto.</p></div>\n              <div className="timi-preview-opportunity"><small>A OPORTUNIDADE TIMI</small><h4>Mobilidade elétrica e novas possibilidades.</h4><p>Conhece os equipamentos, percebe o modelo de participação e coloca as tuas dúvidas antes de decidir.</p><div><span><b>01</b> Equipamentos</span><span><b>02</b> Como funciona</span><span><b>03</b> Perguntas frequentes</span></div></div>
              <div className="timi-preview-site-footer">TIMI PAGES <span>EXEMPLO VISUAL · NÃO PUBLICADO</span></div>
            </div>
          </div>
          <div className="timi-preview-selection"><span><Check size={15}/> Selecionado</span><b>{selectedTheme.name}</b><i>·</i><b>{selectedLayout.name}</b></div>
          <div className="timi-preview-assurance">O exemplo é ilustrativo. A tua página será preparada com os dados e conteúdos que enviares.</div>
        </aside>
      </section>

      <section className="timi-customizer-next">
        <div><span>PASSO 3 DE 3</span><h2>Gostas do resultado?</h2><p>Envia um pedido sem compromisso. A equipa confirma contigo as condições antes de qualquer contratação.</p></div>
        <Link href={checkoutUrl}>Continuar para o pedido <ArrowRight size={17}/></Link>
      </section>
      <footer className="timi-customizer-footer"><Link href="/demo"><ArrowLeft size={14}/> Voltar aos modelos</Link><span>Serviço independente · Sem pagamento nesta demonstração.</span><Link href="/">Início</Link></footer>
    </main>
  );
}
