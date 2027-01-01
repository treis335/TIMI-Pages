import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";

export const dynamic = "force-dynamic";
type Profile = { name:string; slug:string; bio:string; whatsapp:string; city:string|null; photo_url:string|null; expires_at:string; active:boolean };
const demo:Profile = { name:"Alex",slug:"alex-exemplo",bio:"Esta é a minha página pessoal. Aqui podes conhecer-me um pouco melhor e entrar em contacto comigo.",whatsapp:"",city:null,photo_url:null,expires_at:"2099-01-01T00:00:00.000Z",active:true };

async function getProfile(slug:string):Promise<Profile|null>{
  const url=process.env.TIMI_SUPABASE_URL, key=process.env.TIMI_SUPABASE_ANON_KEY;
  if(url&&key){
    const query=new URLSearchParams({select:"name,slug,bio,whatsapp,city,photo_url,expires_at,active",slug:\`eq.\${slug}\`,active:"eq.true",expires_at:\`gt.\${new Date().toISOString()}\`,limit:"1"});
    const response=await fetch(\`\${url}/rest/v1/timi_public_profiles?\${query}\`,{headers:{apikey:key,Authorization:\`Bearer \${key}\`},cache:"no-store"});
    if(response.ok){const rows=await response.json();if(rows[0])return rows[0] as Profile;}
  }
  return slug==="alex-exemplo"?demo:null;
}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params, p=await getProfile(slug);
  return p?{title:\`\${p.name} | Página pessoal\`,description:p.bio}:{title:"Página não encontrada | TIMI Pages"};
}

export default async function PublicProfilePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params, p=await getProfile(slug);
  if(!p)notFound();
  const phone=p.whatsapp.replace(/\D/g,"");
  const whatsappUrl=phone?\`https://wa.me/\${phone}\`:null;
  const initials=p.name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
  let photo:string|null=null;
  try { const parsed=p.photo_url?new URL(p.photo_url):null; if(parsed?.protocol==="https:")photo=parsed.toString(); } catch {}
  return <main className="single-public">
    <header><Link href="/" className="single-brand">TIMI <b>Pages</b></Link></header>
    <article className="single-public-card">
      <div className="single-public-avatar">{photo?<img src={photo} alt={p.name}/>:initials}</div>
      <span>PÁGINA PESSOAL</span>
      <h1>{p.name}</h1>
      {p.city&&<small>{p.city}</small>}
      <p className="single-public-bio">{p.bio}</p>
      {whatsappUrl&&<a className="single-public-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Falar comigo <ArrowRight size={17}/></a>}
    </article>
    <footer>Uma página pessoal criada com <Link href="/">TIMI Pages</Link></footer>
  </main>;
}
