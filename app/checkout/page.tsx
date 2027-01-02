"use client";

import { FormEvent, useState } from "react";

type OrderResult = {
  orderId: string;
  hostname: string;
  expiresAt: string;
  message: string;
  testPaymentEnabled?: boolean;
  testPaid?: boolean;
};

export default function CheckoutPage() {
  const [customerName, setCustomerName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [timiUrl, setTimiUrl] = useState("");
  const [slug, setSlug] = useState("");
  const [availability, setAvailability] = useState("");
  const [loading, setLoading] = useState(false);
  const [paying, setPaying] = useState(false);
  const [result, setResult] = useState<OrderResult | null>(null);
  const [error, setError] = useState("");

  async function checkSlug() {
    setAvailability("");
    setError("");
    try {
      const response = await fetch(`/api/checkout/availability?slug=${encodeURIComponent(slug)}`);
      const data = await response.json();
      setAvailability(data.message ?? "Não foi possível verificar.");
    } catch {
      setAvailability("Não foi possível verificar neste momento.");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/checkout/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName, contactPhone, timiUrl, slug }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message ?? "Não foi possível criar o pedido.");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro.");
    } finally {
      setLoading(false);
    }
  }

  async function simulatePayment() {
    if (!result || paying) return;
    setPaying(true);
    setError("");
    try {
      const response = await fetch("/api/checkout/test-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: result.orderId }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message ?? "Não foi possível simular o pagamento.");
      setResult({ ...result, testPaid: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro.");
    } finally {
      setPaying(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#080d0c", color: "#f2f6f3", padding: "48px 18px", fontFamily: "Arial, sans-serif" }}>
      <section style={{ width: "min(520px, 100%)", margin: "0 auto" }}>
        <a href="/" style={{ color: "#a8f36b", fontWeight: 800, letterSpacing: 1 }}>TIMI PAGES</a>
        <p style={{ marginTop: 42, color: "#a8f36b", fontSize: 11, letterSpacing: 2, fontWeight: 800 }}>CRIAR A TUA PÁGINA</p>
        <h1 style={{ fontSize: 38, letterSpacing: -1.5, margin: "12px 0" }}>Escolhe o teu endereço.</h1>
        <p style={{ color: "#9aa9a1", lineHeight: 1.7, fontSize: 14 }}>Preenche os dados para preparar a tua página pessoal. O endereço fica reservado temporariamente quando criares o pedido.</p>

        {result ? (
          <div style={{ marginTop: 28, padding: 24, border: "1px solid #a8f36b66", borderRadius: 12, background: "#101816" }}>
            <p style={{ color: "#a8f36b", fontWeight: 800 }}>{result.testPaid ? "Pagamento de teste concluído" : "Pedido criado"}</p>
            <h2 style={{ overflowWrap: "anywhere" }}>{result.hostname}</h2>
            <p style={{ color: "#9aa9a1", fontSize: 13 }}>{result.testPaid ? "O pagamento fictício foi registado. A página de teste está ativa." : result.message}</p>
            <p style={{ fontSize: 12, color: "#9aa9a1" }}>Código do pedido: <strong style={{ color: "#fff" }}>{result.orderId}</strong></p>
            {!result.testPaid && <p style={{ fontSize: 12, color: "#9aa9a1" }}>Reserva válida até {new Date(result.expiresAt).toLocaleString("pt-PT")}.</p>}
            {result.testPaid ? (
              <a href={`/p/${slug}`} style={{ display: "block", marginTop: 20, textAlign: "center", textDecoration: "none", borderRadius: 8, padding: 15, background: "#a8f36b", color: "#10170e", fontSize: 13, fontWeight: 800 }}>Abrir página de teste</a>
            ) : result.testPaymentEnabled ? (
              <button type="button" disabled={paying} onClick={simulatePayment} style={{ ...primaryButton, width: "100%", marginTop: 20, opacity: paying ? 0.65 : 1 }}>
                {paying ? "A simular pagamento..." : "Simular pagamento fictício"}
              </button>
            ) : null}
            {result.testPaymentEnabled && <p style={{ color: "#e5bd70", fontSize: 11, lineHeight: 1.6, marginTop: 14 }}>Modo de teste: não será movimentado qualquer dinheiro.</p>}
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: "grid", gap: 16, marginTop: 28 }}>
            <Field label="Nome" value={customerName} onChange={setCustomerName} placeholder="O teu nome" />
            <Field label="Telemóvel" value={contactPhone} onChange={setContactPhone} placeholder="+351 ..." />
            <Field label="Link pessoal TIMI" value={timiUrl} onChange={setTimiUrl} placeholder="https://timikfu.com/..." />
            <div>
              <label style={labelStyle}>Nome do subdomínio</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input required minLength={3} maxLength={30} value={slug} onChange={(e) => { setSlug(e.target.value.toLowerCase()); setAvailability(""); }} placeholder="o-teu-nome" style={{ ...inputStyle, minWidth: 0, flex: 1 }} />
                <button type="button" onClick={checkSlug} style={secondaryButton}>Verificar</button>
              </div>
              {availability && <small style={{ display: "block", color: "#a8f36b", marginTop: 8 }}>{availability}</small>}
            </div>
            <button disabled={loading} type="submit" style={primaryButton}>{loading ? "A criar pedido..." : "Continuar"}</button>
            {error && <p role="alert" style={{ color: "#ff9d9d", fontSize: 13 }}>{error}</p>}
          </form>
        )}
        {result && error && <p role="alert" style={{ color: "#ff9d9d", fontSize: 13, marginTop: 14 }}>{error}</p>}
        <p style={{ color: "#718078", fontSize: 11, lineHeight: 1.7, marginTop: 24 }}>Nesta fase, o formulário apenas prepara o pedido e reserva o endereço. Não cobra nem inicia qualquer pagamento real.</p>
      </section>
    </main>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input required value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} style={inputStyle} />
    </div>
  );
}

const labelStyle = { display: "block", marginBottom: 8, color: "#dce7df", fontSize: 12, fontWeight: 700 };
const inputStyle = { width: "100%", boxSizing: "border-box" as const, padding: "14px 13px", borderRadius: 8, border: "1px solid #304237", background: "#101816", color: "#f2f6f3", outline: "none", fontSize: 14 };
const primaryButton = { border: 0, borderRadius: 8, padding: "15px", background: "#a8f36b", color: "#10170e", fontSize: 13, fontWeight: 800, cursor: "pointer" };
const secondaryButton = { border: "1px solid #405443", borderRadius: 8, padding: "0 14px", background: "#17221d", color: "#dce7df", fontSize: 12, fontWeight: 700, cursor: "pointer" };
