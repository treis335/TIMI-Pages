import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TIMI Pages — A tua presença digital, pronta a partilhar",
  description: "Uma página profissional para apresentares a tua atividade como promotor TIMI e receberes contactos.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
