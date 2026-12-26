"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

const field: React.CSSProperties = { width:"100%", border:"1px solid #dce5dc", background:"#fff", color:"#17221b", borderRadius:9, padding:"14px 15px", font:"inherit", fontSize:14 };
const label: React.CSSProperties = { display:"grid", gap:8, color:"#26372b", fontSize:12, fontWeight:700 };

export default function CheckoutPage() {
  const [form,setForm] = useState({name:"",email:"",whatsapp:"",bio:"",city:"",photoUrl:"",consent:false});
  const [referral,setReferral] = useState("");
  useEffect(() => {
    let mounted = true;
    const candidate = new URLSearchParams(window.location.search).get("ref") || "";
    if (!candidate) return () => { mounted = false; };
    fetch(`/api/referrals/validate?slug=${encodeURIComponent(candidate)}`)
      .then(response => response.ok ? response.json() : null)
      .then(result => { if (mounted && result?.valid === true) setReferral(candidate); })
      .catch(() => undefined);
    return () => { mounted = false; };
  }, []);
  const price = referral ? 50 : 100;
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [done,setDone] = useState(false);
  const set = <K extends keyof typeof form,>(key:K,value:typeof form[K]) => setForm(old=>({...old,[key]:value}));

  async function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const r=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,referredBy:referral||null})});
      const d=await r.json();
      if(!r.ok) throw new Error(d.error||"Não foi possível registar o pedido.");
      setDone(true);
    } catch(e) { setError(e instanceof Error?e.message:"Erro inesperado."); }
    finally { setBusy(false); }
  }

  if(done) return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"radial-gradient(ellipse at 50% 0%,#183225 0%,#080d0c 55%)"}}>
    <section style={{width:"min(500px,100%)",padding:36,borderRadius:18,background:"#f5f8f4",color:"#17221b",textAlign:"center"}}>
      <div style={{width:54,height:54,borderRadius:18,background:"#e8f2e3",color:"#5f9846",display:"grid",placeItems:"center",margin:"0 auto 18px"}}><Check size={28}/></div>
      <div style={{fontSize:10,letterSpacing:1.5,fontWeight:800,color:"#5f9846"}}>TIMI PAGES</div>
      <h1 style={{font:"800 30px Manrope",margin:"12px 0"}}>Pedido recebido.</h1>
      <p style={{fontSize:13,lineHeight:1.8,color:"#718075"}}>Os teus dados ficaram registados. Nesta fase ainda não existe pagamento nem publicação automática. Não foi cobrado qualquer valor.</p>
      <Link href="/" className="button button-primary" style={{marginTop:12}}>Voltar ao início <ArrowRight size={16}/></Link>
    </section>
  </main>;

  return <main style={{minHeight:"100vh",background:"radial-gradient(ellipse at 50% 0%,#183225 0%,#080d0c 55%)",padding:"25px 16px 60px"}}>
    <div style={{maxWidth:760,margin:"auto"}}>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0 25px",borderBottom:"1px solid #ffffff20"}}>
        <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
        <Link href="/" className="back-link"><ArrowLeft size={15}/> Voltar</Link>
      </header>
      <div className="checkout-grid" style={{display:"grid",gridTemplateColumns:"minmax(0,1.3fr) minmax(230px,.7fr)",gap:22,alignItems:"start",marginTop:35}}>
        <form onSubmit={submit} style={{background:"#f5f8f4",borderRadius:16,padding:"clamp(22px,5vw,38px)",color:"#17221b"}}>
          <div style={{color:"#5f9846",fontSize:10,fontWeight:800,letterSpacing:1.6}}>PASSO FINAL · PEDIDO DE ADESÃO</div>
          <h1 style={{font:"800 32px Manrope",letterSpacing:-1.5,margin:"12px 0 8px"}}>Vamos preparar a tua página.</h1>
          <p style={{fontSize:13,lineHeight:1.7,color:"#748176",marginBottom:26}}>Deixa os teus dados para receberes a confirmação da oferta e dos próximos passos. Este pedido ainda não é uma compra e não implica qualquer pagamento.</p>
          <div style={{display:"grid",gap:17}}>
            <label style={label}>Nome a apresentar *<input required maxLength={70} style={field} value={form.name} onChange={e=>set("name",e.target.value)} placeholder="O teu nome"/></label>
            <label style={label}>Email *<input required type="email" maxLength={150} style={field} value={form.email} onChange={e=>set("email",e.target.value)} placeholder="nome@email.com"/></label>
            <label style={label}>WhatsApp / telefone *<input required maxLength={30} style={field} value={form.whatsapp} onChange={e=>set("whatsapp",e.target.value)} placeholder="+351 9xx xxx xxx"/></label>
            <label style={label}>Pequena apresentação *<textarea required maxLength={450} rows={4} style={{...field,resize:"vertical"}} value={form.bio} onChange={e=>set("bio",e.target.value)} placeholder="Conta brevemente quem és e o que gostas de partilhar."/></label>
            <label style={label}>Localidade<input maxLength={80} style={field} value={form.city} onChange={e=>set("city",e.target.value)} placeholder="Ex.: Lisboa"/></label>
            <label style={label}>Fotografia (link opcional)<input type="url" maxLength={500} style={field} value={form.photoUrl} onChange={e=>set("photoUrl",e.target.value)} placeholder="https://..."/></label>
            <div style={{display:"flex",alignItems:"flex-start",gap:10,fontSize:11,lineHeight:1.6,color:"#526154",fontWeight:500}}>
              <input required type="checkbox" checked={form.consent} onChange={e=>set("consent",e.target.checked)} style={{marginTop:3,accentColor:"#5f9846"}}/>
              <span>Li a <Link href="/privacidade" target="_blank" style={{color:"#477c35",textDecoration:"underline"}}>Política de Privacidade</Link> e autorizo a utilização destes dados para tratar do meu pedido.</span>
            </div>
          </div>
          {error&&<p role="alert" style={{color:"#b42318",fontSize:12,marginTop:16}}>{error}</p>}
          <button disabled={busy} className="button button-primary" style={{width:"100%",marginTop:24,fontSize:14,opacity:busy?0.65:1}}>{busy?"A enviar pedido…":<>Enviar pedido de adesão <ArrowRight size={17}/></>}</button>
          <p style={{fontSize:10,color:"#879187",lineHeight:1.6,textAlign:"center",margin:"13px 0 0"}}>Não é efetuado qualquer pagamento nesta etapa.</p>
        </form>
        <aside style={{background:"#142019",border:"1px solid #a8f36b40",borderRadius:14,padding:23,color:"#f2f6f3"}}>
          <div style={{fontSize:10,color:"#a8f36b",fontWeight:800,letterSpacing:1.5}}>RESUMO DA OFERTA</div>
          <div style={{font:"800 44px Manrope",letterSpacing:-2,marginTop:10}}>{price} €</div>
          <div style={{fontSize:12,color:"#a9b6ad"}}>{referral ? "50 € de desconto · link validado · 12 meses" : "Preço direto previsto · 12 meses"}</div>
          {referral && <div style={{fontSize:11,color:"#a8f36b",marginTop:8}}>Desconto de 50 € aplicado.</div>}
          <div style={{height:1,background:"#ffffff20",margin:"22px 0"}}/>
          {["Página pessoal personalizada","Escolha entre cinco temas visuais","Alojamento previsto durante 12 meses","Link próprio e QR Code para partilhar"].map(x=><div key={x} style={{display:"flex",gap:9,alignItems:"center",fontSize:11,margin:"13px 0"}}><Check size={15} color="#a8f36b"/>{x}</div>)}
          <div style={{display:"flex",gap:9,marginTop:23,paddingTop:17,borderTop:"1px solid #ffffff20",fontSize:11,lineHeight:1.6}}><Check size={18} color="#a8f36b"/><span>Sem cobrança nesta fase. O preço e as condições finais serão confirmados antes de qualquer contratação.</span></div>
          <p style={{fontSize:10,lineHeight:1.6,color:"#a9b6ad",margin:"18px 0 0"}}>O envio deste formulário não cria uma página nem inicia um pagamento.</p>
        </aside>
      </div>
    </div>
    <style jsx>{`@media(max-width:650px){.checkout-grid{grid-template-columns:1fr!important}}`}</style>
  </main>;
}
