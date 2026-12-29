"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function enterDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== "Admin123") {
      setError("Código incorreto. Tenta novamente.");
      return;
    }
    sessionStorage.setItem("timi-admin-demo", "1");
    router.push("/admin/demo");
  }

  return <div className="account-form" style={{ display: "grid", gap: 18 }}>
    <form onSubmit={enterDemo} style={{ display: "grid", gap: 10 }}>
      <label htmlFor="demo-password" style={{ fontSize: 13, fontWeight: 700, color: "#eaf2eb" }}>Demonstração administrativa · dados fictícios</label>
      <input id="demo-password" type="password" autoComplete="current-password" value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} placeholder="Código de acesso" required style={{ width: "100%", minHeight: 50, padding: "0 15px", borderRadius: 10, border: "1px solid #344238", background: "#101814", color: "#f2f6f3", font: "inherit" }} />
      {error && <p role="alert" style={{ color: "#ffb4a9", fontSize: 12, margin: 0 }}>{error}</p>}
      <button type="submit" className="button button-primary" style={{ width: "100%", justifyContent: "center", minHeight: 50 }}>Abrir painel de demonstração</button>
      <small style={{ color: "#9aa9a1", lineHeight: 1.6 }}>Este painel é apenas uma pré-visualização. Não mostra pedidos reais, não altera contas e não executa operações.</small>
    </form>
    <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#8c9a90", fontSize: 11 }}><span style={{ height: 1, flex: 1, background: "#ffffff20" }} /> CONTA REAL <span style={{ height: 1, flex: 1, background: "#ffffff20" }} /></div>
    <a href="/api/account/login" className="button" style={{ width: "100%", justifyContent: "center", minHeight: 50, gap: 12, background: "#17231c", color: "#eaf2eb", border: "1px solid #344238" }}>
      <svg aria-hidden="true" viewBox="0 0 48 48" width="20" height="20">
        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"/>
        <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/>
        <path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7v-5.3H5.8a20 20 0 0 0 0 17.6l6.8-5.3Z"/>
        <path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.8 15.2l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z"/>
      </svg>
      Entrar com Google
    </a>
  </div>;
}
