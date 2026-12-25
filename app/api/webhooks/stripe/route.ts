import { createHmac,timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
export const runtime="nodejs";
function valid(raw:string,header:string,secret:string){const parts=Object.fromEntries(header.split(",").map(x=>x.split("=",2)));const t=parts.t;const sig=parts.v1;if(!t||!sig||Math.abs(Date.now()/1000-Number(t))>300)return false;const expected=createHmac("sha256",secret).update(`${t}.${raw}`).digest("hex");const a=Buffer.from(expected,"hex");const b=Buffer.from(sig,"hex");return a.length===b.length&&timingSafeEqual(a,b);}
export async function POST(req:Request){
 const secret=process.env.TIMI_STRIPE_WEBHOOK_SECRET;const url=process.env.TIMI_SUPABASE_URL;const key=process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;if(!secret||!url||!key)return NextResponse.json({error:"Webhook não configurado."},{status:503});
 const raw=await req.text();if(!valid(raw,req.headers.get("stripe-signature")??"",secret))return NextResponse.json({error:"Assinatura inválida."},{status:400});
 try{const event=JSON.parse(raw);if(event.type==="checkout.session.completed"&&event.data?.object?.payment_status==="paid"){
  const s=event.data.object;const id=s.metadata?.order_id;if(!id)return NextResponse.json({received:true});const headers={apikey:key,Authorization:`Bearer ${key}`,"Content-Type":"application/json",Prefer:"return=minimal"};
  const r=await fetch(`${url}/rest/v1/timi_orders?id=eq.${encodeURIComponent(id)}&status=eq.pending&select=*`,{headers,cache:"no-store"});if(!r.ok)throw new Error("Falha ao validar encomenda.");const rows=await r.json();const o=rows[0];
  if(o){const base=String(o.name).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,35)||"promotor";const slug=`${base}-${id.slice(0,6)}`;const expiry=new Date(Date.now()+365*86400000).toISOString();
   const p=await fetch(`${url}/rest/v1/timi_profiles`,{method:"POST",headers,body:JSON.stringify({order_id:id,slug,name:o.name,bio:o.bio,whatsapp:o.whatsapp,city:o.city,photo_url:o.photo_url,expires_at:expiry,active:true}),cache:"no-store"});if(!p.ok)throw new Error("Falha ao publicar perfil.");
   await fetch(`${url}/rest/v1/timi_orders?id=eq.${encodeURIComponent(id)}`,{method:"PATCH",headers,body:JSON.stringify({status:"paid",stripe_session_id:s.id,paid_at:new Date().toISOString()}),cache:"no-store"});
  }
 }return NextResponse.json({received:true});}catch{return NextResponse.json({error:"Falha ao processar evento."},{status:500});}
}