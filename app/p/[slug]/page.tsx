import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, Check, Globe2, MessageCircle, Sparkles } from "lucide-react";
import ProfileShare from "./profile-share";
import LeadCaptureForm from "./lead-capture-form";

export const dynamic = "force-dynamic";
type WebsiteTheme = "signature" | "editorial" | "minimal" | "studio" | "horizon" | "atelier";
type Profile = { name:string; slug:string; bio:string; whatsapp:string; city:string|null; photo_url:string|null; website_theme:string; website_layout:string; headline:string|null; about_title:string|null; about_text:string|null; cta_label:string|null; contact_text:string|null; expires_at:string; active:boolean };

function safePhoto(value:string|null):string|null {
  if(!value)return null;
  try { const parsed=new URL(value); return parsed.protocol==="https:"&&!parsed.username&&!parsed.password?parsed.toString():null; }
  catch { return null; }
}

const demo:Profile = {
  name:"Alex",slug:"alex-exemplo",
  bio:"Gosto de conhecer pessoas e partilhar soluções e projetos que possam ser interessantes para o dia a dia.",
  whatsapp:"",city:"Perfil de demonstração",photo_url:null,website_theme:"signature",website_layout:"split",headline:"",about_title:"Vamos falar sobre o que pode fazer sentido para ti.",about_text:"Esta é a minha página pessoal. Aqui podes conhecer-me, perceber porque decidi partilhar esta proposta e falar comigo diretamente.\n\nPrefiro explicar com clareza, ouvir as tuas perguntas e ajudar-te a perceber se é algo que queres conhecer melhor.",cta_label:"Fala comigo",contact_text:"Envia-me uma mensagem. Terei todo o gosto em conversar contigo e esclarecer as tuas questões.",expires_at:"2099-01-01T00:00:00.000Z",active:true
};

async function getProfile(slug:string):Promise<Profile|null>{
  const url=process.env.TIMI_SUPABASE_URL;
  const key=process.env.TIMI_SUPABASE_ANON_KEY;
  if(url&&key){
    const query=new URLSearchParams({
      select:"name,slug,bio,whatsapp,city,photo_url,website_theme,website_layout,headline,about_title,about_text,cta_label,contact_text,expires_at,active",
      slug:`eq.${slug}`,active:"eq.true",expires_at:`gt.${new Date().toISOString()}`,limit:"1"
    });
    const response=await fetch(`${url}/rest/v1/timi_public_profiles?${query}`,{
      headers:{apikey:key,Authorization:`Bearer ${key}`},cache:"no-store"
    });
    if(response.ok){const rows=await response.json();if(rows[0])return rows[0] as Profile;}
  }
  return slug==="alex-exemplo"?demo:null;
}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const p=await getProfile(slug);
  return p?{
    title:`${p.name} | Página pessoal`,
    description:p.bio,
    openGraph:{
      title:`${p.name} | Página pessoal`,
      description:p.bio,
      type:"website",
      images:[{url:`/p/${encodeURIComponent(slug)}/opengraph-image`,width:1200,height:630,alt:`Página pessoal de ${p.name}`}],
    },
    twitter:{
      card:"summary_large_image",
      title:`${p.name} | Página pessoal`,
      description:p.bio,
      images:[`/p/${encodeURIComponent(slug)}/opengraph-image`],
    },
  }:{title:"Página não encontrada | TIMI Pages"};
}

