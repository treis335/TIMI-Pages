import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TIMI Pages — Cria a tua página pessoal por 29 €",
  description: "Cria uma página pessoal profissional para apresentar a tua atividade como promotor TIMI. Preço previsto: 29 € por 12 meses, sem mensalidades.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
