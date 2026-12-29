"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";

const themes = {
  signature: "Signature", editorial: "Editorial", minimal: "Minimal",
  studio: "Studio", horizon: "Horizon", atelier: "Atelier",
} as const;
const layouts = {
  split: "Equilibrada", "portrait-left": "Fotografia primeiro", centered: "Centrada",
} as const;
type Theme = keyof typeof themes;
type Layout = keyof typeof layouts;

export default function CheckoutPage() {
  const [form,setForm] = useState({name:"",email:"",whatsapp:"",bio:"",city:"",photoUrl:"",consent:false});
  const [referral,setReferral] = useState("");
  const [websiteTheme,setWebsiteTheme] = useState<Theme>("signature");
  const [websiteLayout,setWebsiteLayout] = useState<Layout>("split");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [done,setDone] = useState(false);
  const [isOpportunity,setIsOpportunity] = useState(false);
  const set = <K extends keyof typeof form,>(key:K,value:typeof form[K]) => setForm(old=>({...old,[key]:value}));

  useEffect(() => {
    let mounted = true;
    const params = new URLSearchParams(window.location.search);
    if (params.get("intent") === "opportunity") setIsOpportunity(true);
    const candidate = params.get("ref") || "";
    const theme = params.get("theme") as Theme | null;
    const layout = params.get("layout") as Layout | null;
    if (theme && theme in themes) setWebsiteTheme(theme);
    if (layout && layout in layouts) setWebsiteLayout(layout);
    if (!candidate) return () => { mounted = false; };
    fetch(`/api/referrals/validate?slug=${encodeURIComponent(candidate)}`)
      .then(response => response.ok ? response.json() : null)
      .then(result => { if (mounted && result?.valid === true) setReferral(candidate); })
      .catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  async function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const r=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,intent:isOpportunity?"opportunity":"website",referredBy:referral||null,websiteTheme,websiteLayout})});
      const d=await r.json();
      if(!r.ok) throw new Error(d.error||"Não foi possível registar o pedido.");
      setDone(true);
    } catch(e) { setError(e instanceof Error?e.message:"Erro inesperado."); }
    finally { setBusy(false); }
  }

  if(done) return <main className="timi-request-page"><section className="timi-request-success">
    <span className="timi-request-success-icon"><Check size={27}/></span><span className="timi-request-eyebrow">TIMI PAGES · PEDIDO REGISTADO</span>
    <h1>Obrigado. Recebemos o teu pedido.</h1>
    <p>{isOpportunity ? "O teu pedido de informação sobre a oportunidade TIMI foi registado. O representante poderá contactar-te para esclarecer as tuas dúvidas. Não foi efetuado qualquer pagamento." : "Este é apenas um pedido de informação. Não foi efetuado qualquer pagamento nem foi publicada uma página. A equipa irá analisar os dados e esclarecer contigo as condições e os próximos passos."}</p>
    <Link href="/" className="timi-request-primary">Voltar ao início <ArrowRight size={16}/></Link>
  </section></main>;

  return <main className="timi-request-page">
    <header className="timi-request-header"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href={isOpportunity ? "/oportunidade" : `/preview?theme=${websiteTheme}&layout=${websiteLayout}`}><ArrowLeft size={15}/> {isOpportunity ? "Voltar à oportunidade" : "Voltar à personalização"}</Link></header>
    <section className="timi-request-intro">
      <span className="timi-customizer-step">PASSO 3 DE 3 <span/> PEDIDO DE INFORMAÇÃO</span>
      <h1>{isOpportunity ? <>Queres saber mais<br/><em>sobre a oportunidade?</em></> : <>Vamos preparar<br/><em>a tua página.</em></>}</h1>
      <p>{isOpportunity ? "Deixa os teus contactos e indica o que gostarias de esclarecer. O representante poderá explicar-te o modelo e encaminhar-te para a informação oficial." : "Deixa-nos os teus dados. A tua escolha visual fica associada ao pedido e a equipa contacta-te para confirmar os detalhes."}</p>
      <div className="timi-funnel-progress"><span className="done">01 <small>Explorar</small></span><i/><span className="done">02 <small>Personalizar</small></span><i/><span className="current">03 <small>Pedido</small></span></div>
    </section>
    <div className="timi-request-grid">
      <form className="timi-request-form" onSubmit={submit}>
        <div className="timi-request-form-heading"><span>{isOpportunity ? "PEDIDO DE INFORMAÇÃO TIMI" : "OS TEUS DADOS"}</span><h2>Como podemos falar contigo?</h2><p>Os campos assinalados com * são obrigatórios.</p></div>
        <label>Nome a apresentar *<input required maxLength={70} autoComplete="name" value={form.name} onChange={e=>set("name",e.target.value)} placeholder="O teu nome"/></label>
        <label>Email *<input required type="email" maxLength={150} autoComplete="email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="nome@email.com"/></label>
        <label>WhatsApp / telefone *<input required maxLength={30} autoComplete="tel" value={form.whatsapp} onChange={e=>set("whatsapp",e.target.value)} placeholder="+351 9xx xxx xxx"/></label>
        <label>{isOpportunity ? "O que gostarias de esclarecer? *" : "Apresentação breve *"}<textarea required maxLength={450} rows={4} value={form.bio} onChange={e=>set("bio",e.target.value)} placeholder={isOpportunity ? "Partilha as tuas dúvidas sobre os equipamentos, o modelo ou as condições." : "Conta-nos brevemente quem és e como gostarias de te apresentar."}/></label>
        {!isOpportunity && <><div className="timi-request-optional"><span>OPCIONAL</span><p>Estes detalhes podem ser acrescentados mais tarde.</p></div><label>Localidade<input maxLength={80} autoComplete="address-level2" value={form.city} onChange={e=>set("city",e.target.value)} placeholder="Ex.: Lisboa"/></label><label>Link de fotografia<input type="url" maxLength={500} value={form.photoUrl} onChange={e=>set("photoUrl",e.target.value)} placeholder="https://..."/></label></>}
        <label className="timi-request-consent"><input required type="checkbox" checked={form.consent} onChange={e=>set("consent",e.target.checked)}/><span>Li a <Link href="/privacidade" target="_blank">Política de Privacidade</Link> e autorizo a utilização dos meus dados para tratar deste pedido.</span></label>
        {error&&<p role="alert" className="timi-request-error">{error}</p>}
        <button disabled={busy} className="timi-request-primary" type="submit">{busy?"A enviar pedido…":"Enviar pedido de informação"} <ArrowRight size={17}/></button>
        <small className="timi-request-no-charge">Sem pagamento · Sem compromisso · Sem publicação automática</small>
      </form>
      <aside className="timi-request-summary">
        <span className="timi-request-summary-icon"><ShieldCheck size={19}/></span><span className="timi-request-eyebrow">{isOpportunity ? "O TEU PEDIDO" : "RESUMO DA TUA ESCOLHA"}</span>
        <h2>{isOpportunity ? "Vamos esclarecer as tuas dúvidas." : "É assim que vamos começar."}</h2>
        {!isOpportunity && <><div className="timi-request-choice"><small>IDENTIDADE VISUAL</small><b>{themes[websiteTheme]}</b></div><div className="timi-request-choice"><small>COMPOSIÇÃO</small><b>{layouts[websiteLayout]}</b></div></>}
        <div className="timi-request-summary-divider"/>
        <ul>{isOpportunity ? <><li><Check size={15}/> O representante recebe as tuas dúvidas</li><li><Check size={15}/> Podes pedir a documentação atualizada</li><li><Check size={15}/> Não tens de avançar com qualquer adesão</li></> : <>{isOpportunity ? <><li><Check size={15}/> O representante recebe as tuas dúvidas</li><li><Check size={15}/> Podes pedir a documentação atualizada</li><li><Check size={15}/> Não tens de avançar com qualquer adesão</li></> : <><li><Check size={15}/> A escolha fica associada ao pedido</li><li><Check size={15}/> A equipa confirma os detalhes contigo</li><li><Check size={15}/> Só avanças depois de conhecer as condições</li></>}</>}</ul>
        <p>O envio deste formulário não é uma compra nem cria qualquer obrigação de pagamento.</p>
        <Link href={isOpportunity ? "/oportunidade" : `/preview?theme=${websiteTheme}&layout=${websiteLayout}`}>{isOpportunity ? "Voltar à apresentação" : "Voltar e alterar a escolha"} <ArrowLeft size={14}/></Link>
      </aside>
    </div>
    <footer className="timi-request-footer"><Link href="/">TIMI Pages</Link><span>Serviço independente · Pedido sem compromisso</span><Link href="/termos">Condições</Link></footer>
  </main>;
}
