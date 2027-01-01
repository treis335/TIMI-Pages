import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./atelier-theme.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "TIMI Pages — A tua página pessoal",
  description: "Cria uma página pessoal simples para te apresentares e partilhares os teus contactos.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
