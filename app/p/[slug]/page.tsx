import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle, Zap, Globe2 } from "lucide-react";
import ProfileShare from "./profile-share";
import LeadCaptureForm from "./lead-capture-form";

export const dynamic = "force-dynamic";
type Profile = { name:string; slug:string; bio:string; whatsapp:string; city:string|null; photo_url:string|null; expires_at:string; active:boolean };
function safePhoto(value:string|null):string|null {
 if(!value)return null;
 try { const parsed=new URL(value); return parsed.protocol==="https:"&&!parsed.username&&!parsed.password?parsed.toString():null; }
 catch { return null; }
}
const demo:Profile = { name:"Alex",slug:"alex-exemplo",bio:"Gosto de conhecer pessoas e partilhar soluções e projetos que possam ser interessantes para o dia a dia.",whatsapp:"",city:"Perfil de demonstração",photo_url:null,expires_at:"2099-01-01T00:00:00.000Z",active:true };

async function getProfile(slug:string):Promise<Profile|null>{
 const url=process.env.TIMI_SUPABASE_URL; const key=process.env.TIMI_SUPABASE_ANON_KEY;
 if(url&&key){
  const query=new URLSearchParams({select:"name,slug,bio,whatsapp,city,photo_url,expires_at,active",slug:`eq.${slug}`,active:"eq.true",expires_at:`gt.${new Date().toISOString()}`,limit:"1"});
  const response=await fetch(`${url}/rest/v1/timi_public_profiles?${query}`,{headers:{apikey:key,Authorization:`Bearer ${key}`},cache:"no-store"});
  if(response.ok){const rows=await response.json();if(rows[0])return rows[0] as Profile;}
 }
 return slug==="alex-exemplo"?demo:null;
}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const p=await getProfile(slug);
 return p?{title:`${p.name} — Página pessoal | TIMI Pages`,description:p.bio}:{title:"Página não encontrada | TIMI Pages"};
}
export default async function PublicProfilePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const p=await getProfile(slug);if(!p)notFound();
 const demoMode=slug==="alex-exemplo";const photoUrl=safePhoto(p.photo_url);const initials=p.name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();const phone=p.whatsapp.replace(/[^\d+]/g,"").replace(/^\+/,"");
 return <main className="public-profile-page">
  <header className="public-profile-nav"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><Link href="/" className="back-link"><ArrowLeft size={16}/> TIMI Pages</Link></header>
  <section className="public-profile-card"><div className="public-profile-cover"><span className="public-profile-orbit public-profile-orbit-one"/><span className="public-profile-orbit public-profile-orbit-two"/>{demoMode&&<span className="public-profile-demo-label">EXEMPLO ILUSTRATIVO</span>}</div>
   <div className="public-profile-content"><div className="public-profile-avatar">{photoUrl?<img src={photoUrl} alt={`Fotografia de ${p.name}`} loading="lazy" referrerPolicy="no-referrer"/>:initials}</div>
    <div className="profile-tag">PROMOTOR INDEPENDENTE</div><h1>Olá, sou {p.name}.</h1><p className="public-profile-bio">{p.bio}</p>
    {p.city&&<div className="public-profile-location"><Globe2 size={15}/>{p.city}</div>}<div className="public-profile-divider"/>
    <div className="public-profile-info"><span className="feature-icon"><Zap size={18}/></span><div><b>Conhece a proposta</b><small>Coloca as tuas questões e pede mais informação.</small></div><ArrowRight size={17}/></div>
    {phone?<a className="public-profile-info" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer"><span className="feature-icon"><MessageCircle size={18}/></span><div><b>Fala comigo no WhatsApp</b><small>Envia-me uma mensagem.</small></div><ArrowRight size={17}/></a>:<div className="public-profile-info"><span className="feature-icon"><MessageCircle size={18}/></span><div><b>Contacto</b><small>Contacta diretamente o promotor.</small></div></div>}
    {phone&&<a className="button button-primary" style={{width:"100%",marginTop:16}} href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">Entrar em contacto <ArrowRight size={16}/></a>}
    {!demoMode&&process.env.TIMI_LEADS_ENABLED === "true"&&<LeadCaptureForm slug={p.slug} representative={p.name}/>}
    <ProfileShare path={`/p/${encodeURIComponent(p.slug)}`} name={p.name}/>
    {demoMode&&<p className="public-profile-disclaimer">Perfil de exemplo com dados fictícios. TIMI Pages é um serviço independente e não representa o site oficial da TIMI.</p>}
   </div></section><section style={{width:"min(490px,calc(100% - 32px))",margin:"0 auto 24px",textAlign:"center",padding:"22px 18px",border:"1px solid #a8f36b35",borderRadius:13,background:"#101a14"}}><p style={{font:"700 15px Manrope",margin:"0 0 7px",color:"#f2f6f3"}}>Também queres uma página como esta?</p><p style={{fontSize:11,lineHeight:1.7,color:"#9aa9a1",margin:"0 0 15px"}}>Cria a tua página pessoal e partilha-a com quem quiseres.</p><Link href={demoMode ? "/checkout" : `/checkout?ref=${encodeURIComponent(slug)}`} className="button button-primary">Quero a minha página <ArrowRight size={16}/></Link></section><footer className="public-profile-footer"><span>Uma página criada com</span><Link href="/">TIMI Pages</Link></footer>
 </main>;
}