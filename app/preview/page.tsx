import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PreviewClient from "./preview-client";

export const metadata = { title: "Explorar por dentro | TIMI Pages", description: "Experimenta o painel TIMI Pages sem registo, com dados de demonstração." };

export default function PreviewPage() {
  return <><div className="guest-preview-back"><Link href="/"><ArrowLeft size={15}/> Voltar ao site</Link></div><PreviewClient /></>;
}
