import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PreviewClient from "./preview-client";

export const metadata = { title: "Personaliza a tua página | TIMI Pages", description: "Escolhe o estilo e a composição da tua página pessoal e vê uma pré-visualização antes de enviares o pedido." };

export default function PreviewPage() {
  return <><div className="guest-preview-back"><Link href="/"><ArrowLeft size={15}/> Voltar ao site</Link></div><PreviewClient /></>;
}
