"use client";

import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Copy, ExternalLink, ImagePlus, LoaderCircle, LogOut, Save } from "lucide-react";

type Profile = {
  id: string; slug: string; name: string; bio: string; whatsapp: string; city: string | null;
  photo_url: string | null; headline: string | null; about_title: string; about_text: string;
  cta_label: string; contact_text: string; active: boolean; expires_at: string;
};

const inputStyle = { width: "100%", minWidth: 0, padding: "14px 15px", borderRadius: 12, border: "1px solid #344238", background: "#080d0c", color: "#f2f6f3", font: "inherit", outline: "none" } as const;
const labelStyle = { display: "grid", gap: 8, color: "#c4d1c7", fontSize: 13, fontWeight: 600 } as const;

export default function DashboardClient() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  async function load() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/account/profile", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível carregar a tua página.");
      setProfile(result.profile);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível carregar a tua página.");
    } finally { setLoading(false); }
  }

  useEffect(() => { void load(); }, []);

  function update(key: "name" | "headline" | "bio" | "whatsapp", value: string) {
    setProfile((current) => current ? { ...current, [key]: value } : current);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile) return;
    setSaving(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/account/profile", {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(profile),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível guardar.");
      setProfile(result.profile); setNotice("Página guardada.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível guardar.");
    } finally { setSaving(false); }
  }

  async function uploadPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; event.target.value = "";
    if (!file || !profile) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 4 * 1024 * 1024) {
      setError("Escolhe uma imagem JPG, PNG ou WebP até 4 MB."); return;
    }
    setUploading(true); setError(""); setNotice("");
    try {
      const form = new FormData(); form.set("photo", file);
      const response = await fetch("/api/account/profile/photo", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível carregar a fotografia.");
      setProfile({ ...profile, photo_url: result.photo_url }); setNotice("Fotografia atualizada.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível carregar a fotografia.");
    } finally { setUploading(false); }
  }

  async function copyLink() {
    if (!profile) return;
    try {
      await navigator.clipboard.writeText(new URL("/p/" + profile.slug, window.location.origin).toString());
      setCopied(true); window.setTimeout(() => setCopied(false), 1800);
    } catch { setError("Não foi possível copiar o link."); }
  }

  async function logout() {
    await fetch("/api/account/logout", { method: "POST" });
    window.location.assign("/entrar");
  }

  if (loading) return <div className="account-loading"><LoaderCircle className="spin" size={24}/> A abrir a tua página…</div>;
  if (!profile) return <section className="account-dashboard"><h1>Não foi possível abrir a tua página.</h1><p>{error || "Tenta novamente."}</p><button className="button button-primary" onClick={() => void load()}>Tentar novamente</button></section>;

  return (
    <section className="account-dashboard" style={{ width: "min(760px, calc(100% - 32px))", margin: "36px auto 48px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
        <div><span className="account-eyebrow">A TUA PÁGINA</span><h1 style={{ margin: "8px 0" }}>Edita e publica.</h1><p style={{ color: "#9aa9a1" }}>Só precisas de preencher o essencial.</p></div>
        <button className="account-logout" onClick={logout}><LogOut size={15}/> Sair</button>
      </div>

      <div className="account-profile-link" style={{ margin: "22px 0" }}>
        <div><span>O TEU LINK</span><b>/{profile.slug}</b></div>
        <div className="account-link-actions"><button type="button" onClick={() => void copyLink()}><Copy size={15}/>{copied ? "Copiado" : "Copiar"}</button><Link href={"/p/" + profile.slug} target="_blank"><ExternalLink size={15}/> Ver página</Link></div>
      </div>

      {error && <div className="account-alert" role="alert">{error}</div>}
      {notice && <div className="account-alert" role="status">{notice}</div>}

      <form onSubmit={save} style={{ display: "grid", gap: 16, padding: 22, border: "1px solid #26352c", borderRadius: 16, background: "#101814" }}>
        <label style={labelStyle}>O teu nome<input style={inputStyle} value={profile.name} maxLength={80} onChange={(e) => update("name", e.target.value)} placeholder="O teu nome"/></label>
        <label style={labelStyle}>Frase de apresentação<input style={inputStyle} value={profile.headline || ""} maxLength={90} onChange={(e) => update("headline", e.target.value)} placeholder="Uma frase curta sobre ti"/></label>
        <label style={labelStyle}>Sobre ti<textarea style={inputStyle} rows={5} value={profile.bio} maxLength={500} onChange={(e) => update("bio", e.target.value)} placeholder="Apresenta-te em poucas palavras."/></label>
        <label style={labelStyle}>WhatsApp (opcional)<input style={inputStyle} value={profile.whatsapp || ""} maxLength={30} onChange={(e) => update("whatsapp", e.target.value)} placeholder="+351 9xx xxx xxx"/></label>
        <label style={labelStyle}>Fotografia
          <input type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading} onChange={uploadPhoto}/>
        </label>
        {uploading && <small style={{ color: "#a8f36b" }}><ImagePlus size={14} style={{ verticalAlign: "middle" }}/> A carregar fotografia…</small>}
        {profile.photo_url && <img src={profile.photo_url} alt="A tua fotografia" style={{ width: 112, height: 112, borderRadius: 16, objectFit: "cover" }}/>}
        <button className="button button-primary" disabled={saving} style={{ justifyContent: "center", minHeight: 50, marginTop: 6 }}><Save size={16}/>{saving ? "A guardar…" : "Guardar página"}</button>
      </form>
    </section>
  );
}
