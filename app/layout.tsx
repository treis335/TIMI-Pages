import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./atelier-theme.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "TIMI — Descobre a oportunidade",
  description: "Conhece a proposta TIMI, explora o projeto e consulta a informação antes de decidir.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
