import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./atelier-theme.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "TIMI Pages — A tua página pessoal para promotores",
  description: "Cria uma página pessoal profissional para apresentar a tua atividade como promotor TIMI. 100 € por 12 meses ou 50 € com um link de recomendação válido.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
