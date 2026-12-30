"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, LoaderCircle, LogOut, Search, ShieldCheck, Pause, Play, RefreshCw } from "lucide-react";
import AdminLoginForm from "./admin-login-form";

type PageRecord = {
  id: string;
  slug: string;
  name: string;
  active: boolean;
  expires_at: string;
  created_at: string;
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [pages, setPages] = useState<PageRecord[]>([]);
  const [loadingPages, setLoadingPages] = useState(false);
  const [savingId, setSavingId] = useState("");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadPages() {
    setLoadingPages(true);
    setError("");
    try {
      const response = await fetch("/api/admin/pages", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível carregar as páginas.");
      setPages(Array.isArray(result.pages) ? result.pages : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível carregar as páginas.");
    } finally {
      setLoadingPages(false);
    }
  }

  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => setAuthenticated(Boolean(data.authenticated)))
      .catch(() => setError("Não foi possível verificar a sessão."))
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    if (authenticated) void loadPages();
  }, [authenticated]);

  const filteredPages = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return pages;
    return pages.filter((page) => page.name.toLowerCase().includes(term) || page.slug.toLowerCase().includes(term));
  }, [pages, query]);

  const activeCount = pages.filter((page) => page.active && new Date(page.expires_at).getTime() > Date.now()).length;

  async function togglePage(page: PageRecord) {
    const nextActive = !page.active;
    if (nextActive && new Date(page.expires_at).getTime() <= Date.now()) {
      setError("Esta página expirou e não pode ser reativada automaticamente.");
      return;
    }
    setSavingId(page.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/pages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: page.id, active: nextActive }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível atualizar a página.");
      setPages((current) => current.map((item) => item.id === page.id ? result.page : item));
      setNotice(nextActive ? "Página reativada." : "Página pausada.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível atualizar a página.");
    } finally {
      setSavingId("");
    }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setPages([]);
  }

  return <main style={{ minHeight: "100vh", background: "#080d0c", color: "#f2f6f3", padding: "24px 16px" }}>
    <div style={{ width: "min(960px,100%)", margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, paddingBottom: 22, borderBottom: "1px solid #ffffff20" }}>
        <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
        <Link href="/" style={{ color: "#c4d1c7", fontSize: 12, display: "flex", alignItems: "center", gap: 7 }}><ArrowLeft size={15}/> Voltar ao site</Link>
      </header>
      {checking ? <p style={{ marginTop: 40 }}>A verificar a sessão…</p> : !authenticated ? <section style={{ width: "min(420px,100%)", margin: "12vh auto", padding: 30, borderRadius: 18, background: "#f5f8f4", color: "#17221b" }}>
        <ShieldCheck size={28}/><h1 style={{ font: "800 28px Manrope", margin: "18px 0 8px" }}>Administração</h1>
        <p style={{ fontSize: 13, lineHeight: 1.7, color: "#718075" }}>Acesso reservado à administração da plataforma.</p>
        <AdminLoginForm onAuthenticated={() => setAuthenticated(true)} onError={setError}/>
        {error && <p role="alert" style={{ color: "#b42318", fontSize: 12 }}>{error}</p>}
      </section> : <>
        <section style={{ margin: "34px 0 22px", display: "flex", justifyContent: "space-between", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
          <div><span style={{ color: "#a8f36b", fontSize: 10, letterSpacing: 1.5, fontWeight: 800 }}>PAINEL PRIVADO</span><h1 style={{ font: "800 30px Manrope", margin: "8px 0" }}>Gestão de páginas</h1><p style={{ color: "#9aa9a1", fontSize: 13, lineHeight: 1.7, maxWidth: 620 }}>Consulta as landing pages criadas e pausa ou reativa a publicação quando necessário. Não existem ferramentas de gestão de vendas, comissões ou atividade TIMI.</p></div>
          <button onClick={logout} className="button" style={{ background: "#1b2b21", color: "#f2f6f3" }}><LogOut size={15}/> Terminar sessão</button>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 12, marginBottom: 18 }}>
          <article style={{ background: "#111a15", border: "1px solid #26352c", borderRadius: 13, padding: 18 }}><small style={{ color: "#9aa9a1" }}>TOTAL DE PÁGINAS</small><strong style={{ display: "block", fontSize: 28, marginTop: 7 }}>{pages.length}</strong></article>
          <article style={{ background: "#111a15", border: "1px solid #26352c", borderRadius: 13, padding: 18 }}><small style={{ color: "#9aa9a1" }}>PUBLICADAS</small><strong style={{ display: "block", fontSize: 28, marginTop: 7 }}>{activeCount}</strong></article>
          <article style={{ background: "#111a15", border: "1px solid #26352c", borderRadius: 13, padding: 18 }}><small style={{ color: "#9aa9a1" }}>PAUSADAS / EXPIRADAS</small><strong style={{ display: "block", fontSize: 28, marginTop: 7 }}>{pages.length - activeCount}</strong></article>
        </div>

        <section style={{ border: "1px solid #26352c", borderRadius: 15, background: "#101814", padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 16 }}>
            <div><h2 style={{ margin: 0, fontSize: 17 }}>Landing pages</h2><p style={{ margin: "5px 0 0", color: "#829087", fontSize: 11 }}>Apenas gestão técnica da publicação.</p></div>
            <div style={{ display: "flex", gap: 8 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 10px", border: "1px solid #344238", borderRadius: 9, background: "#080d0c" }}><Search size={15} color="#829087"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Pesquisar…" style={{ width: 150, maxWidth: "35vw", padding: 10, background: "transparent", border: 0, outline: 0, color: "white" }}/></label>
              <button onClick={() => void loadPages()} disabled={loadingPages} aria-label="Atualizar lista" style={{ border: "1px solid #344238", borderRadius: 9, background: "#17231c", color: "#f2f6f3", padding: 10 }}><RefreshCw size={15}/></button>
            </div>
          </div>
          {error && <p role="alert" style={{ color: "#ffb4a9", fontSize: 12 }}>{error}</p>}
          {notice && <p role="status" style={{ color: "#a8f36b", fontSize: 12 }}>{notice}</p>}
          {loadingPages ? <p style={{ color: "#9aa9a1", display: "flex", alignItems: "center", gap: 8 }}><LoaderCircle className="spin" size={16}/> A carregar páginas…</p> : filteredPages.length === 0 ? <div style={{ padding: "34px 12px", textAlign: "center", color: "#9aa9a1" }}>{pages.length === 0 ? "Ainda não existem landing pages." : "Não foram encontradas páginas."}</div> :
            <div style={{ display: "grid", gap: 9 }}>
              {filteredPages.map((page) => {
                const expired = new Date(page.expires_at).getTime() <= Date.now();
                const live = page.active && !expired;
                return <article key={page.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, flexWrap: "wrap", padding: 14, border: "1px solid #26352c", borderRadius: 11, background: "#0b120e" }}>
                  <div style={{ minWidth: 0 }}>
                    <b>{page.name}</b><p style={{ margin: "4px 0", color: "#aab8ae", fontSize: 12 }}>/{page.slug}</p>
                    <small style={{ color: live ? "#a8f36b" : "#f2c879" }}>{expired ? "Expirada" : live ? "Publicada" : "Pausada"}</small>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {!expired && <button onClick={() => void togglePage(page)} disabled={savingId === page.id} className="button" style={{ background: live ? "#2a211d" : "#1b2b21", color: "#f2f6f3", minHeight: 38 }}>{savingId === page.id ? <LoaderCircle className="spin" size={14}/> : live ? <Pause size={14}/> : <Play size={14}/>} {live ? "Pausar" : "Reativar"}</button>}
                    <Link href={"/p/" + page.slug} target="_blank" aria-label="Abrir landing page" className="button" style={{ background: "#17231c", color: "#f2f6f3", minHeight: 38 }}><ExternalLink size={14}/> Abrir</Link>
                  </div>
                </article>;
              })}
            </div>}
        </section>
      </>}
    </div>
  </main>;
}
