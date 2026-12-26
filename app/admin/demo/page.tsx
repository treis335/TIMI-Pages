"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { ArrowDownRight, ArrowUpRight, Bell, ChartNoAxesCombined, CircleHelp, Gift, LayoutDashboard, LogOut, Megaphone, Network, Search, ShieldCheck, Users, Wallet } from "lucide-react";

const demoOrders = [
  { name: "Mariana Costa", email: "mariana.exemplo@email.test", date: "Hoje, 09:42", status: "Por tratar", amount: "50,00 €" },
  { name: "Rui Martins", email: "rui.exemplo@email.test", date: "Ontem, 18:16", status: "Ativo", amount: "50,00 €" },
  { name: "Inês Ferreira", email: "ines.exemplo@email.test", date: "24 dez, 14:08", status: "Por tratar", amount: "50,00 €" },
];
const demoPeople = [
  { name: "Ana Ribeiro", slug: "ana-ribeiro", direct: 4, team: 7, status: "Página ativa" },
  { name: "Miguel Santos", slug: "miguel-santos", direct: 2, team: 3, status: "Página ativa" },
  { name: "Carla Lopes", slug: "carla-lopes", direct: 0, team: 0, status: "A aguardar ativação" },
];
const nav: Array<[string, LucideIcon]> = [
  ["Visão geral", LayoutDashboard], ["Pedidos", Bell], ["Representantes", Users],
  ["Equipa e referências", Network], ["Comissões", Wallet], ["Novidades", Megaphone],
];

