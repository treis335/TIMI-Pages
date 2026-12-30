"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, LogOut, ShieldCheck } from "lucide-react";
import AdminLoginForm from "./admin-login-form";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => setAuthenticated(Boolean(data.authenticated)))
      .catch(() => setError("Não foi possível verificar a sessão."))
      .finally(() => setChecking(false));
  }, []);

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
  }

  return <main style={{ minHeight: "100vh", background: "#080d0c", color: "#f2f6f3", padding: "24px 16px" }}>
    <div style={{ width: "min(760px,100%)", margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 22, borderBottom: "1px solid #ffffff20" }}>
        <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
        <Link href="/" style={{ color: "#c4d1c7", fontSize: 12, display: "flex", alignItems: "center", gap: 7 }}><ArrowLeft size={15}/> Voltar ao site</Link>
      </header>
      {checking ? <p>A verificar a sessão…</p> : !authenticated ? <section style={{ width: "min(420px,100%)", margin: "12vh auto", padding: 30, borderRadius: 18, background: "#f5f8f4", color: "#17221b" }}>
        <ShieldCheck size={28}/><h1 style={{ font: "800 28px Manrope", margin: "18px 0 8px" }}>Administração</h1>
        <p style={{ fontSize: 13, lineHeight: 1.7, color: "#718075" }}>Acesso reservado à administração da plataforma.</p>
        <AdminLoginForm onAuthenticated={() => setAuthenticated(true)} onError={setError}/>
        {error && <p role="alert" style={{ color: "#b42318", fontSize: 12 }}>{error}</p>}
      </section> : <section style={{ margin: "12vh auto", padding: 28, border: "1px solid #26352c", borderRadius: 16, background: "#101814" }}>
        <span style={{ color: "#a8f36b", fontSize: 10, letterSpacing: 1.5, fontWeight: 800 }}>PAINEL PRIVADO</span>
        <h1 style={{ font: "800 30px Manrope", margin: "10px 0" }}>Administração TIMI Pages</h1>
        <p style={{ color: "#c4d1c7", lineHeight: 1.8 }}>A TIMI Pages é uma ferramenta independente. As contas e páginas são geridas pelos próprios utilizadores. A plataforma não valida identidades, condição de representante, dados comerciais, elegibilidade ou resultados, nem faz associações manuais de contas.</p>
        <p style={{ color: "#9aa9a1", fontSize: 13, lineHeight: 1.7 }}>A gestão de encomendas, comissões e validações da atividade TIMI não faz parte deste produto.</p>
        <button onClick={logout} className="button" style={{ marginTop: 14, background: "#1b2b21", color: "#f2f6f3" }}><LogOut size={15}/> Terminar sessão</button>
      </section>}
    </div>
  </main>;
}
