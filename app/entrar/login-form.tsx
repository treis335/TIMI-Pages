"use client";

import { type FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/account/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível enviar o link.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) return <div className="account-sent">
    <CheckCircle2 size={30}/>
    <b>Verifica o teu email.</b>
    <span>Enviámos um link de acesso para <strong>{email}</strong>. Abre-o no mesmo dispositivo para entrares na tua área.</span>
    <button type="button" onClick={() => setSent(false)}>Usar outro email</button>
  </div>;

  return <form className="account-form" onSubmit={submit}>
    <label htmlFor="account-email">Email associado à tua página</label>
    <input id="account-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="o-teu@email.com"/>
    {error && <div className="account-alert">{error}</div>}
    <button className="button button-primary" type="submit" disabled={loading}>
      {loading ? <LoaderCircle className="spin" size={17}/> : null}
      Enviar link de acesso <ArrowRight size={17}/>
    </button>
  </form>;
}
