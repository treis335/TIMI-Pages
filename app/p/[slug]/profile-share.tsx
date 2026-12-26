"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download, Share2 } from "lucide-react";

type Theme = "signature" | "editorial" | "minimal" | "studio" | "horizon" | "atelier";
type Props = { path: string; name: string; theme: Theme };

const qrColors: Record<Theme, string> = {
  signature: "#101a14",
  editorial: "#29251f",
  minimal: "#17231b",
  studio: "#211714",
  horizon: "#14243b",
  atelier: "#30251f",
};

export default function ProfileShare({ path, name, theme }: Props) {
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
      color: { dark: qrColors[theme], light: "#ffffff" },
    }).then(setQr).catch(() => setQr(""));
  }, [path, theme]);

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
          text: "Conhece a minha página pessoal.",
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
    <section className="rep-share-card" data-theme={theme} aria-label="Partilhar página">
      <div className="rep-share-title"><Share2 size={17} /> Partilha a tua página</div>
      <p className="rep-share-description">
        Envia o teu link ou mostra este QR Code para abrir a página diretamente.
      </p>
      {qr ? (
        <div className="rep-share-qr">
          {/* QR is generated locally in the browser; the URL is not sent to a QR service. */}
          <img src={qr} alt="QR Code da página pessoal" width={196} height={196} />
        </div>
      ) : (
        <div className="rep-share-qr-placeholder" aria-label="A gerar QR Code" />
      )}
      <div className="rep-share-actions">
        <button type="button" className="rep-share-primary" onClick={shareLink}>
          <Share2 size={15} /> Partilhar
        </button>
        <button type="button" className="rep-share-secondary" onClick={copyLink}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "Copiado!" : "Copiar link"}
        </button>
      </div>
      {qr && (
        <a
          href={qr}
          download={`timi-pages-${path.split("/").pop() || "qr"}.png`}
          className="rep-share-download"
        >
          <Download size={15} /> Descarregar QR Code
        </a>
      )}
    </section>
  );
}
