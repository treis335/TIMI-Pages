import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Bike, MessageCircle, Users } from "lucide-react";

export const dynamic = "force-dynamic";
const TIMI_REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

type Profile = {
  name: string; slug: string; headline: string | null; bio: string; whatsapp: string;
  city: string | null; photo_url: string | null; expires_at: string; active: boolean;
};

async function getProfile(slug: string): Promise<Profile | null> {
  const url = process.env.TIMI_SUPABASE_URL;
  const key = process.env.TIMI_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const query = new URLSearchParams({
    select: "name,slug,headline,bio,whatsapp,city,photo_url,expires_at,active",
    slug: `eq.${slug}`, active: "eq.true", expires_at: `gt.${new Date().toISOString()}`, limit: "1",
  });
  const response = await fetch(`${url}/rest/v1/timi_public_profiles?${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store",
  });
  if (!response.ok) return null;
  const rows = await response.json();
  return rows[0] || null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const profile = await getProfile(slug);
  return profile
    ? { title: `TIMI | Fala com ${profile.name}`, description: "Conhece os equipamentos e o modelo de parceria TIMI." }
    : { title: "Página não encontrada | TIMI Pages" };
}

export default async function PublicProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = await getProfile(slug);
  if (!profile) notFound();
  const phone = profile.whatsapp.replace(/\\D/g, "");
  const whatsappUrl = phone.length >= 8 ? `https://wa.me/${phone}` : null;
  const initials = profile.name.trim().split(/\\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  let photo: string | null = null;
  try {
    const parsed = profile.photo_url ? new URL(profile.photo_url) : null;
    if (parsed?.protocol === "https:") photo = parsed.toString();
  } catch {}

  return (
    <main className="timi-sales-public">
      <header className="timi-sales-public-header"><Link href="/" className="timi-sales-public-brand">TIMI <b>Pages</b></Link><span>APRESENTAÇÃO TIMI</span></header>
      <section className="timi-sales-public-hero">
        <div className="timi-sales-public-logo">TIMI</div>
        <span className="timi-sales-public-kicker">MOBILIDADE · PARCERIA</span>
        <h1>Mobilidade elétrica.<br/><em>Uma nova oportunidade.</em></h1>
        <p>Descobre os equipamentos TIMI, conhece o modelo de parceria e, se fizer sentido para ti, dá o próximo passo diretamente no registo oficial.</p>
        <a className="timi-sales-register" href={TIMI_REGISTER_URL} target="_blank" rel="noreferrer">Quero aderir à TIMI <ArrowRight size={17}/></a>
        <div className="timi-sales-public-features">
          <div><Bike size={22}/><b>Bicicletas elétricas</b><span>Soluções de mobilidade</span></div>
          <div><Users size={22}/><b>Modelo de parceria</b><span>Informação e acompanhamento</span></div>
        </div>
      </section>
      <section className="timi-sales-public-body">
        <div><span>CONHECE A TIMI</span><h2>Uma proposta que merece ser conhecida.</h2><p>A TIMI apresenta equipamentos de mobilidade elétrica e um programa de parceria. Fala comigo para conheceres os produtos, os níveis de participação e as condições aplicáveis.</p></div>
        <div className="timi-sales-public-steps"><div><b>01</b><span>Conhece os equipamentos</span></div><div><b>02</b><span>Percebe o modelo de parceria</span></div><div><b>03</b><span>Analisa as condições oficiais</span></div></div>
        <div className="timi-sales-public-rep">
          <div className="timi-sales-public-avatar">{photo ? <img src={photo} alt={profile.name}/> : initials}</div>
          <div><small>O TEU REPRESENTANTE</small><h2>{profile.name}</h2>{profile.city && <span>{profile.city}</span>}</div>
          {whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar comigo <ArrowRight size={16}/></a>}
        </div>
        <a className="timi-sales-register timi-sales-register-bottom" href={TIMI_REGISTER_URL} target="_blank" rel="noreferrer">Fazer inscrição oficial na TIMI <ArrowRight size={17}/></a>
        <p className="timi-sales-public-disclaimer">A informação sobre preços, rendimentos, recompensas e condições depende da documentação oficial e das regras em vigor. Não existem rendimentos garantidos. Confirma sempre todos os detalhes antes de tomares uma decisão.</p>
      </section>
      <footer className="timi-sales-public-footer">Página criada com TIMI Pages · Ferramenta independente.</footer>
    </main>
  );
}
