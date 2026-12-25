"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download, Share2 } from "lucide-react";

type Props = { path: string; name: string };

export default function ProfileShare({ path, name }: Props) {
  const [url, setUrl] = useState("");
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const absoluteUrl = new URL(path, window.location.origin).toString();
    setUrl(absoluteUrl);
    QRCode.toDataURL(absoluteUrl, {
      width: 280,
      margin: 2,
      errorCorrectionLevel: "H",
      color: { dark: "#101a14", light: "#ffffff" },
    }).then(setQr).catch(() => setQr(""));
  }, [path]);

  async function copyLink() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const field = document.createElement("textarea");
      field.value = url;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  async function shareLink() {
    if (!url) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Página de ${name} | TIMI Pages`,
          text: `Conhece a minha página pessoal.`,
          url,
        });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  return (
    <section
      aria-label="Partilhar página"
      style={{
        marginTop: 24,
        padding: "22px 18px",
        border: "1px solid #a8f36b35",
        borderRadius: 14,
        background: "linear-gradient(145deg,#111d16,#10151b)",
        textAlign: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "#f2f6f3", fontWeight: 700, fontSize: 15 }}>
        <Share2 size={17} /> Partilha a tua página
      </div>
      <p style={{ color: "#9aa9a1", fontSize: 12, lineHeight: 1.6, margin: "8px auto 16px", maxWidth: 310 }}>
        Envia o teu link ou mostra este QR Code para abrir a página diretamente.
      </p>
      {qr ? (
        <div style={{ display: "inline-flex", padding: 10, background: "#fff", borderRadius: 12 }}>
          {/* QR is generated locally in the browser; the URL is not sent to a QR service. */}
          <img src={qr} alt="QR Code da página pessoal" width={196} height={196} />
        </div>
      ) : (
        <div aria-label="A gerar QR Code" style={{ width: 216, height: 216, margin: "0 auto", borderRadius: 12, background: "#fff" }} />
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, marginTop: 16 }}>
        <button type="button" className="button button-primary" onClick={shareLink} style={{ justifyContent: "center", minHeight: 44 }}>
          <Share2 size={15} /> Partilhar
        </button>
        <button type="button" className="button" onClick={copyLink} style={{ justifyContent: "center", minHeight: 44 }}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "Copiado!" : "Copiar link"}
        </button>
      </div>
      {qr && (
        <a
          href={qr}
          download={`timi-pages-${path.split("/").pop() || "qr"}.png`}
          className="button"
          style={{ display: "inline-flex", justifyContent: "center", marginTop: 10, width: "100%", minHeight: 42 }}
        >
          <Download size={15} /> Descarregar QR Code
        </a>
      )}
    </section>
  );
}
