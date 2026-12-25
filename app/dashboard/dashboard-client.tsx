"use client";

import { type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, ExternalLink, LoaderCircle, LogOut, Save } from "lucide-react";

type Profile = {
  id: string; order_id: string; slug: string; name: string; bio: string; whatsapp: string;
  city: string | null; photo_url: string | null; active: boolean; expires_at: string;
};
type Stats = { directReferrals: number; pendingCents: number; availableCents: number; paidCents: number };

export default function DashboardClient() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const response = await fetch("/api/account/profile", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível carregar a conta.");
      setProfile(result.profile);
      setStats(result.stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile) return;
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      const response = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profile.name, bio: profile.bio, whatsapp: profile.whatsapp,
          city: profile.city || "", photo_url: profile.photo_url || "",
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível guardar.");
      setProfile(result.profile);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro.");
    } finally {
      setSaving(false);
    }
  }

  async function copyLink() {
    if (!profile) return;
    const url = new URL(`/p/${profile.slug}`, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Não foi possível copiar o link neste dispositivo.");
    }
  }

  async function logout() {
    await fetch("/api/account/logout", { method: "POST" });
    window.location.href = "/entrar";
  }

  if (loading) return <div className="account-loading"><LoaderCircle className="spin" size={24}/> A carregar o teu espaço…</div>;

  if (!profile) return <section className="account-dashboard">
    <div className="account-dashboard-heading"><span className="account-eyebrow">A TUA CONTA</span><h1>A tua página ainda não está ativa.</h1><p>Entra com o email que usaste no pedido. Quando a equipa ativar a tua página, ela aparecerá automaticamente aqui.</p></div>
    {error && <div className="account-alert">{error}</div>}
    <div className="account-empty-actions"><button className="button button-primary" onClick={() => void load()}>Voltar a verificar <ArrowRight size={16}/></button><button className="account-logout" onClick={logout}><LogOut size={15}/> Terminar sessão</button></div>
  </section>;

  const expiry = new Date(profile.expires_at);
  const date = expiry.toLocaleDateString("pt-PT", { day: "2-digit", month: "long", year: "numeric" });
  const money = (cents: number) => new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(cents / 100);

  return <section className="account-dashboard">
    <div className="account-dashboard-top"><div><span className="account-eyebrow">O TEU ESPAÇO</span><h1>Olá, {profile.name.split(" ")[0]}.</h1><p>Gere a tua página e acompanha as tuas recomendações.</p></div><button className="account-logout" onClick={logout}><LogOut size={15}/> Sair</button></div>
    <div className="account-profile-link"><div><span>O TEU LINK PESSOAL</span><b>/{profile.slug}</b></div><div className="account-link-actions"><button onClick={copyLink}><Copy size={15}/>{copied ? "Copiado" : "Copiar"}</button><Link href={`/p/${profile.slug}`} target="_blank"><ExternalLink size={15}/>Ver página</Link></div></div>
    <div className="account-stats">
      <article><span>RECOMENDAÇÕES DIRETAS</span><strong>{stats?.directReferrals ?? 0}</strong><small>Pedidos associados ao teu link</small></article>
      <article><span>SALDO PENDENTE</span><strong>{money(stats?.pendingCents ?? 0)}</strong><small>Período de validação de 14 dias</small></article>
      <article><span>SALDO DISPONÍVEL</span><strong>{money(stats?.availableCents ?? 0)}</strong><small>Levantamentos ainda não disponíveis</small></article>
    </div>
    <div className="account-editor">
      <div className="account-editor-heading"><div><span className="account-eyebrow">A TUA PÁGINA</span><h2>Os teus dados</h2></div><span className={profile.active && expiry.getTime() > Date.now() ? "account-status active" : "account-status"}>{profile.active && expiry.getTime() > Date.now() ? "Ativa" : "Expirada"}</span></div>
      <p className="account-expiry">Válida até {date}</p>
      <form className="account-form account-edit-form" onSubmit={save}>
        <label htmlFor="profile-name">Nome apresentado</label><input id="profile-name" required maxLength={80} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })}/>
        <label htmlFor="profile-bio">Apresentação</label><textarea id="profile-bio" required maxLength={500} rows={4} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}/>
        <label htmlFor="profile-whatsapp">WhatsApp</label><input id="profile-whatsapp" required maxLength={30} value={profile.whatsapp} onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}/>
        <label htmlFor="profile-city">Localidade</label><input id="profile-city" maxLength={80} value={profile.city || ""} onChange={(e) => setProfile({ ...profile, city: e.target.value })}/>
        <label htmlFor="profile-photo">Fotografia (link HTTPS opcional)</label><input id="profile-photo" type="url" maxLength={500} value={profile.photo_url || ""} onChange={(e) => setProfile({ ...profile, photo_url: e.target.value })} placeholder="https://…"/>
        {error && <div className="account-alert">{error}</div>}
        {saved && <div className="account-success"><Check size={16}/> Alterações guardadas.</div>}
        <button className="button button-primary" type="submit" disabled={saving}>{saving ? <LoaderCircle className="spin" size={17}/> : <Save size={17}/>} Guardar alterações</button>
      </form>
    </div>
    <p className="account-reward-note">As recompensas só são criadas após uma compra paga e validada. Neste modo de teste, não existem pagamentos nem comissões reais.</p>
  </section>;
}
