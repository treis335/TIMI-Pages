"use client";

import { type FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle, Send } from "lucide-react";

export default function LeadCaptureForm({ slug, representative }: { slug: string; representative: string }) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          name: data.get("name"),
          email: data.get("email"),
          whatsapp: data.get("whatsapp"),
          message: data.get("message"),
          consent: data.get("consent") === "on",
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível enviar.");
      setSent(true);
      event.currentTarget.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível enviar. Tenta novamente.");
    } finally {
      setLoading(false);
    }
  }

  return <section className="lead-capture" id="contacto">
    <div className="lead-capture-heading">
      <span className="lead-capture-kicker">QUERES SABER MAIS?</span>
      <h2>Vamos conversar.</h2>
      <p>Deixa os teus dados e {representative} entrará em contacto contigo para esclarecer as tuas questões.</p>
    </div>
    {sent ? <div className="lead-capture-success"><CheckCircle2 size={22}/><div><b>Pedido enviado!</b><span>Obrigado pelo teu interesse. {representative} recebeu o teu pedido.</span></div></div> :
      <form className="lead-capture-form" onSubmit={submit}>
        <label htmlFor="lead-name">O teu nome</label>
        <input id="lead-name" name="name" autoComplete="name" maxLength={80} required placeholder="Nome completo"/>
        <label htmlFor="lead-email">Email</label>
        <input id="lead-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="nome@email.com"/>
        <label htmlFor="lead-whatsapp">WhatsApp <span>(opcional)</span></label>
        <input id="lead-whatsapp" name="whatsapp" type="tel" autoComplete="tel" maxLength={30} placeholder="+351 900 000 000"/>
        <label htmlFor="lead-message">O que gostarias de saber? <span>(opcional)</span></label>
        <textarea id="lead-message" name="message" rows={3} maxLength={1000} placeholder="Escreve aqui a tua questão…"/>
        <label className="lead-consent"><input type="checkbox" name="consent" required/><span>Autorizo que os meus dados sejam utilizados por este representante para responder ao meu pedido de informação. Li a <a href="/privacidade" target="_blank" rel="noreferrer">Política de Privacidade</a>.</span></label>
        {error && <p className="lead-form-error" role="alert">{error}</p>}
        <button className="button button-primary" type="submit" disabled={loading}>{loading ? <LoaderCircle className="spin" size={17}/> : <Send size={16}/>} Enviar pedido <ArrowRight size={16}/></button>
      </form>
    }
    <p className="lead-capture-footnote">Sem compromisso. Os teus dados não são publicados nesta página.</p>
  </section>;
}
