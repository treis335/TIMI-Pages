"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {useSearchParams} from "next/navigation";
import {CheckCircle2,Clock3,Copy,ExternalLink} from "lucide-react";
export default function SuccessPage(){
 const params=useSearchParams();const sessionId=params.get("session_id");const [url,setUrl]=useState("");const [status,setStatus]=useState("A confirmar o pagamento…");
 useEffect(()=>{if(!sessionId)return;let active=true;let timer:ReturnType<typeof setTimeout>;let attempts=0;const check=async()=>{try{const r=await fetch(`/api/checkout/status?session_id=${encodeURIComponent(sessionId)}`,{cache:"no-store"});const d=await r.json();if(!active)return;if(d.status==="published"){setUrl(d.url);setStatus("A tua página está online!");return;}setStatus(d.status==="publishing"?"Pagamento confirmado. A publicar a tua página…":"A confirmar o pagamento…");}catch{if(active)setStatus("A confirmar o estado da encomenda…");}if(active&&attempts++<24)timer=setTimeout(check,2500);};check();return()=>{active=false;clearTimeout(timer);};},[sessionId]);
 async function copy(){if(url)await navigator.clipboard.writeText(url);}
 return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"radial-gradient(ellipse at 50% 25%,#183225 0%,#080d0c 65%)"}}><section style={{width:"min(480px,100%)",padding:36,borderRadius:18,background:"#f5f8f4",color:"#17221b",textAlign:"center"}}>
  <CheckCircle2 size={48} color="#5f9846" style={{margin:"0 auto 18px"}}/><div style={{fontSize:10,letterSpacing:1.5,fontWeight:800,color:"#5f9846"}}>TIMI PAGES</div><h1 style={{font:"800 30px Manrope",margin:"12px 0"}}>Obrigado pela tua encomenda!</h1>
  <p style={{fontSize:13,lineHeight:1.8,color:"#718075"}}>{status}</p>
  {url?<div style={{marginTop:22,padding:16,borderRadius:10,background:"#e8f2e3",overflowWrap:"anywhere"}}><b style={{display:"block",fontSize:12,marginBottom:12}}>O teu link pessoal</b><a href={url} target="_blank" rel="noreferrer" style={{fontSize:13,color:"#386a2b",fontWeight:700}}>{url}</a><div style={{display:"flex",gap:10,justifyContent:"center",marginTop:16}}><button onClick={copy} className="button button-primary"><Copy size={15}/> Copiar link</button><a href={url} target="_blank" rel="noreferrer" className="button" style={{background:"#17221b",color:"#fff"}}><ExternalLink size={15}/> Abrir</a></div></div>:<div style={{display:"flex",gap:10,alignItems:"center",justifyContent:"center",fontSize:11,color:"#718075",margin:"22px 0"}}><Clock3 size={16}/> A publicação pode demorar alguns instantes.</div>}
  <Link href="/" style={{display:"inline-block",marginTop:24,fontSize:12,color:"#5f9846",fontWeight:700}}>Voltar ao início</Link>
 </section></main>;
}