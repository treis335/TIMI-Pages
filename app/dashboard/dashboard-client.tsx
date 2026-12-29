"use client";

import { type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, ExternalLink, LoaderCircle, LogOut, Save, Users, Mail, MessageCircle, Trash2 } from "lucide-react";

type Profile = {
  id: string; order_id: string; slug: string; name: string; bio: string; whatsapp: string;
  city: string | null; photo_url: string | null; website_theme: "signature" | "editorial" | "minimal" | "studio" | "horizon" | "atelier"; website_layout: "split" | "portrait-left" | "centered"; headline: string | null; about_title: string; about_text: string; cta_label: string; contact_text: string; active: boolean; expires_at: string;
};
type Stats = { directReferrals: number; pendingCents: number; availableCents: number; paidCents: number; level1PendingCents: number; level1AvailableCents: number; level2PendingCents: number; level2AvailableCents: number };
type TeamMember = { id: string; name: string; slug: string | null; photo_url: string | null; status: string; created_at: string; active: boolean; paid: boolean };
type TeamSummary = { totalOrders: number; confirmedSales: number; pendingOrders: number; activePages: number; truncated: boolean; secondLevelTotal: number; secondLevelSales: number; secondLevelPending: number; secondLevelActivePages: number; secondLevelTruncated: boolean };
type Announcement = { id: string; title: string; body: string; category: "product" | "update" | "campaign" | "news"; published_at: string };
type Lead = {
  id: string; name: string; email: string; whatsapp: string | null; message: string | null;
  status: "new" | "contacted" | "qualified" | "not_interested"; created_at: string;
};

const statusLabels: Record<Lead["status"], string> = {
  new: "Novo contacto", contacted: "Contactado", qualified: "Interessado", not_interested: "Sem interesse",
};

