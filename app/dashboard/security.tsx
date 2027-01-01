"use client";
import { FormEvent, useState } from "react";

export default function AccountSecurity({ phone }: { phone: string }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setNotice("");
    if (password.length < 8) { setError("A palavra-passe deve ter pelo menos 8 caracteres."); return; }
    if (password !== confirm) { setError("As palavras-passe não coincidem."); return; }
    setBusy(true);
    try {
      const response = await fetch("/api/account/password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível alterar a palavra-passe.");
      setPassword(""); setConfirm(""); setNotice("Palavra-passe atualizada.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível alterar a palavra-passe.");
    } finally { setBusy(false); }
  }

  return <section style={{ width: "min(1100px, calc(100% - 32px))", margin: "0 auto 60px", padding: 22, border: "1px solid #26352c", borderRadius: 14, background: "#101814", color: "#f2f6f3" }}>
    <div className="account-eyebrow">SEGURANÇA DA CONTA</div><h2 style={{ font: "700 20px Manrope", margin: "8px 0" }}>Dados de acesso</h2>
    <p style={{ fontSize: 12, color: "#9aa9a1", lineHeight: 1.7 }}>Número de acesso: {phone || "—"}. É usado apenas para entrar na plataforma; não é verificado nem certificado pela TIMI Pages.</p>
    <form onSubmit={submit} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 10 }}>
      <input type="password" autoComplete="new-password" minLength={8} required placeholder="Nova palavra-passe" value={password} onChange={(e) => setPassword(e.target.value)} style={field}/>
      <input type="password" autoComplete="new-password" minLength={8} required placeholder="Repetir palavra-passe" value={confirm} onChange={(e) => setConfirm(e.target.value)} style={field}/>
      <button disabled={busy} className="button button-primary">{busy ? "A guardar…" : "Alterar palavra-passe"}</button>
    </form>
    {error && <p role="alert" style={{ color: "#ffb4a9", fontSize: 12, marginTop: 10 }}>{error}</p>}
    {notice && <p role="status" style={{ color: "#a8f36b", fontSize: 12, marginTop: 10 }}>{notice}</p>}
    <p style={{ fontSize: 11, color: "#829087", lineHeight: 1.6, margin: "14px 0 0" }}>Se te esqueceres da palavra-passe, contacta o suporte da TIMI Pages para uma redefinição manual. Não enviamos SMS nem códigos.</p>
  </section>;
}
const field = { width: "100%", minWidth: 0, padding: "13px", borderRadius: 9, border: "1px solid #344238", background: "#080d0c", color: "#f2f6f3", font: "inherit" } as const;
