import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {\n  width: "device-width",\n  initialScale: 1,\n  viewportFit: "cover",\n};\n\nexport const metadata: Metadata = {
  title: "TIMI Pages — Cria a tua página pessoal por 29 €",
  description: "Cria uma página pessoal profissional para apresentar a tua atividade como promotor TIMI. Preço previsto: 29 € por 12 meses, sem mensalidades.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