export default function DashboardClient() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [secondLevelTeam, setSecondLevelTeam] = useState<TeamMember[]>([]);
  const [teamSummary, setTeamSummary] = useState<TeamSummary | null>(null);
  const [teamLoading, setTeamLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [photoMessage, setPhotoMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [copiedLeadId, setCopiedLeadId] = useState("");
  const [updatingLead, setUpdatingLead] = useState("");
  const [deletingLead, setDeletingLead] = useState("");
  const [leadSearch, setLeadSearch] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState("all");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/account/profile", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível carregar a conta.");
      setProfile(result.profile);
      setStats(result.stats);
      if (result.profile) {
        const announcementsResponse = await fetch("/api/account/announcements", { cache: "no-store" });
        const announcementsResult = await announcementsResponse.json();
        if (!announcementsResponse.ok) throw new Error(announcementsResult.error || "Não foi possível carregar as novidades.");
        setAnnouncements(Array.isArray(announcementsResult.announcements) ? announcementsResult.announcements : []);
      } else setAnnouncements([]);
      if (result.profile) {
        setTeamLoading(true);
        const teamResponse = await fetch("/api/account/team", { cache: "no-store" });
        const teamResult = await teamResponse.json();
        if (!teamResponse.ok) throw new Error(teamResult.error || "Não foi possível carregar a equipa.");
        setTeam(Array.isArray(teamResult.members) ? teamResult.members : []);
        setSecondLevelTeam(Array.isArray(teamResult.secondLevelMembers) ? teamResult.secondLevelMembers : []);
        setTeamSummary(teamResult.summary || null);
        setTeamLoading(false);
      } else { setTeam([]); setSecondLevelTeam([]); setTeamSummary(null); }
      if (result.profile) {
        const leadResponse = await fetch("/api/account/leads", { cache: "no-store" });
        const leadResult = await leadResponse.json();
        if (!leadResponse.ok) throw new Error(leadResult.error || "Não foi possível carregar os contactos.");
        setLeads(Array.isArray(leadResult.leads) ? leadResult.leads : []);
      } else setLeads([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro.");
    } finally { setLoading(false); }
  }

  useEffect(() => { void load(); }, []);

  async function uploadPhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !profile) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Escolhe uma imagem JPG, PNG ou WebP.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError("A imagem não pode ultrapassar 4 MB.");
      return;
    }
    setUploadingPhoto(true);
    setError("");
    setPhotoMessage("");
    try {
      const form = new FormData();
      form.set("photo", file);
      const response = await fetch("/api/account/profile/photo", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível carregar a fotografia.");
      setProfile((current) => current ? { ...current, photo_url: result.photo_url } : current);
      setPhotoMessage("Fotografia atualizada. Guarda as restantes alterações se necessário.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro ao carregar a fotografia.");
    } finally { setUploadingPhoto(false); }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile) return;
    setSaving(true); setSaved(false); setError("");
    try {
      const response = await fetch("/api/account/profile", {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: profile.name, bio: profile.bio, whatsapp: profile.whatsapp, city: profile.city || "", photo_url: profile.photo_url || "", website_theme: profile.website_theme || "signature", website_layout: profile.website_layout || "split", headline: profile.headline || "", about_title: profile.about_title || "Vamos falar sobre o que pode fazer sentido para ti.", about_text: profile.about_text || "Esta é a minha página pessoal. Aqui podes conhecer-me e falar comigo diretamente.", cta_label: profile.cta_label || "Fala comigo", contact_text: profile.contact_text || "Envia-me uma mensagem. Terei todo o gosto em conversar contigo e esclarecer as tuas questões." }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível guardar.");
      setProfile(result.profile); setSaved(true);
    } catch (err) { setError(err instanceof Error ? err.message : "Ocorreu um erro."); }
    finally { setSaving(false); }
  }

  function followUpMessage(lead: Lead) {
    return `Olá ${lead.name}, obrigado pelo teu pedido de informação através da minha página. Sou ${profile?.name} e estou disponível para esclarecer as tuas questões. Quando te dá mais jeito conversarmos?`;
  }

  async function copyFollowUp(lead: Lead) {
    try {
      await navigator.clipboard.writeText(followUpMessage(lead));
      setCopiedLeadId(lead.id);
      window.setTimeout(() => setCopiedLeadId(""), 2000);
    } catch { setError("Não foi possível copiar a mensagem neste dispositivo."); }
  }

  async function deleteLead(lead: Lead) {
    if (!window.confirm("Apagar definitivamente o contacto de " + lead.name + "?")) return;
    setDeletingLead(lead.id); setError("");
    try {
      const response = await fetch("/api/account/leads", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: lead.id }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível apagar o contacto.");
      setLeads((current) => current.filter((item) => item.id !== lead.id));
    } catch (err) { setError(err instanceof Error ? err.message : "Ocorreu um erro."); }
    finally { setDeletingLead(""); }
  }

  async function updateLead(id: string, status: Lead["status"]) {
    setUpdatingLead(id); setError("");
    try {
      const response = await fetch("/api/account/leads", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível atualizar o contacto.");
      setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, status: result.lead.status } : lead));
    } catch (err) { setError(err instanceof Error ? err.message : "Ocorreu um erro."); }
    finally { setUpdatingLead(""); }
  }

  async function copyLink() {
    if (!profile) return;
    const url = new URL("/p/" + profile.slug, window.location.origin).toString();
    try { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 2000); }
    catch { setError("Não foi possível copiar o link neste dispositivo."); }
  }

  async function logout() {
    await fetch("/api/account/logout", { method: "POST" });
    window.location.href = "/entrar";
  }

  if (loading) return <div className="account-loading"><LoaderCircle className="spin" size={24}/> A carregar o teu espaço…</div>;
  if (!profile) return <section className="account-dashboard timi-representative-dashboard">
    <div className="account-dashboard-heading"><span className="account-eyebrow">A TUA CONTA</span><h1>A tua página ainda não está ativa.</h1><p>Entra com o email que usaste no pedido. Quando a equipa ativar a tua página, ela aparecerá automaticamente aqui.</p></div>
    {error && <div className="account-alert">{error}</div>}
    <div className="account-empty-actions"><button className="button button-primary" onClick={() => void load()}>Voltar a verificar <ArrowRight size={16}/></button><button className="account-logout" onClick={logout}><LogOut size={15}/> Terminar sessão</button></div>
  </section>;

  const expiry = new Date(profile.expires_at);
  const date = expiry.toLocaleDateString("pt-PT", { day: "2-digit", month: "long", year: "numeric" });
  const money = (cents: number) => new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(cents / 100);
  const newLeads = leads.filter((lead) => lead.status === "new").length;
  const term = leadSearch.trim().toLocaleLowerCase("pt-PT");
  const filteredLeads = leads.filter((lead) => {
    const matchesStatus = leadStatusFilter === "all" || lead.status === leadStatusFilter;
    const searchable = [lead.name, lead.email, lead.whatsapp || "", lead.message || ""].join(" ").toLocaleLowerCase("pt-PT");
    return matchesStatus && (!term || searchable.includes(term));
  });

  function exportLeads() {
    const quote = (value: string) => String.fromCharCode(34) + value.replace(/"/g, String.fromCharCode(34, 34)) + String.fromCharCode(34);
    const rows = [["Nome", "Email", "WhatsApp", "Mensagem", "Estado", "Data"], ...filteredLeads.map((lead) => [lead.name, lead.email, lead.whatsapp || "", lead.message || "", statusLabels[lead.status], new Date(lead.created_at).toLocaleString("pt-PT")])];
    const csv = "\uFEFF" + rows.map((row) => row.map(quote).join(";")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = "timi-contactos-" + new Date().toISOString().slice(0, 10) + ".csv"; anchor.click();
    URL.revokeObjectURL(url);
  }

  return <section className="account-dashboard">
    <div className="account-dashboard-top"><div><span className="account-eyebrow">O TEU ESPAÇO</span><h1>Olá, {profile.name.split(" ")[0]}.</h1><p>Gere a tua página e acompanha os contactos que chegam até ti.</p></div><button className="account-logout" onClick={logout}><LogOut size={15}/> Sair</button></div>
    <div className="account-profile-link"><div><span>O TEU LINK PESSOAL</span><b>/{profile.slug}</b></div><div className="account-link-actions"><button onClick={copyLink}><Copy size={15}/>{copied ? "Copiado" : "Copiar"}</button><Link href={"/p/" + profile.slug} target="_blank"><ExternalLink size={15}/>Ver página</Link></div></div>
    <div className="account-stats">
      <article><span>CONTACTOS RECEBIDOS</span><strong>{leads.length}</strong><small>{newLeads} por acompanhar</small></article>
      <article><span>RECOMENDAÇÕES DIRETAS</span><strong>{stats?.directReferrals ?? 0}</strong><small>Pedidos associados ao teu link</small></article>
      <article><span>SALDO PENDENTE</span><strong>{money(stats?.pendingCents ?? 0)}</strong><small>Período de validação de 14 dias</small></article>
      <article><span>SALDO DISPONÍVEL</span><strong>{money(stats?.availableCents ?? 0)}</strong><small>Levantamentos ainda não disponíveis</small></article>
    </div>


    <section className="account-announcements">
      <div className="account-leads-heading"><div><span className="account-eyebrow">COMUNICAÇÃO DA TIMI PAGES</span><h2><MessageCircle size={19} style={{verticalAlign:"-3px",marginRight:8}}/>Novidades e atualizações</h2><p>Lançamentos, novos produtos, campanhas e informação importante para a equipa.</p></div><span className="account-status active">{announcements.length} publicações</span></div>
      {announcements.length === 0 ? <div className="account-leads-empty">Ainda não existem novidades publicadas. Quando houver anúncios, aparecem aqui.</div> :
        <div className="account-announcement-list">{announcements.map((item) => <article className="account-announcement" key={item.id}>
          <div className="account-announcement-meta"><span className={"account-announcement-tag " + item.category}>{({product:"NOVO PRODUTO",update:"ATUALIZAÇÃO",campaign:"CAMPANHA",news:"NOTÍCIA"})[item.category]}</span><time>{new Date(item.published_at).toLocaleDateString("pt-PT",{day:"2-digit",month:"long",year:"numeric"})}</time></div>
          <h3>{item.title}</h3><p>{item.body}</p>
        </article>)}</div>}
    </section>

    <div className="account-commission-levels">
      <article><span>COMISSÃO · NÍVEL 1 · 40%</span><strong>{money((stats?.level1PendingCents ?? 0) + (stats?.level1AvailableCents ?? 0))}</strong><small>{money(stats?.level1PendingCents ?? 0)} pendentes · {money(stats?.level1AvailableCents ?? 0)} disponíveis</small></article>
      <article><span>COMISSÃO · NÍVEL 2 · 10%</span><strong>{money((stats?.level2PendingCents ?? 0) + (stats?.level2AvailableCents ?? 0))}</strong><small>{money(stats?.level2PendingCents ?? 0)} pendentes · {money(stats?.level2AvailableCents ?? 0)} disponíveis</small></article>
    </div>

    <section className="account-leads account-team">
      <div className="account-leads-heading"><div><span className="account-eyebrow">REDE DE RECOMENDAÇÃO</span><h2><Users size={19} style={{verticalAlign:"-3px",marginRight:8}}/>A minha equipa</h2><p>Representantes que chegaram através do teu link pessoal.</p></div><span className="account-status active">{teamSummary?.totalOrders ?? team.length} diretos</span></div>
      <div className="account-team-summary">
        <article><span>PEDIDOS RECEBIDOS</span><strong>{teamSummary?.totalOrders ?? team.length}</strong><small>Pedidos associados ao teu link</small></article>
        <article><span>VENDAS CONFIRMADAS</span><strong>{teamSummary?.confirmedSales ?? team.filter((member) => member.paid).length}</strong><small>Com confirmação de pagamento registada</small></article>
        <article><span>PEDIDOS POR TRATAR</span><strong>{teamSummary?.pendingOrders ?? team.filter((member) => member.status === "request_received").length}</strong><small>Ainda sem pagamento confirmado</small></article>
        <article><span>{teamSummary?.truncated ? "PÁGINAS ATIVAS NA LISTA" : "PÁGINAS ATIVAS"}</span><strong>{teamSummary?.activePages ?? team.filter((member) => member.active).length}</strong><small>{teamSummary?.truncated ? "Entre os 500 pedidos mais recentes" : "Perfis atualmente ativos"}</small></article>
      </div>
      {teamSummary?.truncated && <p className="account-reward-note">A lista apresenta os 500 pedidos mais recentes; os totais incluem todos os pedidos associados.</p>}
      {teamLoading ? <div className="account-leads-empty">A carregar a equipa…</div> : team.length === 0 ? <div className="account-leads-empty">Ainda não tens recomendações associadas. Quando alguém enviar um pedido através do teu link, aparecerá aqui.</div> :
        <div className="account-team-list">{team.map((member) => <article className="account-team-member" key={member.id}>
          <div className="account-team-avatar">{member.photo_url ? <img src={member.photo_url} alt="" referrerPolicy="no-referrer"/> : member.name.trim().charAt(0).toUpperCase()}</div>
          <div className="account-team-member-main"><b>{member.name}</b><small>Registado em {new Date(member.created_at).toLocaleDateString("pt-PT")}</small>{member.slug && <Link href={"/p/" + member.slug} target="_blank">Ver página <ExternalLink size={12}/></Link>}</div>
          <span className={member.paid ? "account-status active" : "account-status"}>{member.paid ? "Venda confirmada" : member.status === "request_received" ? "Pedido recebido · por pagar" : member.status === "cancelled" ? "Pedido cancelado" : member.status === "expired" ? "Expirado" : "Sem pagamento confirmado"}</span>
        </article>)}</div>}
      <div className="account-second-level-heading"><div><span className="account-eyebrow">NÍVEL 2</span><h3>Equipa da tua equipa</h3><p>Representantes recomendados diretamente pelos teus convidados.</p></div><span className="account-status">{teamSummary?.secondLevelTotal ?? secondLevelTeam.length} indiretos</span></div>
      <div className="account-team-summary">
        <article><span>PEDIDOS NÍVEL 2</span><strong>{teamSummary?.secondLevelTotal ?? secondLevelTeam.length}</strong><small>Rede de segundo nível</small></article>
        <article><span>VENDAS CONFIRMADAS</span><strong>{teamSummary?.secondLevelSales ?? secondLevelTeam.filter((member) => member.paid).length}</strong><small>Pagamentos confirmados</small></article>
        <article><span>PEDIDOS POR TRATAR</span><strong>{teamSummary?.secondLevelPending ?? secondLevelTeam.filter((member) => member.status === "request_received").length}</strong><small>Ainda sem pagamento</small></article>
        <article><span>PÁGINAS ATIVAS</span><strong>{teamSummary?.secondLevelActivePages ?? secondLevelTeam.filter((member) => member.active).length}</strong><small>Perfis ativos</small></article>
      </div>
      {teamSummary?.secondLevelTruncated && <p className="account-reward-note">Os indicadores do nível 2 consideram os 500 diretos mais recentes e até 500 membros indiretos.</p>}
      {secondLevelTeam.length === 0 ? <div className="account-leads-empty">Ainda não existem representantes no segundo nível.</div> :
        <div className="account-team-list">{secondLevelTeam.map((member) => <article className="account-team-member" key={member.id}>
          <div className="account-team-avatar">{member.photo_url ? <img src={member.photo_url} alt="" referrerPolicy="no-referrer"/> : member.name.trim().charAt(0).toUpperCase()}</div>
          <div className="account-team-member-main"><b>{member.name}</b><small>Registado em {new Date(member.created_at).toLocaleDateString("pt-PT")}</small>{member.slug && <Link href={"/p/" + member.slug} target="_blank">Ver página <ExternalLink size={12}/></Link>}</div>
          <span className={member.paid ? "account-status active" : "account-status"}>{member.paid ? "Venda confirmada" : member.status === "request_received" ? "Pedido recebido · por pagar" : member.status === "cancelled" ? "Pedido cancelado" : member.status === "expired" ? "Expirado" : "Sem pagamento confirmado"}</span>
        </article>)}</div>}
      <p className="account-reward-note">As comissões são calculadas apenas sobre vendas pagas e confirmadas: 40% no nível 1 e 10% no nível 2. Cada venda pode gerar no máximo duas comissões.</p>
    </section>

    <section className="account-leads">
      <div className="account-leads-heading"><div><span className="account-eyebrow">A TUA CAIXA DE ENTRADA</span><h2><Users size={19} style={{verticalAlign:"-3px",marginRight:8}}/>Interessados</h2><p>Pedidos de informação enviados através da tua página pessoal.</p></div><span className="account-status active">{newLeads} novos</span></div>
      {leads.length === 0 ? <div className="account-leads-empty">Ainda não recebeste contactos.<br/>Partilha o teu link pessoal para começares a receber pedidos de informação.</div> : <>
        <div className="account-lead-toolbar">
          <input type="search" value={leadSearch} onChange={(event) => setLeadSearch(event.target.value)} placeholder="Pesquisar nome, email, telefone…" aria-label="Pesquisar contactos"/>
          <select value={leadStatusFilter} onChange={(event) => setLeadStatusFilter(event.target.value)} aria-label="Filtrar por estado"><option value="all">Todos os estados</option>{Object.entries(statusLabels).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select>
          <button type="button" onClick={exportLeads} disabled={filteredLeads.length === 0}>Exportar CSV ({filteredLeads.length})</button>
        </div>
        {filteredLeads.length === 0 ? <div className="account-leads-empty">Não existem contactos que correspondam à pesquisa.</div> :
        <div className="account-lead-list">{filteredLeads.map((lead) => <article className="account-lead" key={lead.id}>
          <div className="account-lead-main"><b>{lead.name}</b>
            <a href={"mailto:" + encodeURIComponent(lead.email)}><Mail size={12} style={{verticalAlign:"-2px",marginRight:4}}/>{lead.email}</a>
            {lead.whatsapp && <a href={"https://wa.me/" + lead.whatsapp.replace(/\D/g,"")} target="_blank" rel="noreferrer"><MessageCircle size={12} style={{verticalAlign:"-2px",marginRight:4}}/>{lead.whatsapp}</a>}
            {lead.message && <p>{lead.message}</p>}
            <div className="account-lead-meta">{new Date(lead.created_at).toLocaleString("pt-PT",{dateStyle:"medium",timeStyle:"short"})}</div>
            <div className="account-lead-actions">
              {lead.whatsapp && <a href={"https://wa.me/" + lead.whatsapp.replace(/\D/g,"") + "?text=" + encodeURIComponent(followUpMessage(lead))} target="_blank" rel="noreferrer"><MessageCircle size={13}/> WhatsApp</a>}
              <a href={"mailto:" + lead.email + "?subject=" + encodeURIComponent("O teu pedido de informação") + "&body=" + encodeURIComponent(followUpMessage(lead))}><Mail size={13}/> Email</a>
              <button type="button" onClick={() => void copyFollowUp(lead)}><Copy size={13}/> {copiedLeadId === lead.id ? "Copiado" : "Copiar mensagem"}</button>
              <button type="button" className="account-lead-delete" disabled={deletingLead === lead.id} onClick={() => void deleteLead(lead)}><Trash2 size={13}/> {deletingLead === lead.id ? "A apagar…" : "Apagar contacto"}</button>
            </div>
          </div>
          <select aria-label={"Estado do contacto de " + lead.name} value={lead.status} disabled={updatingLead === lead.id} onChange={(event) => void updateLead(lead.id, event.target.value as Lead["status"])}>{Object.entries(statusLabels).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select>
        </article>)}</div>}
      </>}
    </section>

    <div className="account-editor">
      <div className="account-editor-heading"><div><span className="account-eyebrow">A TUA PÁGINA</span><h2>Os teus dados</h2></div><span className={profile.active && expiry.getTime() > Date.now() ? "account-status active" : "account-status"}>{profile.active && expiry.getTime() > Date.now() ? "Ativa" : "Expirada"}</span></div>
      <p className="account-expiry">Válida até {date}</p>
      <div className="website-theme-picker">
        <span className="account-eyebrow">APARÊNCIA DO WEBSITE</span><h3>Escolhe o estilo da tua página</h3><p className="website-theme-intro">Seis identidades visuais diferentes. O conteúdo é teu; o design adapta-se à tua escolha.</p>
        <div className="website-theme-gallery">
          {([
            ["signature", "Signature", "Escuro, moderno e marcante"],["editorial", "Editorial", "Elegante e inspirado em revistas"],["minimal", "Minimal", "Claro, leve e direto"],["studio", "Studio", "Arrojado, gráfico e contemporâneo"],["horizon", "Horizon", "Luminoso, fresco e contemporâneo"],["atelier", "Atelier", "Orgânico, acolhedor e editorial"],
          ] as const).map(([value, title, description]) => (
            <button type="button" key={value} aria-pressed={profile.website_theme === value} className={profile.website_theme === value ? "website-template-card selected" : "website-template-card"} onClick={() => setProfile({ ...profile, website_theme: value })}>
              <span className={"website-template-shot shot-" + value}><span className="template-shot-nav"><i>t.</i><i/><i/></span><span className="template-shot-body"><span className="template-shot-kicker">APRESENTAÇÃO PESSOAL</span><b>{profile.name || "O teu nome"}</b><span className="template-shot-copy">{profile.bio || "A tua apresentação aparece aqui."}</span><span className="template-shot-button">{profile.cta_label || "Fala comigo"}</span></span><span className="template-shot-photo">{(profile.name || "T").trim().charAt(0).toUpperCase()}</span></span>
              <span className="website-template-meta"><b>{title}</b><small>{description}</small>{profile.website_theme === value && <span className="theme-selected"><Check size={13}/> Modelo selecionado</span>}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="website-layout-picker">
        <span className="account-eyebrow">COMPOSIÇÃO DA PÁGINA</span><h3>Escolhe a disposição do teu website</h3>
        <div className="website-layout-options">
          {([
            ["split", "Equilibrada", "Texto e fotografia lado a lado"],["portrait-left", "Fotografia primeiro", "Imagem à esquerda, apresentação à direita"],["centered", "Centrada", "Imagem em cima e texto ao centro"],
          ] as const).map(([value, title, description]) => (
            <button type="button" key={value} aria-pressed={profile.website_layout === value} className={profile.website_layout === value ? "website-layout-option selected" : "website-layout-option"} onClick={() => setProfile({ ...profile, website_layout: value })}>
              <span className={"layout-preview layout-" + value}><i/><b/><em/></span><span><b>{title}</b><small>{description}</small>{profile.website_layout === value && <span className="theme-selected"><Check size={13}/> Selecionado</span>}</span>
            </button>
          ))}
        </div>
      </div>
      <form className="account-form account-edit-form" onSubmit={save}>
        <label htmlFor="profile-name">Nome apresentado</label><input id="profile-name" required maxLength={80} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })}/>
        <label htmlFor="profile-headline">Frase curta acima do nome</label><input id="profile-headline" maxLength={90} value={profile.headline || ""} onChange={(e) => setProfile({ ...profile, headline: e.target.value })} placeholder="Ex.: Olá, sou"/>
        <label htmlFor="profile-bio">Apresentação curta</label><textarea id="profile-bio" required maxLength={500} rows={3} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}/>
        <div className="website-content-divider"><span>SECÇÃO SOBRE MIM</span><small>Personaliza o texto que aparece mais abaixo no website.</small></div>
        <label htmlFor="profile-about-title">Título da secção</label><input id="profile-about-title" required maxLength={120} value={profile.about_title || ""} onChange={(e) => setProfile({ ...profile, about_title: e.target.value })}/>
        <label htmlFor="profile-about-text">Texto da secção</label><textarea id="profile-about-text" required maxLength={1000} rows={5} value={profile.about_text || ""} onChange={(e) => setProfile({ ...profile, about_text: e.target.value })} placeholder="Conta a tua história e explica porque partilhas esta proposta."/>
        <label htmlFor="profile-cta-label">Texto do botão de contacto</label><input id="profile-cta-label" required maxLength={40} value={profile.cta_label || "Fala comigo"} onChange={(e) => setProfile({ ...profile, cta_label: e.target.value })}/>
        <label htmlFor="profile-contact-text">Texto da secção de contacto</label><textarea id="profile-contact-text" required maxLength={300} rows={3} value={profile.contact_text || ""} onChange={(e) => setProfile({ ...profile, contact_text: e.target.value })}/>
        <label htmlFor="profile-whatsapp">WhatsApp</label><input id="profile-whatsapp" required maxLength={30} value={profile.whatsapp} onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}/>
        <label htmlFor="profile-city">Localidade</label><input id="profile-city" maxLength={80} value={profile.city || ""} onChange={(e) => setProfile({ ...profile, city: e.target.value })}/>
        <div className="profile-photo-upload">
          <label htmlFor="profile-photo-file">Fotografia de perfil</label>
          <div className="profile-photo-row">
            <div className="profile-photo-preview">{profile.photo_url ? <img src={profile.photo_url} alt="Pré-visualização da fotografia atual" referrerPolicy="no-referrer"/> : <span>{profile.name.trim().charAt(0).toUpperCase()}</span>}</div>
            <div className="profile-photo-actions">
              <input id="profile-photo-file" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => void uploadPhoto(event)} disabled={uploadingPhoto}/>
              <small>JPG, PNG ou WebP · Máximo 4 MB. A imagem fica guardada na tua conta.</small>
              {uploadingPhoto && <span className="profile-photo-status"><LoaderCircle className="spin" size={14}/> A carregar fotografia…</span>}
              {photoMessage && <span className="profile-photo-success"><Check size={14}/> {photoMessage}</span>}
            </div>
          </div>
          <label htmlFor="profile-photo">Ou utiliza um link HTTPS</label><input id="profile-photo" type="url" maxLength={500} value={profile.photo_url || ""} onChange={(e) => setProfile({ ...profile, photo_url: e.target.value })} placeholder="https://…"/>
        </div>
        {error && <div className="account-alert">{error}</div>}
        {saved && <div className="account-success"><Check size={16}/> Alterações guardadas.</div>}
        <button className="button button-primary" type="submit" disabled={saving}>{saving ? <LoaderCircle className="spin" size={17}/> : <Save size={17}/>} Guardar alterações</button>
      </form>
    </div>
    <p className="account-reward-note">As recompensas só são criadas após uma compra paga e validada. Neste modo de teste, não existem pagamentos nem comissões reais.</p>
  </section>;
}
