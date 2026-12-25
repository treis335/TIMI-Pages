import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {\n  width: "device-width",\n  initialScale: 1,\n  viewportFit: "cover",\n};\n\nexport const metadata: Metadata = {
  title: "TIMI Pages — A tua página pessoal para promotores",
  description: "Cria uma página pessoal profissional para apresentar a tua atividade como promotor TIMI. 100 € por 12 meses ou 50 € com um link de recomendação válido.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
