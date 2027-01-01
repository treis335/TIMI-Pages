"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bike, MessageCircle, Users } from "lucide-react";

export default function PreviewClient() {
  const TIMI_REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const phone = whatsapp.replace(/\D/g, "");
  const displayName = name.trim() || "O teu nome";
  const initials = displayName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <main className="timi-builder">
      <header className="timi-builder-header">
        <Link href="/" className="timi-builder-brand"><ArrowLeft size={16}/> TIMI <b>Pages</b></Link>
        <span>CONSTRUTOR DE PÁGINA TIMI</span>
      </header>

      <section className="timi-builder-intro">
        <span>O TEU PRIMEIRO PASSO</span>
        <h1>Vamos construir<br/><em>a tua página TIMI.</em></h1>
        <p>Preenche os teus dados e vê imediatamente como ficará a tua página de apresentação e venda.</p>
      </section>

      <section className="timi-builder-layout">
        <form className="timi-builder-form" onSubmit={(event) => event.preventDefault()}>
          <div><small>PERSONALIZAÇÃO</small><h2>Quem vai apresentar a TIMI?</h2><p>É só isto que precisamos para começar.</p></div>
          <label>O teu nome<input value={name} onChange={(event) => setName(event.target.value)} maxLength={80} placeholder="Como te chamas?"/></label>
          <label>Localidade <span>(opcional)</span><input value={city} onChange={(event) => setCity(event.target.value)} maxLength={80} placeholder="Ex.: Lisboa"/></label>
          <label>WhatsApp<input value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} maxLength={30} placeholder="+351 9xx xxx xxx"/></label>
          <p className="timi-builder-hint">O WhatsApp será usado no botão de contacto da tua página.</p>
          <button type="button" className="timi-builder-next" onClick={() => document.getElementById("timi-sales-preview")?.scrollIntoView({behavior:"smooth",block:"start"})}>Ver a minha página <ArrowRight size={17}/></button>
        </form>

        <div className="timi-builder-preview-wrap" id="timi-sales-preview">
          <div className="timi-builder-preview-label"><span>PRÉ-VISUALIZAÇÃO AO VIVO</span><span>O TEU MODELO</span></div>
          <article className="timi-sales-page">
            <div className="timi-sales-hero">
              <header><span className="timi-sales-logo">TIMI</span><span className="timi-sales-pill">MOBILIDADE · PARCERIA</span></header>
              <div className="timi-sales-hero-copy">
                <small>CONHECE A PROPOSTA TIMI</small>
                <h2>Mobilidade elétrica.<br/><em>Uma nova oportunidade.</em></h2>
                <p>Descobre os equipamentos TIMI, conhece o modelo de parceria e, se fizer sentido para ti, dá o próximo passo diretamente no registo oficial.</p>
                <a className="timi-sales-register" href={TIMI_REGISTER_URL} target="_blank" rel="noreferrer">Quero aderir à TIMI <ArrowRight size={17}/></a>
              </div>
              <div className="timi-sales-feature-grid">
                <div><Bike size={21}/><b>Bicicletas elétricas</b><span>Soluções de mobilidade</span></div>
                <div><Users size={21}/><b>Modelo de parceria</b><span>Informação e acompanhamento</span></div>
              </div>
            </div>
            <div className="timi-sales-content">
              <section><small>CONHECE A TIMI</small><h3>Uma proposta que merece ser conhecida.</h3><p>A TIMI apresenta equipamentos de mobilidade elétrica e um programa de parceria. Fala comigo para conheceres os produtos, os níveis de participação e as condições aplicáveis.</p></section>
              <section className="timi-sales-steps"><div><b>01</b><span>Conhece os equipamentos</span></div><div><b>02</b><span>Percebe o modelo de parceria</span></div><div><b>03</b><span>Analisa as condições oficiais</span></div></section>
              <section className="timi-sales-rep">
                <div className="timi-sales-avatar">{initials}</div>
                <div><small>O TEU REPRESENTANTE</small><h3>{displayName}</h3>{city && <span>{city}</span>}</div>
                {phone.length >= 8 && <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar comigo</a>}
              </section>
              <a className="timi-sales-register timi-sales-register-bottom" href={TIMI_REGISTER_URL} target="_blank" rel="noreferrer">Fazer inscrição oficial na TIMI <ArrowRight size={17}/></a>
              <p className="timi-sales-disclaimer">A informação sobre preços, rendimentos, recompensas e condições depende da documentação oficial e das regras em vigor. Não existem rendimentos garantidos. Confirma sempre todos os detalhes antes de tomares uma decisão.</p>
            </div>
          </article>
        </div>
      </section>
      <footer className="timi-builder-footer">Um único modelo. Os teus dados. A tua página para partilhar.</footer>
    </main>
  );
}
