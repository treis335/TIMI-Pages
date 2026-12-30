"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Monitor, Smartphone } from "lucide-react";

export default function PreviewClient() {
  const [name, setName] = useState("Alex Morgan");
  const [headline, setHeadline] = useState("APRESENTAÇÃO PESSOAL");
  const [bio, setBio] = useState("Partilho um pouco do meu percurso e daquilo que me entusiasma. Este é o meu espaço para criar novas conversas.");
  const [cta, setCta] = useState("Fala comigo");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  return <main className="timi-customizer">
    <header className="timi-customizer-header"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><div className="timi-customizer-header-right"><span>MODELO 02 · REPRESENTANTE TIMI</span><Link href="/demo"><ArrowLeft size={15}/> Os dois modelos</Link></div></header>
    <section className="timi-customizer-intro"><div className="timi-customizer-step">MODELO ÚNICO <span/> LANDING PAGE PESSOAL</div><h1>A tua página.<br/><em>A tua apresentação.</em></h1><p>Personaliza os textos e vê uma pré-visualização. Esta demonstração é local; para guardar e publicar a tua página, cria uma conta.</p></section>
    <section className="timi-customizer-workspace">
      <div className="timi-customizer-controls"><section className="timi-customizer-panel"><div className="timi-panel-heading"><span>01</span><div><h2>A tua apresentação</h2><p>Experimenta com os teus próprios textos.</p></div></div><div className="timi-customizer-fields">
        <label>Nome apresentado<input value={name} maxLength={70} onChange={(e) => setName(e.target.value)}/></label>
        <label>Frase de destaque<input value={headline} maxLength={80} onChange={(e) => setHeadline(e.target.value)}/></label>
        <label>Apresentação<textarea value={bio} rows={4} maxLength={450} onChange={(e) => setBio(e.target.value)}/></label>
        <label>Texto do botão<input value={cta} maxLength={35} onChange={(e) => setCta(e.target.value)}/></label>
      </div><p className="timi-customizer-note">Nada é guardado nesta demonstração. Cria uma conta para personalizar a tua página real.</p></section></div>
      <aside className="timi-customizer-preview">
        <div className="timi-preview-heading"><div><span>PRÉ-VISUALIZAÇÃO AO VIVO</span><b>Landing page de representante</b></div><div className="timi-device-switch"><button type="button" aria-label="Ver em computador" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}><Monitor size={16}/></button><button type="button" aria-label="Ver em telemóvel" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}><Smartphone size={16}/></button></div></div>
        <div className={"timi-preview-stage " + (device === "mobile" ? "mobile" : "desktop")}><div className="timi-preview-website guest-site-signature guest-site-layout-split">
          <div className="timi-preview-site-nav"><b>t<span>.</span></b><span>Sobre mim</span><span>Contacto</span></div>
          <div className="timi-preview-site-hero"><div className="timi-preview-site-copy"><small>{headline || "A TUA APRESENTAÇÃO"}</small><h3>Olá, sou<br/><em>{name || "O teu nome"}</em></h3><p>{bio || "A tua apresentação aparece aqui."}</p><span>{cta || "Fala comigo"} <ArrowRight size={14}/></span></div><div className="timi-preview-site-photo"><i>{(name.trim()[0] || "A").toUpperCase()}</i><small>FOTOGRAFIA</small></div></div>
          <div className="timi-preview-site-about"><small>UM POUCO SOBRE MIM</small><h4>Uma apresentação clara.</h4><p>Um espaço pessoal para partilhares a tua mensagem e as tuas formas de contacto.</p></div>
          <div className="timi-preview-opportunity"><small>CONTACTO</small><h4>Vamos conversar.</h4><p>Quem visitar a tua página poderá conhecer a tua apresentação e entrar em contacto contigo.</p></div>
          <div className="timi-preview-site-footer">TIMI PAGES <span>EXEMPLO VISUAL · NÃO PUBLICADO</span></div>
        </div></div>
      </aside>
    </section>
    <section className="timi-customizer-next"><div><span>PRÓXIMO PASSO</span><h2>Queres guardar a tua página?</h2><p>Cria uma conta para entrares no painel, editares os conteúdos e publicares o teu link.</p></div><Link href="/entrar?mode=register">Criar conta e continuar <ArrowRight size={17}/></Link></section>
    <footer className="timi-customizer-footer"><Link href="/demo"><ArrowLeft size={14}/> Voltar aos dois modelos</Link><span>Serviço independente · O conteúdo é da responsabilidade de quem publica.</span><Link href="/">Início</Link></footer>
  </main>;
}
