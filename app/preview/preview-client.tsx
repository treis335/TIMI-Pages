"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bell, Check, ChevronRight, Eye, Globe2, LayoutTemplate, MessageCircle, Monitor, Palette, Settings2, Share2, Smartphone, Users } from "lucide-react";

const themes = [
  { id: "signature", name: "Signature", description: "Escuro e moderno" },
  { id: "editorial", name: "Editorial", description: "Elegante e intemporal" },
  { id: "minimal", name: "Minimal", description: "Claro e essencial" },
  { id: "studio", name: "Studio", description: "Arrojado e gráfico" },
  { id: "horizon", name: "Horizon", description: "Luminoso e contemporâneo" },
  { id: "atelier", name: "Atelier", description: "Orgânico e acolhedor" },
] as const;

const layouts = [
  { id: "split", name: "Equilibrada" },
  { id: "portrait-left", name: "Fotografia primeiro" },
  { id: "centered", name: "Centrada" },
] as const;

export default function PreviewClient() {
  const [theme, setTheme] = useState<(typeof themes)[number]["id"]>("studio");
  const [layout, setLayout] = useState<(typeof layouts)[number]["id"]>("split");
  const [name, setName] = useState("Alex Morgan");
  const [headline, setHeadline] = useState("PROMOTOR INDEPENDENTE");
  const [bio, setBio] = useState("Gosto de conhecer pessoas e partilhar soluções e projetos que possam ser interessantes para o dia a dia.");
  const [cta, setCta] = useState("Fala comigo");
  const [aboutTitle, setAboutTitle] = useState("Vamos falar sobre o que pode fazer sentido para ti.");
  const [aboutText, setAboutText] = useState("Esta é a minha página pessoal. Aqui podes conhecer-me e falar comigo diretamente.");
  const [contactText, setContactText] = useState("Envia-me uma mensagem. Terei todo o gosto em conversar contigo e esclarecer as tuas questões.");
  const [saved, setSaved] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  return <main className="guest-preview">
    <header className="guest-preview-top">
      <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
      <div className="guest-preview-top-right"><span><Eye size={14}/> MODO DE DEMONSTRAÇÃO</span><Link href="/entrar">Já tenho conta <ArrowRight size={15}/></Link></div>
    </header>
    <div className="guest-preview-banner"><span/> ESTÁS A EXPLORAR O PAINEL POR DENTRO <small>Sem registo · Dados fictícios · Alterações apenas nesta demonstração</small></div>
    <div className="guest-preview-layout">
      <aside className="guest-preview-sidebar">
        <div className="guest-preview-user"><div className="guest-preview-avatar">A</div><div><b>Alex Morgan</b><small>Conta de demonstração</small></div></div>
        <div className="guest-preview-nav">
          <span className="active"><LayoutTemplate size={16}/> Visão geral</span>
          <span><Globe2 size={16}/> A minha página</span>
          <span><Users size={16}/> Interessados <i>3</i></span>
          <span><Share2 size={16}/> Recomendações</span>
          <span><Settings2 size={16}/> Definições</span>
        </div>
        <div className="guest-preview-side-note"><span className="guest-preview-status-dot"/> A tua página está ativa<small>Exemplo · válida por 12 meses</small></div>
        <Link className="guest-preview-side-cta" href="/checkout">Quero a minha página <ArrowRight size={15}/></Link>
      </aside>

      <section className="guest-preview-main">
        <div className="guest-preview-heading"><div><span className="guest-preview-kicker">O TEU ESPAÇO</span><h1>Olá, Alex.</h1><p>Este é o teu painel. Aqui geres a tua página e acompanhas a atividade.</p></div><button type="button" className="guest-preview-notification" aria-label="Notificações"><Bell size={17}/><i/></button></div>
        <div className="guest-preview-stats">
          <article><span>IDENTIDADE VISUAL</span><b>6 temas</b><small>Escolhe o teu estilo</small></article>
          <article><span>COMPOSIÇÃO</span><b>3 opções</b><small>Organiza a apresentação</small></article>
          <article><span>CONTEÚDO</span><b>À tua medida</b><small>Textos personalizáveis</small></article>
          <article><span>PARTILHA</span><b>Um link</b><small>Pronto para divulgar</small></article>
        </div>

        <div className="guest-preview-section-title"><div><span className="guest-preview-kicker">A TUA PÁGINA</span><h2>Personaliza o teu website</h2><p>Experimenta as opções. Nada será guardado.</p></div><span className="guest-preview-live"><i/> Pré-visualização</span></div>
        <div className="guest-preview-editor-grid">
          <div className="guest-preview-controls">
            <section className="guest-preview-control-card">
              <div className="guest-preview-control-title"><Palette size={17}/><b>Identidade visual</b></div>
              <div className="guest-preview-theme-list">{themes.map((item) => <button key={item.id} type="button" aria-pressed={theme === item.id} className={theme === item.id ? "selected" : ""} onClick={() => { setTheme(item.id); setSaved(false); }}><span className={"guest-theme-swatch guest-swatch-" + item.id}/><span><b>{item.name}</b><small>{item.description}</small></span>{theme === item.id && <Check size={15}/>}</button>)}</div>
            </section>
            <section className="guest-preview-control-card">
              <div className="guest-preview-control-title"><LayoutTemplate size={17}/><b>Composição</b></div>
              <div className="guest-preview-layout-list">{layouts.map((item) => <button key={item.id} type="button" aria-pressed={layout === item.id} onClick={() => { setLayout(item.id); setSaved(false); }}><span className={"guest-layout-mini guest-layout-" + item.id}><i/><b/><em/></span><span>{item.name}</span>{layout === item.id && <Check size={14}/>}</button>)}</div>
            </section>
            <section className="guest-preview-control-card">
              <div className="guest-preview-control-title"><Settings2 size={17}/><b>Conteúdo da página</b></div>
              <label>Nome apresentado<input value={name} maxLength={60} onChange={(event) => { setName(event.target.value); setSaved(false); }}/></label>
              <label>Frase de destaque<input value={headline} maxLength={80} onChange={(event) => { setHeadline(event.target.value); setSaved(false); }}/></label>
              <label>Apresentação<textarea value={bio} rows={3} maxLength={300} onChange={(event) => { setBio(event.target.value); setSaved(false); }}/></label>
              <label>Texto do botão<input value={cta} maxLength={35} onChange={(event) => { setCta(event.target.value); setSaved(false); }}/></label>
              <label>Título da secção sobre ti<input value={aboutTitle} maxLength={100} onChange={(event) => { setAboutTitle(event.target.value); setSaved(false); }}/></label>
              <label>Texto de apresentação<textarea value={aboutText} rows={4} maxLength={1200} onChange={(event) => { setAboutText(event.target.value); setSaved(false); }}/></label>
              <label>Mensagem de contacto<textarea value={contactText} rows={3} maxLength={500} onChange={(event) => { setContactText(event.target.value); setSaved(false); }}/></label>
              <button type="button" className="guest-preview-save" onClick={() => setSaved(true)}>{saved ? <><Check size={15}/> Alterações experimentadas</> : <>Experimentar alterações <ArrowRight size={15}/></>}</button>
              <small className="guest-preview-local-note">A demonstração não guarda dados nem altera qualquer conta.</small>
            </section>
          </div>

          <div className="guest-preview-live-column">
            <div className="guest-preview-live-card">
              <div className="guest-preview-live-head"><span><i/> VISTA DO TEU WEBSITE</span><div className="guest-preview-device-switch" aria-label="Tamanho da pré-visualização"><button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")} aria-label="Ver em computador"><Monitor size={14}/></button><button type="button" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")} aria-label="Ver em telemóvel"><Smartphone size={14}/></button></div></div>
              <div className={"guest-site-mock guest-site-" + theme + " guest-site-layout-" + layout + (device === "mobile" ? " guest-device-mobile" : "")}>
                <div className="guest-site-nav"><b>t<span>.</span></b><span>Sobre mim</span><span>Contacto</span></div>
                <div className="guest-site-hero">
                  <div className="guest-site-copy"><small>{headline || "A TUA APRESENTAÇÃO"}</small><h3>Olá, sou<br/><em>{name || "O teu nome"}</em></h3><p>{bio}</p><button type="button">{cta || "Fala comigo"} <ArrowRight size={14}/></button></div>
                  <div className="guest-site-photo"><span>{(name.trim()[0] || "A").toUpperCase()}</span><small>FOTOGRAFIA</small></div>
                </div>
                <div className="guest-site-about"><small>UM POUCO SOBRE MIM</small><b>{aboutTitle || "Sobre mim"}</b><p>{aboutText}</p></div>
                <div className="guest-site-contact"><MessageCircle size={16}/><span>{contactText || "Vamos conversar?"}</span><b>{cta || "Fala comigo"} <ChevronRight size={14}/></b></div>
              </div>
              <div className="guest-preview-fake-note">PÁGINA DE EXEMPLO · NÃO PUBLICADA</div>
            </div>
            <div className="guest-preview-inbox">
              <div><span className="guest-preview-kicker">CAIXA DE ENTRADA</span><h3>Interessados recentes</h3></div>
              <span className="guest-preview-count">3 novos</span>
              {[[ "Maria Silva", "Gostava de saber mais sobre a proposta.", "Hoje · 10:42" ], [ "João Costa", "Podes enviar-me mais informação?", "Ontem · 18:16" ], [ "Inês Rocha", "Quando podemos falar?", "Ontem · 14:05" ]].map(([person,message,date]) => <article key={person}><span className="guest-preview-contact-avatar">{person[0]}</span><div><b>{person}</b><p>{message}</p><small>{date}</small></div><MessageCircle size={15}/></article>)}
              <small className="guest-preview-local-note">Contactos fictícios, apenas para demonstração.</small>
            </div>
          </div>
        </div>
        <div className="guest-preview-bottom-cta"><div><b>Já viste como funciona por dentro.</b><span>Agora podes criar a tua própria página quando estiveres pronto.</span></div><Link href="/checkout">Quero a minha página <ArrowRight size={16}/></Link></div>
      </section>
    </div>
  </main>;
}
