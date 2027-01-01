"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function PreviewClient() {
  const [name, setName] = useState("O teu nome");
  const [headline, setHeadline] = useState("A minha página pessoal");
  const [bio, setBio] = useState("Aqui podes conhecer-me um pouco melhor e saber como entrar em contacto comigo.");
  const [whatsapp, setWhatsapp] = useState("");
  const phone = whatsapp.replace(/\D/g, "");

  return (
    <main className="single-preview">
      <header>
        <Link href="/" className="single-brand">TIMI <b>Pages</b></Link>
        <Link href="/entrar?mode=register" className="single-preview-link">Criar a minha página <ArrowRight size={15} /></Link>
      </header>
      <section className="single-preview-intro">
        <span>UM ÚNICO MODELO</span>
        <h1>Simples de criar.<br /><em>Fácil de partilhar.</em></h1>
        <p>Experimenta alterar os teus dados. A página adapta-se automaticamente.</p>
      </section>
      <section className="single-preview-grid">
        <form className="single-preview-form">
          <label>Nome<input value={name} onChange={(event) => setName(event.target.value)} maxLength={80} /></label>
          <label>Frase principal<input value={headline} onChange={(event) => setHeadline(event.target.value)} maxLength={90} /></label>
          <label>Apresentação<textarea value={bio} onChange={(event) => setBio(event.target.value)} rows={5} maxLength={500} /></label>
          <label>WhatsApp (opcional)<input value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} maxLength={30} placeholder="+351 9xx xxx xxx" /></label>
          <Link href="/entrar?mode=register" className="single-preview-create">Criar a minha página <ArrowRight size={17} /></Link>
        </form>
        <div className="single-preview-card">
          <div className="single-preview-avatar">{(name.trim()[0] || "T").toUpperCase()}</div>
          <span>PÁGINA PESSOAL</span>
          <h2>{name || "O teu nome"}</h2>
          <h3>{headline || "A minha página pessoal"}</h3>
          <p>{bio || "A tua apresentação aparece aqui."}</p>
          <div className="single-preview-divider" />
          {phone.length >= 6 ? (
            <>
              <small>CONTACTO</small>
              <a className="single-preview-fake-button" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">
                <MessageCircle size={15} /> Falar comigo <ArrowRight size={15} />
              </a>
            </>
          ) : (
            <p className="single-preview-contact-hint">O botão de contacto aparece quando adicionares o WhatsApp.</p>
          )}
        </div>
      </section>
      <footer>Um modelo para todos. A tua informação torna a página tua.</footer>
    </main>
  );
}
