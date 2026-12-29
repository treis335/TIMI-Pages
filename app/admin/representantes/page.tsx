"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, RefreshCw, Search, ShieldCheck } from "lucide-react";

type Representative = {
  id: string; name: string; slug: string; email: string; whatsapp: string;
  orderStatus: string; active: boolean; expiresAt: string; createdAt: string;
  referredBy: string | null; referredBySlug: string | null;
};

export default function AdminRepresentativesPage() {
  const [items, setItems] = useState<Representative[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/representatives", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível carregar os representantes.");
      setItems(Array.isArray(data.representatives) ? data.representatives : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro inesperado.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("pt-PT");
    return items.filter((item) => {
      const matchesQuery = !needle || [item.name, item.email, item.slug, item.referredBy || ""]
        .some((value) => value.toLocaleLowerCase("pt-PT").includes(needle));
      const matchesFilter = filter === "all" || (filter === "active" ? item.active : !item.active);
      return matchesQuery && matchesFilter;
    });
  }, [items, query, filter]);

  const activeCount = items.filter((item) => item.active).length;

  return <main className="timi-admin-representatives" style={{minHeight:"100vh",background:"#080d0c",color:"#f2f6f3",padding:"24px 16px 60px"}}>
    <div className="timi-admin-representatives-container" style={{width:"min(1100px,100%)",margin:"0 auto"}}>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0 24px",borderBottom:"1px solid #ffffff20",gap:12,flexWrap:"wrap"}}>
        <Link href="/admin" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
        <Link href="/admin" className="back-link"><ArrowLeft size={15}/> Administração</Link>
      </header>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",margin:"34px 0 22px"}}>
        <div><div style={{fontSize:10,letterSpacing:1.5,color:"#a8f36b",fontWeight:800}}>GESTÃO DA PLATAFORMA</div><h1 style={{font:"800 32px Manrope",margin:"8px 0"}}>Representantes</h1><p style={{fontSize:12,color:"#9aa9a1"}}>{items.length} páginas · {activeCount} ativas</p></div>
        <button onClick={()=>void load()} className="button" style={{background:"#17231c",color:"#eaf2eb"}}><RefreshCw size={15}/> Atualizar</button>
      </div>
      <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:10,marginBottom:18}}>
        {[
          ["TOTAL",items.length],["ATIVOS",activeCount],["INATIVOS",items.length-activeCount],
          ["COM REFERÊNCIA",items.filter(x=>x.referredBy).length],
        ].map(([label,value])=><article key={label} style={{padding:17,border:"1px solid #26352c",borderRadius:12,background:"#101814"}}><span style={{display:"block",fontSize:9,color:"#9aa9a1",letterSpacing:1}}>{label}</span><strong style={{display:"block",font:"800 27px Manrope",marginTop:9}}>{value}</strong></article>)}
      </section>
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:16}}>
        <label style={{display:"flex",alignItems:"center",gap:8,flex:"1 1 260px",padding:"0 13px",border:"1px solid #26352c",borderRadius:10,background:"#101814"}}><Search size={16} color="#9aa9a1"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar nome, email, slug ou referência…" style={{width:"100%",padding:"13px 0",background:"transparent",border:0,outline:0,color:"#f2f6f3",font:"inherit",fontSize:12}}/></label>
        <select value={filter} onChange={e=>setFilter(e.target.value)} style={{padding:"0 13px",border:"1px solid #26352c",borderRadius:10,background:"#101814",color:"#f2f6f3",fontSize:12}}><option value="all">Todos</option><option value="active">Ativos</option><option value="inactive">Inativos/expirados</option></select>
      </div>
      {error&&<p role="alert" style={{color:"#ffb4a9",fontSize:13}}>{error}</p>}
      {loading ? <div style={{padding:30,textAlign:"center",color:"#9aa9a1"}}>A carregar representantes…</div> :
        filtered.length===0 ? <div style={{padding:30,textAlign:"center",border:"1px solid #26352c",borderRadius:14,color:"#9aa9a1"}}>Não foram encontrados representantes.</div> :
        <div style={{display:"grid",gap:10}}>{filtered.map(item=><article key={item.id} style={{padding:18,border:"1px solid #26352c",borderRadius:13,background:"#101814",display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",gap:14,alignItems:"center"}}>
          <div style={{minWidth:0}}>
            <div style={{display:"flex",gap:9,alignItems:"center",flexWrap:"wrap"}}><h2 style={{font:"700 16px Manrope",margin:0}}>{item.name}</h2><span style={{fontSize:10,padding:"4px 8px",borderRadius:20,background:item.active?"#18301e":"#30231d",color:item.active?"#a8f36b":"#f2b58b"}}>{item.active?"Ativo":"Inativo/expirado"}</span></div>
            <p style={{fontSize:11,color:"#9aa9a1",margin:"7px 0"}}>{item.email || "Email indisponível"} · {item.whatsapp || "Sem WhatsApp"}</p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap",fontSize:10,color:"#9aa9a1"}}><span>/{item.slug}</span><span>Desde {new Date(item.createdAt).toLocaleDateString("pt-PT")}</span><span>Expira {new Date(item.expiresAt).toLocaleDateString("pt-PT")}</span><span>{item.referredBy ? "Referido por "+item.referredBy : "Direto"}</span></div>
          </div>
          <div style={{display:"grid",justifyItems:"end",gap:8}}><Link href={"/p/"+item.slug} target="_blank" className="button" style={{background:"#17231c",color:"#eaf2eb",fontSize:11}}>Ver página <ExternalLink size={13}/></Link><span style={{fontSize:9,color:"#829087"}}>Pedido: {item.orderStatus}</span></div>
        </article>)}</div>}
      <p style={{display:"flex",alignItems:"center",gap:7,fontSize:10,color:"#718078",marginTop:20}}><ShieldCheck size={14}/> Área privada. Esta vista é apenas de consulta; não altera contas, páginas ou comissões.</p>
    </div>
  </main>;
}
