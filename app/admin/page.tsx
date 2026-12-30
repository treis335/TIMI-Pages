"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, LogOut, RefreshCw, ShieldCheck, Newspaper, Send, Trash2 } from "lucide-react";
import AdminLoginForm from "./admin-login-form";

type Announcement = { id: string; title: string; body: string; category: "product" | "update" | "campaign" | "news"; published_at: string };

type Order = {
  id: string; name: string; email: string; whatsapp: string; bio: string;
  city: string | null; website_theme: string; website_layout: string; referred_by_slug: string | null;
  quoted_amount_cents: number | null; intent: "website" | "opportunity"; opportunity_ref_slug: string | null; created_at: string;
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [announcementTitle, setAnnouncementTitle] = useState("");
  const [announcementBody, setAnnouncementBody] = useState("");
  const [announcementCategory, setAnnouncementCategory] = useState<Announcement["category"]>("update");
  const [publishing, setPublishing] = useState(false);
  const [overview, setOverview] = useState<{orders:number;pendingOrders:number;opportunityRequests:number;activeProfiles:number;pendingRewards:number;availableRewards:number} | null>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    const response = await fetch("/api/admin/orders", { cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Não foi possível carregar os pedidos.");
    setOrders(data.orders || []);
    const announcementsResponse = await fetch("/api/admin/announcements", { cache: "no-store" });
    const announcementsData = await announcementsResponse.json();
    if (!announcementsResponse.ok) throw new Error(announcementsData.error || "Não foi possível carregar as novidades.");
    setAnnouncements(announcementsData.announcements || []);
    const summaryResponse = await fetch("/api/admin/overview", { cache: "no-store" });
    const summary = await summaryResponse.json();
    if (!summaryResponse.ok) throw new Error(summary.error || "Não foi possível carregar as estatísticas.");
    setOverview(summary);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session", { cache: "no-store" })
      .then(async (response) => response.ok ? response.json() : { authenticated: false })
      .then((data) => { if (active && data.authenticated) setAuthenticated(true); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (authenticated) load().catch((e) => setError(e instanceof Error ? e.message : "Erro inesperado."));
  }, [authenticated, load]);

  async function activate(orderId: string) {
    if (!window.confirm("Ativar esta página por 12 meses como oferta de teste, sem cobrar qualquer valor?")) return;
    setBusy(orderId); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível ativar.");
      setNotice(data.url);
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Erro inesperado."); }
    finally { setBusy(""); }
  }

  async function publishAnnouncement(event: React.FormEvent) {
    event.preventDefault(); setPublishing(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/announcements", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: announcementTitle, body: announcementBody, category: announcementCategory }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível publicar.");
      setAnnouncementTitle(""); setAnnouncementBody("");
      await load();
      setNotice("Novidade publicada no painel de todos os representantes.");
    } catch (e) { setError(e instanceof Error ? e.message : "Erro inesperado."); }
    finally { setPublishing(false); }
  }

  async function deleteAnnouncement(id: string) {
    if (!window.confirm("Apagar esta publicação para todos os representantes?")) return;
    setBusy("announcement:" + id); setError("");
    try {
      const response = await fetch("/api/admin/announcements", {
        method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível apagar.");
      setAnnouncements((items) => items.filter((item) => item.id !== id));
    } catch (e) { setError(e instanceof Error ? e.message : "Erro inesperado."); }
    finally { setBusy(""); }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false); setOrders([]);
  }

  return <main className="timi-admin-page" style={{minHeight:"100vh",background:"#080d0c",color:"#f2f6f3",padding:"24px 16px 60px"}}>
    <div className="timi-admin-container" style={{width:"min(920px,100%)",margin:"0 auto"}}>
      <header className="timi-admin-header" style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0 24px",borderBottom:"1px solid #ffffff20"}}>
        <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
        <div style={{display:"flex",gap:14,alignItems:"center"}}><Link href="/admin/representantes" className="back-link">Representantes</Link><Link href="/admin/contas" className="back-link">Associar contas</Link><Link href="/" className="back-link"><ArrowLeft size={15}/> Voltar ao site</Link></div>
      </header>
      {!authenticated ? <section style={{width:"min(420px,100%)",margin:"12vh auto",padding:30,borderRadius:18,background:"#f5f8f4",color:"#17221b"}}>
        <div style={{width:48,height:48,borderRadius:14,background:"#e8f2e3",display:"grid",placeItems:"center",color:"#477c35"}}><ShieldCheck/></div>
        <h1 style={{font:"800 28px Manrope",margin:"18px 0 8px"}}>Administração</h1>
        <p style={{fontSize:13,lineHeight:1.7,color:"#718075"}}>Entra com a conta Google autorizada para aceder à administração.</p>
        <AdminLoginForm onAuthenticated={() => setAuthenticated(true)} onError={setError} />
        {error&&<p role="alert" style={{color:"#b42318",fontSize:12}}>{error}</p>}
      </section> : <>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",margin:"34px 0 24px"}}>
          <div><div style={{fontSize:10,letterSpacing:1.5,color:"#a8f36b",fontWeight:800}}>PAINEL PRIVADO</div><h1 style={{font:"800 32px Manrope",margin:"8px 0"}}>Pedidos recebidos</h1><p style={{fontSize:12,color:"#9aa9a1"}}>{overview?.pendingOrders ?? orders.filter(order=>order.intent==="website").length} pedidos de páginas por tratar · {overview?.opportunityRequests ?? orders.filter(order=>order.intent==="opportunity").length} pedidos de informação TIMI</p></div>
          <div style={{display:"flex",gap:8}}><Link href="/admin/representantes" className="button" style={{background:"#17231c",color:"#eaf2eb"}}>Representantes</Link><button onClick={()=>load().catch(e=>setError(e.message))} className="button" style={{background:"#17231c",color:"#eaf2eb"}}><RefreshCw size={15}/> Atualizar</button><button onClick={logout} className="button" style={{background:"#17231c",color:"#eaf2eb"}}><LogOut size={15}/> Sair</button></div>
        </div>

        <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:10,marginBottom:22}}>
          {[
            ["PEDIDOS TOTAIS", overview?.orders ?? "—"],
            ["PEDIDOS DE PÁGINAS POR TRATAR", overview?.pendingOrders ?? "—"],
            ["INTERESSADOS NA TIMI", overview?.opportunityRequests ?? "—"],
            ["PÁGINAS ATIVAS", overview?.activeProfiles ?? "—"],
            ["RECOMPENSAS PENDENTES", overview?.pendingRewards ?? "—"],
            ["RECOMPENSAS DISPONÍVEIS", overview?.availableRewards ?? "—"],
          ].map(([label,value])=><article key={label} style={{padding:17,border:"1px solid #26352c",borderRadius:12,background:"#101814"}}><span style={{display:"block",fontSize:9,color:"#9aa9a1",letterSpacing:1}}>{label}</span><strong style={{display:"block",font:"800 27px Manrope",marginTop:9}}>{value}</strong></article>)}
        </section>
        <div style={{display:"flex",gap:10,alignItems:"flex-start",padding:15,border:"1px solid #a8f36b40",borderRadius:12,background:"#122018",marginBottom:22}}>
          <ShieldCheck size={19} color="#a8f36b"/>
          <p style={{fontSize:12,lineHeight:1.7,color:"#c4d1c7",margin:0}}><b style={{color:"#a8f36b"}}>Modo de teste:</b> a ativação publica a página durante 12 meses como oferta gratuita. Não confirma pagamento, não cria comissão e não permite levantamentos.</p>
        </div>
        <section style={{padding:22,border:"1px solid #26352c",borderRadius:14,background:"#101814",marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><Newspaper size={19} color="#a8f36b"/><div><h2 style={{font:"700 18px Manrope",margin:0}}>Mural da equipa</h2><p style={{fontSize:11,color:"#9aa9a1",margin:"4px 0 0"}}>Publica lançamentos, novos produtos, atualizações e notícias para os representantes.</p></div></div>
          <form onSubmit={publishAnnouncement} style={{display:"grid",gap:10}}>
            <input required minLength={3} maxLength={120} value={announcementTitle} onChange={(event)=>setAnnouncementTitle(event.target.value)} placeholder="Título da novidade" style={{padding:12,border:"1px solid #344238",borderRadius:9,background:"#080d0c",color:"#f2f6f3",font:"inherit"}}/>
            <select value={announcementCategory} onChange={(event)=>setAnnouncementCategory(event.target.value as Announcement["category"])} style={{padding:12,border:"1px solid #344238",borderRadius:9,background:"#080d0c",color:"#f2f6f3"}}><option value="product">Novo produto</option><option value="update">Atualização</option><option value="campaign">Campanha</option><option value="news">Notícia</option></select>
            <textarea required minLength={3} maxLength={3000} rows={4} value={announcementBody} onChange={(event)=>setAnnouncementBody(event.target.value)} placeholder="Escreve a mensagem que toda a equipa vai receber…" style={{padding:12,border:"1px solid #344238",borderRadius:9,background:"#080d0c",color:"#f2f6f3",font:"inherit",resize:"vertical"}}/>
            <button disabled={publishing} className="button button-primary" style={{justifySelf:"start"}}>{publishing?"A publicar…":"Publicar para a equipa"} <Send size={15}/></button>
          </form>
          <div style={{display:"grid",gap:9,marginTop:20}}>
            {announcements.length===0 ? <p style={{fontSize:12,color:"#9aa9a1"}}>Ainda não existem publicações.</p> : announcements.map((item)=><article key={item.id} style={{padding:14,border:"1px solid #26352c",borderRadius:10,display:"flex",gap:12,justifyContent:"space-between"}}>
              <div><div style={{fontSize:9,color:"#a8f36b",letterSpacing:1,textTransform:"uppercase"}}>{({product:"Novo produto",update:"Atualização",campaign:"Campanha",news:"Notícia"})[item.category]} · {new Date(item.published_at).toLocaleDateString("pt-PT")}</div><b style={{display:"block",margin:"6px 0",fontSize:13}}>{item.title}</b><p style={{fontSize:11,color:"#b9c5bd",lineHeight:1.6,whiteSpace:"pre-wrap",margin:0}}>{item.body}</p></div>
              <button type="button" aria-label="Apagar publicação" disabled={busy==="announcement:"+item.id} onClick={()=>void deleteAnnouncement(item.id)} style={{background:"transparent",border:0,color:"#ffb4a9",cursor:"pointer",alignSelf:"start"}}><Trash2 size={16}/></button>
            </article>)}
          </div>
        </section>
        {notice&&<p role="status" style={{padding:13,borderRadius:10,background:"#14291c",color:"#b8f58a",fontSize:13}}>Página publicada sem pagamento: <a href={notice} target="_blank" rel="noreferrer" style={{textDecoration:"underline"}}>{notice} <ExternalLink size={12} style={{display:"inline"}}/></a></p>}
        {error&&<p role="alert" style={{color:"#ffb4a9",fontSize:13}}>{error}</p>}
        <div style={{display:"grid",gap:14}}>
          {orders.length===0 ? <div style={{padding:28,border:"1px solid #26352c",borderRadius:14,color:"#9aa9a1",textAlign:"center"}}>Ainda não existem pedidos por tratar.</div> :
          orders.map(order=><article key={order.id} style={{padding:22,border:"1px solid #26352c",borderRadius:14,background:"#101814"}}>
            <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
              <div><h2 style={{font:"700 18px Manrope",margin:"0 0 5px"}}>{order.name}</h2><p style={{fontSize:12,color:"#9aa9a1",margin:0}}>{order.email} · {order.whatsapp}</p></div>
              <span style={{fontSize:11,color:"#a8f36b"}}>{order.intent === "opportunity" ? "INTERESSE NA OPORTUNIDADE TIMI" : "PEDIDO DE PÁGINA"} · {new Date(order.created_at).toLocaleString("pt-PT")}</span>
            </div>
            <p style={{fontSize:13,lineHeight:1.7,color:"#d1dbd3",margin:"15px 0"}}>{order.bio}</p>
            <div style={{display:order.intent === "opportunity" ? "none" : "flex",gap:8,flexWrap:"wrap",marginBottom:12}}><span style={{fontSize:10,padding:"6px 9px",borderRadius:7,background:"#1a2921",color:"#c8d8ca"}}>Visual: {({signature:"Signature",editorial:"Editorial",minimal:"Minimal",studio:"Studio",horizon:"Horizon",atelier:"Atelier"} as Record<string,string>)[order.website_theme] || "Signature"}</span><span style={{fontSize:10,padding:"6px 9px",borderRadius:7,background:"#1a2921",color:"#c8d8ca"}}>Composição: {({split:"Equilibrada","portrait-left":"Fotografia primeiro",centered:"Centrada"} as Record<string,string>)[order.website_layout] || "Equilibrada"}</span></div>
            <div style={{fontSize:11,color:"#9aa9a1",display:"flex",gap:14,flexWrap:"wrap"}}>{order.city&&<span>{order.city}</span>}<span>{order.intent === "opportunity" ? (order.opportunity_ref_slug ? `Representante: ${order.opportunity_ref_slug}` : "Pedido sem representante associado") : (order.referred_by_slug ? `Referido por: ${order.referred_by_slug}` : "Pedido direto")}</span>{order.intent !== "opportunity" && <span>Preço indicado: {((order.quoted_amount_cents||10000)/100).toFixed(2)} €</span>}</div>
            {order.intent === "opportunity" ? <p style={{fontSize:12,color:"#a8f36b",marginTop:16}}>Pedido de informação. Contactar a pessoa para esclarecer a oportunidade TIMI. Não é uma compra nem deve ativar uma página.</p> : <button disabled={busy===order.id} onClick={()=>activate(order.id)} className="button button-primary" style={{marginTop:18,opacity:busy===order.id?0.65:1}}>{busy===order.id?"A ativar…":"Ativar página de teste · 0 €"} <CheckCircle2 size={16}/></button>}
          </article>)}
        </div>
      </>}
    </div>
  </main>;
}
