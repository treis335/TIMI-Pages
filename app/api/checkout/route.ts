import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
export const runtime="nodejs";
const url=process.env.TIMI_SUPABASE_URL;const key=process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;const stripe=process.env.TIMI_STRIPE_SECRET_KEY;
export async function POST(request:Request){
 if(!url||!key||!stripe)return NextResponse.json({error:"O sistema de pagamentos está em preparação. Tenta novamente mais tarde."},{status:503});
 try{
  const b=await request.json();const name=String(b.name??"").trim().slice(0,70);const email=String(b.email??"").trim().toLowerCase().slice(0,150);const whatsapp=String(b.whatsapp??"").trim().slice(0,30);const bio=String(b.bio??"").trim().slice(0,450);const city=String(b.city??"").trim().slice(0,80);const photo=String(b.photoUrl??"").trim().slice(0,500);
  if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!whatsapp||!bio)return NextResponse.json({error:"Confirma os campos obrigatórios."},{status:400});
  if(photo&&!/^https:\/\//i.test(photo))return NextResponse.json({error:"A fotografia tem de usar HTTPS."},{status:400});
  const id=randomUUID();const origin=new URL(request.url).origin;const headers={apikey:key,Authorization:`Bearer ${key}`,"Content-Type":"application/json",Prefer:"return=minimal"};
  const saved=await fetch(`${url}/rest/v1/timi_orders`,{method:"POST",headers,body:JSON.stringify({id,name,email,whatsapp,bio,city:city||null,photo_url:photo||null,status:"pending"}),cache:"no-store"});if(!saved.ok)throw new Error("Não foi possível guardar a encomenda.");
  const params=new URLSearchParams({mode:"payment","line_items[0][quantity]":"1","line_items[0][price_data][currency]":"eur","line_items[0][price_data][unit_amount]":"2900","line_items[0][price_data][product_data][name]":"TIMI Pages — página pessoal (12 meses)",customer_email:email,success_url:`${origin}/sucesso?session_id={CHECKOUT_SESSION_ID}`,cancel_url:`${origin}/checkout?cancelled=1`,"metadata[order_id]":id,"payment_intent_data[metadata][order_id]":id});
  const response=await fetch("https://api.stripe.com/v1/checkout/sessions",{method:"POST",headers:{Authorization:`Bearer ${stripe}`,"Content-Type":"application/x-www-form-urlencoded"},body:params,cache:"no-store"});const session=await response.json();
  if(!response.ok||!session.url){await fetch(`${url}/rest/v1/timi_orders?id=eq.${id}`,{method:"PATCH",headers,body:JSON.stringify({status:"checkout_failed"}),cache:"no-store"});throw new Error("Não foi possível iniciar o pagamento.");}
  return NextResponse.json({url:session.url});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Erro inesperado."},{status:500});}
}