export default function AdminDemoPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [section, setSection] = useState("Visão geral");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("timi-admin-demo") !== "1") router.replace("/entrar");
    else setReady(true);
  }, [router]);

  function logout() {
    sessionStorage.removeItem("timi-admin-demo");
    router.replace("/entrar");
  }

  if (!ready) return <main style={{ minHeight: "100vh", background: "#080d0c" }} />;

  const filteredPeople = demoPeople.filter((person) => person.name.toLowerCase().includes(query.toLowerCase()) || person.slug.includes(query.toLowerCase()));
  const card = (label: string, value: string, detail: string, icon: ReactNode, positive = true) => (
    <article key={label} style={{ background: "#111a15", border: "1px solid #26352c", borderRadius: 15, padding: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#a5b3a8", fontSize: 11 }}>{label}<span style={{ color: "#a8f36b" }}>{icon}</span></div>
      <strong style={{ display: "block", font: "800 29px Manrope", margin: "13px 0 6px" }}>{value}</strong>
      <span style={{ display: "flex", alignItems: "center", gap: 4, color: positive ? "#a8f36b" : "#f2c879", fontSize: 11 }}>{positive ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {detail}</span>
    </article>
  );

  return <main className="timi-admin-demo" style={{ minHeight: "100vh", background: "#080d0c", color: "#f2f6f3", display: "flex" }}>
    <aside className="timi-admin-demo-sidebar" style={{ width: 245, flexShrink: 0, borderRight: "1px solid #ffffff14", padding: "25px 16px", display: "flex", flexDirection: "column", gap: 26 }}>
      <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
      <div style={{ padding: 12, borderRadius: 12, background: "#142018", border: "1px solid #a8f36b35" }}>
        <div style={{ display: "flex", gap: 7, alignItems: "center", color: "#a8f36b", fontSize: 10, fontWeight: 800, letterSpacing: 1 }}><ShieldCheck size={14}/> MODO DEMONSTRAÇÃO</div>
        <p style={{ margin: "7px 0 0", color: "#aab8ae", fontSize: 11, lineHeight: 1.6 }}>Dados de exemplo. Nenhuma ação altera a plataforma.</p>
      </div>
      <nav className="timi-admin-demo-nav" style={{ display: "grid", gap: 5 }}>
        {nav.map(([label, Icon]) => <button key={label as string} onClick={() => setSection(label as string)} style={{ display: "flex", alignItems: "center", gap: 11, padding: "12px 13px", border: 0, borderRadius: 9, background: section === label ? "#1b2b20" : "transparent", color: section === label ? "#b9f58c" : "#a8b5ac", textAlign: "left", cursor: "pointer", font: "600 12px inherit" }}><Icon size={16}/>{label as string}</button>)}
      </nav>
      <div style={{ marginTop: "auto", display: "grid", gap: 10 }}>
        <div style={{ padding: 12, borderTop: "1px solid #ffffff18", color: "#a8b5ac", fontSize: 11, lineHeight: 1.7 }}>Sessão temporária<br/><b style={{ color: "#f2f6f3" }}>cryptodinamic@gmail.com</b></div>
        <button onClick={logout} style={{ display: "flex", gap: 9, alignItems: "center", padding: 12, border: 0, background: "transparent", color: "#d1dbd3", cursor: "pointer", textAlign: "left" }}><LogOut size={16}/> Sair da demonstração</button>
      </div>
    </aside>
    <section className="timi-admin-demo-content" style={{ flex: 1, minWidth: 0, padding: "27px clamp(18px, 4vw, 48px) 60px", maxWidth: 1450, margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", paddingBottom: 22, borderBottom: "1px solid #ffffff18" }}>
        <div><div style={{ color: "#a8f36b", fontSize: 10, fontWeight: 800, letterSpacing: 1.5 }}>ÁREA DE ADMINISTRAÇÃO</div><h1 style={{ font: "800 27px Manrope", margin: "7px 0 0" }}>{section}</h1></div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}><span style={{ color: "#aab8ae", fontSize: 11 }}>Administrador · demonstração</span><button onClick={logout} aria-label="Sair" style={{ background: "#17231c", color: "#eaf2eb", border: "1px solid #344238", borderRadius: 9, padding: 10, cursor: "pointer" }}><LogOut size={16}/></button></div>
      </header>

      {section === "Visão geral" && <>
        <div style={{ margin: "24px 0 18px", padding: 17, background: "#142018", border: "1px solid #a8f36b35", borderRadius: 13, display: "flex", gap: 12, alignItems: "center" }}><ShieldCheck color="#a8f36b" size={20}/><p style={{ margin: 0, color: "#c5d2c8", fontSize: 12, lineHeight: 1.7 }}>Estás a visualizar uma réplica funcional da área administrativa. <b style={{ color: "#a8f36b" }}>Os nomes, números e pedidos são fictícios.</b></p></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 12, marginTop: 18 }}>
          {card("PEDIDOS RECEBIDOS", "128", "+12 este mês", <Bell size={16}/>)}
          {card("PÁGINAS ATIVAS", "96", "75% dos pedidos", <LayoutDashboard size={16}/>)}
          {card("REPRESENTANTES", "84", "+8 este mês", <Users size={16}/>)}
          {card("VENDAS CONFIRMADAS", "73", "Dados simulados", <ChartNoAxesCombined size={16}/>)}
          {card("COMISSÕES PENDENTES", "420,00 €", "Em período de validação", <Wallet size={16}/>, false)}
          {card("COMISSÕES DISPONÍVEIS", "1.285,00 €", "Saldo de demonstração", <Gift size={16}/>)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14, marginTop: 18 }}>
          <article style={{ background: "#111a15", border: "1px solid #26352c", borderRadius: 15, padding: 20 }}><h2 style={{ font: "700 16px Manrope", margin: "0 0 18px" }}>Atividade recente</h2>{demoOrders.map((order) => <div key={order.email} style={{ padding: "12px 0", borderTop: "1px solid #ffffff12", display: "flex", justifyContent: "space-between", gap: 10 }}><div><b style={{ fontSize: 12 }}>{order.name}</b><p style={{ color: "#8f9e94", fontSize: 10, margin: "4px 0" }}>{order.date}</p></div><span style={{ color: "#a8f36b", fontSize: 11 }}>{order.amount}</span></div>)}</article>
          <article style={{ background: "#111a15", border: "1px solid #26352c", borderRadius: 15, padding: 20 }}><h2 style={{ font: "700 16px Manrope", margin: "0 0 18px" }}>Modelo de comissões</h2><div style={{ display: "flex", justifyContent: "space-between", padding: "13px 0", borderTop: "1px solid #ffffff12", fontSize: 12 }}><span>Nível 1 · venda direta</span><b style={{ color: "#a8f36b" }}>40%</b></div><div style={{ display: "flex", justifyContent: "space-between", padding: "13px 0", borderTop: "1px solid #ffffff12", fontSize: 12 }}><span>Nível 2 · segundo nível</span><b style={{ color: "#a8f36b" }}>10%</b></div><p style={{ color: "#8f9e94", fontSize: 10, lineHeight: 1.6 }}>Valores ilustrativos sobre o valor efetivamente pago. Não existem pagamentos nesta demonstração.</p></article>
        </div>
      </>}

      {section === "Pedidos" && <div style={{ marginTop: 22, display: "grid", gap: 10 }}>{demoOrders.map((order) => <article key={order.email} style={{ padding: 18, border: "1px solid #26352c", background: "#111a15", borderRadius: 13, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}><div><b>{order.name}</b><p style={{ color: "#9aa9a1", fontSize: 11 }}>{order.email} · {order.date}</p></div><div style={{ textAlign: "right" }}><b>{order.amount}</b><p style={{ color: "#a8f36b", fontSize: 11 }}>{order.status}</p></div></article>)}</div>}

      {section === "Representantes" && <><div style={{ display: "flex", gap: 10, marginTop: 22, maxWidth: 480, padding: "0 12px", border: "1px solid #344238", borderRadius: 10, background: "#111a15", alignItems: "center" }}><Search size={16} color="#8f9e94"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Pesquisar representantes…" style={{ flex: 1, minWidth: 0, border: 0, outline: 0, background: "transparent", color: "white", padding: 12 }}/></div><div style={{ display: "grid", gap: 10, marginTop: 14 }}>{filteredPeople.map((person) => <article key={person.slug} style={{ padding: 18, border: "1px solid #26352c", background: "#111a15", borderRadius: 13, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}><div><b>{person.name}</b><p style={{ color: "#9aa9a1", fontSize: 11 }}>/{person.slug} · {person.status}</p></div><div style={{ display: "flex", gap: 20, fontSize: 11, color: "#b9c5bd" }}><span>{person.direct} diretos</span><span>{person.team} equipa</span></div></article>)}</div></>}

      {section === "Equipa e referências" && <div style={{ marginTop: 22, background: "#111a15", border: "1px solid #26352c", borderRadius: 14, padding: 22 }}><h2 style={{ font: "700 17px Manrope" }}>Estrutura de referências</h2><p style={{ color: "#9aa9a1", fontSize: 12, lineHeight: 1.7 }}>A demonstração apresenta apenas dois níveis de referência. As relações abaixo são dados fictícios para testar a visualização da equipa.</p><div style={{ marginTop: 22, display: "grid", gap: 10 }}>{demoPeople.map((p, i) => <div key={p.slug} style={{ marginLeft: i ? 22 : 0, padding: 15, borderRadius: 10, border: "1px solid #344238", background: "#0c130f" }}><b>{p.name}</b><span style={{ color: "#a8f36b", fontSize: 11, float: "right" }}>Nível {i ? 2 : 1}</span><p style={{ margin: "5px 0 0", color: "#8f9e94", fontSize: 11 }}>{p.direct} recomendações diretas</p></div>)}</div></div>}

      {section === "Comissões" && <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>{card("NÍVEL 1 · 40%", "20,00 €", "Por venda de 50 €", <Wallet size={16}/>)}{card("NÍVEL 2 · 10%", "5,00 €", "Por venda de 50 €", <Network size={16}/>)}{card("TOTAL SIMULADO", "1.705,00 €", "Sem valor financeiro real", <Gift size={16}/>)}</div>}

      {section === "Novidades" && <div style={{ marginTop: 22, display: "grid", gap: 12 }}>{["Bem-vindo ao painel TIMI Pages","Novos modelos de websites disponíveis","Melhorias na partilha e códigos QR"].map((title, i) => <article key={title} style={{ padding: 18, background: "#111a15", border: "1px solid #26352c", borderRadius: 12 }}><span style={{ color: "#a8f36b", fontSize: 10 }}>ATUALIZAÇÃO · {["26 dez 2026","22 dez 2026","18 dez 2026"][i]}</span><h2 style={{ font: "700 15px Manrope", margin: "8px 0" }}>{title}</h2><p style={{ color: "#9aa9a1", fontSize: 11 }}>Publicação de exemplo para visualizar o mural de novidades.</p></article>)}</div>}

      <footer style={{ marginTop: 35, paddingTop: 18, borderTop: "1px solid #ffffff18", display: "flex", justifyContent: "space-between", gap: 12, color: "#77877c", fontSize: 10 }}><span>TIMI Pages · Ambiente de demonstração</span><span>Sem ligação à base de dados <CircleHelp size={12} style={{ display: "inline", verticalAlign: "middle" }}/></span></footer>
    </section>
  </main>;
}
