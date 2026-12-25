import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle, Zap, Globe2 } from "lucide-react";

type Profile = {
  name: string;
  slug: string;
  role: string;
  headline: string;
  bio: string;
  initials: string;
  city: string;
  intro: string;
};

const profiles: Record<string, Profile> = {
  "alex-exemplo": {
    name: "Alex",
    slug: "alex-exemplo",
    role: "PROMOTOR INDEPENDENTE",
    headline: "Olá, sou o Alex.",
    bio: "Gosto de conhecer pessoas e partilhar soluções e projetos que possam ser interessantes para o dia a dia.",
    initials: "A",
    city: "Perfil de demonstração",
    intro: "Conhece a proposta e coloca as tuas questões.",
  },
};

export function generateStaticParams() {
  return Object.keys(profiles).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = profiles[slug];
  if (!profile) return { title: "Página não encontrada | TIMI Pages" };
  return {
    title: `${profile.name} — Página pessoal`,
    description: profile.bio,
  };
}

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = profiles[slug];
  if (!profile) notFound();

  return (
    <main className="public-profile-page">
      <header className="public-profile-nav">
        <Link href="/" className="brand">
          <span className="brand-mark">t<span>.</span></span>
          <span>TIMI <b>Pages</b></span>
        </Link>
        <Link href="/demo" className="back-link"><ArrowLeft size={16} /> Ver demonstração</Link>
      </header>

      <section className="public-profile-card">
        <div className="public-profile-cover">
          <span className="public-profile-orbit public-profile-orbit-one" />
          <span className="public-profile-orbit public-profile-orbit-two" />
          <span className="public-profile-demo-label">EXEMPLO ILUSTRATIVO</span>
        </div>
        <div className="public-profile-content">
          <div className="public-profile-avatar">{profile.initials}</div>
          <div className="profile-tag">{profile.role}</div>
          <h1>{profile.headline}</h1>
          <p className="public-profile-bio">{profile.bio}</p>

          <div className="public-profile-location"><Globe2 size={15} /> {profile.city}</div>
          <div className="public-profile-divider" />

          <div className="public-profile-info">
            <span className="feature-icon"><Zap size={18} /></span>
            <div><b>Conhece a proposta</b><small>{profile.intro}</small></div>
            <ArrowRight size={17} />
          </div>
          <div className="public-profile-info">
            <span className="feature-icon"><MessageCircle size={18} /></span>
            <div><b>Fala com o promotor</b><small>Os contactos serão apresentados nesta área.</small></div>
            <ArrowRight size={17} />
          </div>

          <div className="public-profile-disabled-cta">Contactos a configurar pelo promotor</div>
          <p className="public-profile-disclaimer">
            Perfil de exemplo com dados fictícios. TIMI Pages é um serviço independente e não representa o site oficial da TIMI. A informação sobre produtos e programas deve ser confirmada nos canais oficiais.
          </p>
        </div>
      </section>
      <footer className="public-profile-footer">
        <span>Uma página criada com</span>
        <Link href="/">TIMI Pages</Link>
      </footer>
    </main>
  );
}
