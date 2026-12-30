import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PreviewClient from "./preview-client";

export const metadata = { title: "Personaliza a tua página | TIMI Pages", description: "Personaliza uma pré-visualização da landing page pessoal para representantes TIMI." };

export default function PreviewPage() {
  return <><div className="guest-preview-back"><Link href="/"><ArrowLeft size={15}/> Voltar ao site</Link></div><PreviewClient /></>;
}
