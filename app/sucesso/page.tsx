import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"radial-gradient(ellipse at 50% 25%,#183225 0%,#080d0c 65%)"}}>
    <section style={{width:"min(480px,100%)",padding:36,borderRadius:18,background:"#f5f8f4",color:"#17221b",textAlign:"center"}}>
      <CheckCircle2 size={48} color="#5f9846" style={{margin:"0 auto 18px"}}/>
      <div style={{fontSize:10,letterSpacing:1.5,fontWeight:800,color:"#5f9846"}}>TIMI PAGES</div>
      <h1 style={{font:"800 30px Manrope",margin:"12px 0"}}>Pedido recebido.</h1>
      <p style={{fontSize:13,lineHeight:1.8,color:"#718075"}}>Obrigado pelo teu interesse. Nesta fase não foi efetuado qualquer pagamento e a página ainda não foi publicada. A ativação do serviço será anunciada quando estiver disponível.</p>
      <Link href="/" className="button button-primary" style={{marginTop:12}}><ArrowLeft size={16}/> Voltar ao início</Link>
    </section>
  </main>;
}