export default async function PublicProfilePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const p=await getProfile(slug);
  if(!p)notFound();

  const demoMode=slug==="alex-exemplo";
  const websiteTheme: WebsiteTheme = ["signature","editorial","minimal","studio","horizon","atelier"].includes(p.website_theme) ? p.website_theme as WebsiteTheme : "signature";
  const photoUrl=safePhoto(p.photo_url);
  const initials=p.name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
  const phone=p.whatsapp.replace(/[^\d+]/g,"").replace(/^\+/,"");
  const whatsappUrl=phone?`https://wa.me/${phone}`:null;
  const leadsEnabled=!demoMode&&process.env.TIMI_LEADS_ENABLED==="true";

  return <main className={`rep-site rep-theme-${websiteTheme} rep-layout-${["split","portrait-left","centered"].includes(p.website_layout) ? p.website_layout : "split"}`}>
    <header className="rep-nav">
      <Link href="/" className="rep-brand" aria-label="TIMI Pages">
        <span className="rep-brand-mark">t.</span><span>Uma página pessoal</span>
      </Link>
      <a href="#sobre" className="rep-nav-link">Conhece-me <ArrowDown size={14}/></a>
    </header>

    <section className="rep-hero">
      <div className="rep-hero-copy">
        <div className="rep-eyebrow"><span/> APRESENTAÇÃO PESSOAL</div>
        <p className="rep-overline">{p.headline || "Olá, sou"}</p>
        <h1>{p.name}<span>.</span></h1>
        <p className="rep-bio">{p.bio}</p>
        {p.city&&<div className="rep-location"><Globe2 size={15}/>{p.city}</div>}
        <div className="rep-hero-actions">
          {whatsappUrl
            ? <a className="rep-primary-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17}/>{p.cta_label || "Fala comigo"} <ArrowRight size={16}/></a>
            : <a className="rep-primary-cta" href="#partilhar">Conhece a minha página <ArrowRight size={16}/></a>}
          <a className="rep-secondary-cta" href="#sobre">Saber mais <ArrowDown size={15}/></a>
        </div>
        <div className="rep-trust-line"><span><Check size={14}/> Contacto direto</span><span><Check size={14}/> Informação pessoal</span></div>
      </div>
      <div className="rep-portrait-wrap">
        <div className="rep-portrait-glow"/>
        <div className="rep-portrait">
          {photoUrl?<img src={photoUrl} alt={`Fotografia de ${p.name}`} referrerPolicy="no-referrer"/>:<div className="rep-initials">{initials}</div>}
          <div className="rep-portrait-caption"><span className="rep-caption-dot"/><div><b>{p.name}</b><small>Promotor independente</small></div></div>
        </div>
        <span className="rep-orbit rep-orbit-a"/><span className="rep-orbit rep-orbit-b"/>
      </div>
    </section>

    <section className="rep-intro-section" id="sobre">
      <div className="rep-section-kicker"><Sparkles size={15}/> UM PONTO DE PARTIDA</div>
      <div className="rep-intro-grid">
        <h2>{p.about_title || "Vamos falar sobre o que pode fazer sentido para ti."}</h2>
        <div className="rep-about-copy"><p>{p.about_text || "Esta é a minha página pessoal. Aqui podes conhecer-me e falar comigo diretamente."}</p></div>
      </div>
    </section>

    <section className="rep-steps-section">
      <div className="rep-steps-heading"><span>UMA CONVERSA SIMPLES</span><h2>Sem complicações.<br/><em>Ao teu ritmo.</em></h2></div>
      <div className="rep-steps">
        <article><span>01</span><div><b>Conhece a proposta</b><p>Partilho contigo a informação disponível e explico-te os pontos principais.</p></div></article>
        <article><span>02</span><div><b>Coloca as tuas questões</b><p>Podes perguntar o que precisares para compreender melhor.</p></div></article>
        <article><span>03</span><div><b>Decide com informação</b><p>Analisa tudo com calma e decide se queres dar o próximo passo.</p></div></article>
      </div>
    </section>

    <section className="rep-contact-section" id="contacto">
      <div className="rep-contact-card">
        <div className="rep-section-kicker">ESTOU DISPONÍVEL</div>
        <h2>Ficou alguma dúvida?<br/><em>Falamos.</em></h2>
        <p>{p.contact_text || "Envia-me uma mensagem. Terei todo o gosto em conversar contigo e esclarecer as tuas questões."}</p>
        {whatsappUrl&&<a className="rep-primary-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17}/>{p.cta_label || "Conversar no WhatsApp"} <ArrowRight size={16}/></a>}
        {leadsEnabled&&<LeadCaptureForm slug={p.slug} representative={p.name}/>}
      </div>
    </section>

    <section id="partilhar" className="rep-share-section">
      <ProfileShare path={`/p/${encodeURIComponent(p.slug)}`} name={p.name} theme={websiteTheme}/>
    </section>

    {demoMode&&<p className="rep-demo-note">Perfil de demonstração com dados fictícios. TIMI Pages é um serviço independente e não representa o site oficial da TIMI.</p>}
    {whatsappUrl&&<a className="rep-mobile-contact" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Falar com ${p.name} no WhatsApp`}><MessageCircle size={18}/>{p.cta_label || "Fala comigo"}<ArrowRight size={17}/></a>}
    <footer className="rep-footer"><span>Uma página pessoal criada com</span><Link href="/">TIMI Pages</Link></footer>
  </main>;
}
