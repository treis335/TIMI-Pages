import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./atelier-theme.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "TIMI — Mobilidade em movimento",
  description: "Descobre a TIMI e o seu projeto de mobilidade partilhada. Vê a apresentação e conhece o projeto.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
