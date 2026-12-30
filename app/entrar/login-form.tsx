"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

function normalizePhone(value: string) {
  const compact = value.trim().replace(/[\s().-]/g, "");
  if (/^9\d{8}$/.test(compact)) return "+351" + compact;
  if (/^00351\d{9}$/.test(compact)) return "+" + compact.slice(2);
  if (/^\+\d{8,15}$/.test(compact)) return compact;
  return "";
}

export default function LoginForm({ defaultMode = "login" }: { defaultMode?: "login" | "register" }) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">(defaultMode);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const normalized = normalizePhone(phone);
    if (!normalized) { setError("Introduz um número válido. Em Portugal, basta escrever os 9 dígitos."); return; }
    if (password.length < 8) { setError("A palavra-passe deve ter pelo menos 8 caracteres."); return; }
    if (mode === "register" && name.trim().length < 2) { setError("Indica o teu nome."); return; }
    setBusy(true);
    try {
      const response = await fetch("/api/account/auth", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: mode, phone: normalized, password, name: name.trim() }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível concluir o pedido.");
      router.replace("/dashboard"); router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível concluir o pedido.");
    } finally { setBusy(false); }
  }

  return <div className="account-form" style={{ display: "grid", gap: 14 }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: 4, borderRadius: 10, background: "#101814" }}>
      <button type="button" onClick={() => { setMode("login"); setError(""); }} aria-pressed={mode === "login"} style={{ padding: 12, border: 0, borderRadius: 8, background: mode === "login" ? "#a8f36b" : "transparent", color: mode === "login" ? "#10170e" : "#c4d1c7", fontWeight: 800 }}>Entrar</button>
      <button type="button" onClick={() => { setMode("register"); setError(""); }} aria-pressed={mode === "register"} style={{ padding: 12, border: 0, borderRadius: 8, background: mode === "register" ? "#a8f36b" : "transparent", color: mode === "register" ? "#10170e" : "#c4d1c7", fontWeight: 800 }}>Criar conta</button>
    </div>
    <form onSubmit={submit} style={{ display: "grid", gap: 11 }}>
      {mode === "register" && <label style={labelStyle}>O teu nome<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required placeholder="Nome" style={fieldStyle}/></label>}
      <label style={labelStyle}>Número de telemóvel<input value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" required placeholder="912 345 678" style={fieldStyle}/></label>
      <label style={labelStyle}>Palavra-passe<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required placeholder="Pelo menos 8 caracteres" style={fieldStyle}/></label>
      {error && <p role="alert" style={{ color: "#ffb4a9", fontSize: 12, margin: 0 }}>{error}</p>}
      <button disabled={busy} type="submit" className="button button-primary" style={{ width: "100%", justifyContent: "center", minHeight: 50 }}>{busy ? "Aguarda…" : mode === "login" ? "Entrar na minha conta" : "Criar a minha conta"}</button>
    </form>
    <small style={{ color: "#9aa9a1", lineHeight: 1.6 }}>Sem SMS, sem Google e sem códigos. A conta fica disponível de imediato, sem aprovação ou associação manual a uma página.</small>
  </div>;
}
const labelStyle = { display: "grid", gap: 6, fontSize: 12, color: "#c4d1c7" } as const;
const fieldStyle = { width: "100%", minHeight: 48, padding: "0 13px", borderRadius: 9, border: "1px solid #344238", background: "#101814", color: "#f2f6f3", font: "inherit", outline: "none" } as const;
