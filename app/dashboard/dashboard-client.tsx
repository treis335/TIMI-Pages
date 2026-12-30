"use client";

import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Copy, ExternalLink, ImagePlus, LoaderCircle, LogOut, Save, Trash2 } from "lucide-react";

type Profile = {
  id: string; slug: string; name: string; bio: string; whatsapp: string; city: string | null;
  photo_url: string | null; headline: string | null; about_title: string; about_text: string;
  cta_label: string; contact_text: string; active: boolean; expires_at: string;
};
type EditableField = "name" | "bio" | "whatsapp" | "city" | "headline" | "about_title" | "about_text" | "cta_label" | "contact_text";
type Lead = {
  id: string; name: string; email: string; whatsapp: string | null; message: string | null;
  status: "new" | "contacted" | "qualified" | "not_interested"; created_at: string;
};

const fieldStyle = { width: "100%", minWidth: 0, padding: "13px 14px", borderRadius: 10, border: "1px solid #344238", background: "#080d0c", color: "#f2f6f3", font: "inherit", outline: "none" } as const;
const labelStyle = { display: "grid", gap: 7, color: "#c4d1c7", fontSize: 12, fontWeight: 650 } as const;

export default function DashboardClient() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  async function load() {
    setLoading(true); setError("");
    try {
      const [profileResponse, leadsResponse] = await Promise.all([
        fetch("/api/account/profile", { cache: "no-store" }),
        fetch("/api/account/leads", { cache: "no-store" }),
      ]);
      const profileData = await profileResponse.json();
      if (!profileResponse.ok) throw new Error(profileData.error || "Não foi possível carregar a tua página.");
      setProfile(profileData.profile);
      if (leadsResponse.ok) {
        const leadsData = await leadsResponse.json();
        setLeads(Array.isArray(leadsData.leads) ? leadsData.leads : []);
      } else setLeads([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível carregar o teu espaço.");
    } finally { setLoading(false); }
  }

  useEffect(() => { void load(); }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile) return;
    setSaving(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/account/profile", {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(profile),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível guardar a página.");
      setProfile(result.profile); setNotice("Alterações guardadas.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível guardar a página.");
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
    } catch { setError("Não foi possível copiar o link neste dispositivo."); }
  }

  async function logout() {
    await fetch("/api/account/logout", { method: "POST" });
    window.location.assign("/entrar");
  }

  async function updateLead(id: string, status: Lead["status"]) {
    const response = await fetch("/api/account/leads", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    const result = await response.json();
    if (!response.ok) { setError(result.error || "Não foi possível atualizar o contacto."); return; }
    setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, status } : lead));
  }

  async function deleteLead(id: string) {
    if (!window.confirm("Apagar este contacto?")) return;
    const response = await fetch("/api/account/leads", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    const result = await response.json();
    if (!response.ok) { setError(result.error || "Não foi possível apagar o contacto."); return; }
    setLeads((current) => current.filter((lead) => lead.id !== id));
  }

  const update = (key: EditableField, value: string) => setProfile((current) => current ? { ...current, [key]: value } : current);

  if (loading) return <div className="account-loading"><LoaderCircle className="spin" size={24}/> A carregar o teu espaço…</div>;
  if (!profile) return <section className="account-dashboard"><h1>Não foi possível abrir a tua página.</h1><p>{error || "Tenta novamente."}</p><button className="button button-primary" onClick={() => void load()}>Tentar novamente</button></section>;

  return <section className="account-dashboard" style={{ width: "min(1100px, calc(100% - 32px))", margin: "36px auto 48px" }}>
    <div className="account-dashboard-top" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
      <div><span className="account-eyebrow">O TEU ESPAÇO</span><h1 style={{ margin: "8px 0" }}>A tua landing page.</h1><p>Personaliza a página e partilha o teu link. A TIMI Pages disponibiliza apenas a ferramenta.</p></div>
      <button className="account-logout" onClick={logout}><LogOut size={15}/> Terminar sessão</button>
    </div>

    <div className="account-profile-link" style={{ margin: "22px 0" }}>
      <div><span>O TEU LINK PÚBLICO</span><b>/{profile.slug}</b></div>
      <div className="account-link-actions"><button type="button" onClick={() => void copyLink()}><Copy size={15}/>{copied ? "Copiado" : "Copiar link"}</button><Link href={"/p/" + profile.slug} target="_blank"><ExternalLink size={15}/> Ver página</Link></div>
    </div>

    {error && <div className="account-alert" role="alert">{error}</div>}
    {notice && <div className="account-alert" role="status">{notice}</div>}

    <form onSubmit={save} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,360px),1fr))", gap: 18 }}>
      <section style={{ padding: 22, border: "1px solid #26352c", borderRadius: 14, background: "#101814", display: "grid", gap: 14, alignContent: "start" }}>
        <div><span className="account-eyebrow">MODELO 02</span><h2 style={{ margin: "6px 0" }}>Landing page para representantes TIMI</h2><p style={{ color: "#9aa9a1", fontSize: 12, lineHeight: 1.6 }}>Um único modelo. Personaliza os teus conteúdos, sem escolher entre temas ou variantes.</p></div>
        <label style={labelStyle}>Nome apresentado<input style={fieldStyle} value={profile.name} maxLength={80} onChange={(e) => update("name", e.target.value)}/></label>
        <label style={labelStyle}>Frase de destaque<input style={fieldStyle} value={profile.headline || ""} maxLength={90} onChange={(e) => update("headline", e.target.value)}/></label>
        <label style={labelStyle}>Apresentação<textarea style={fieldStyle} rows={4} value={profile.bio} maxLength={500} onChange={(e) => update("bio", e.target.value)}/></label>
        <label style={labelStyle}>Localidade<input style={fieldStyle} value={profile.city || ""} maxLength={80} onChange={(e) => update("city", e.target.value)}/></label>
        <label style={labelStyle}>WhatsApp (opcional)<input style={fieldStyle} value={profile.whatsapp || ""} maxLength={30} onChange={(e) => update("whatsapp", e.target.value)} placeholder="+351 9xx xxx xxx"/></label>
        <label style={labelStyle}>Fotografia<input type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading} onChange={uploadPhoto}/></label>
        {uploading && <small style={{ color: "#a8f36b" }}><ImagePlus size={14} style={{ verticalAlign: "middle" }}/> A carregar fotografia…</small>}
        {profile.photo_url && <img src={profile.photo_url} alt="Fotografia da página" style={{ width: 110, height: 110, borderRadius: 14, objectFit: "cover" }}/>}
        <label style={labelStyle}>Título da secção sobre ti<input style={fieldStyle} value={profile.about_title} maxLength={120} onChange={(e) => update("about_title", e.target.value)}/></label>
        <label style={labelStyle}>Texto sobre ti<textarea style={fieldStyle} rows={4} value={profile.about_text} maxLength={1000} onChange={(e) => update("about_text", e.target.value)}/></label>
        <label style={labelStyle}>Texto do botão<input style={fieldStyle} value={profile.cta_label} maxLength={40} onChange={(e) => update("cta_label", e.target.value)}/></label>
        <label style={labelStyle}>Texto de contacto<textarea style={fieldStyle} rows={3} value={profile.contact_text} maxLength={300} onChange={(e) => update("contact_text", e.target.value)}/></label>
        <button className="button button-primary" disabled={saving} style={{ justifyContent: "center", minHeight: 48 }}><Save size={16}/>{saving ? "A guardar…" : "Guardar alterações"}</button>
      </section>

      <section style={{ padding: 22, border: "1px solid #26352c", borderRadius: 14, background: "#101814", alignSelf: "start" }}>
        <span className="account-eyebrow">CONTACTOS RECEBIDOS</span><h2 style={{ margin: "6px 0 16px" }}>{leads.length} contactos</h2>
        {leads.length === 0 ? <p style={{ color: "#9aa9a1", fontSize: 13, lineHeight: 1.7 }}>Os contactos enviados através da tua página aparecem aqui. A TIMI Pages não verifica a informação enviada.</p> :
          <div style={{ display: "grid", gap: 10 }}>
            {leads.map((lead) => <article key={lead.id} style={{ padding: 14, border: "1px solid #26352c", borderRadius: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                <div><b>{lead.name}</b><p style={{ margin: "4px 0", color: "#aebbb2", fontSize: 12 }}>{lead.email}{lead.whatsapp ? " · " + lead.whatsapp : ""}</p><small style={{ color: "#829087" }}>{new Date(lead.created_at).toLocaleDateString("pt-PT")}</small></div>
                <button type="button" aria-label="Apagar contacto" onClick={() => void deleteLead(lead.id)} style={{ border: 0, background: "transparent", color: "#ffb4a9", cursor: "pointer" }}><Trash2 size={16}/></button>
              </div>
              {lead.message && <p style={{ color: "#c4d1c7", fontSize: 12, lineHeight: 1.6 }}>{lead.message}</p>}
              <select aria-label="Estado do contacto" value={lead.status} onChange={(e) => void updateLead(lead.id, e.target.value as Lead["status"])} style={{ ...fieldStyle, marginTop: 8 }}>
                <option value="new">Novo</option><option value="contacted">Contactado</option><option value="qualified">Interessado</option><option value="not_interested">Sem interesse</option>
              </select>
            </article>)}
          </div>}
      </section>
    </form>
  </section>;
}
