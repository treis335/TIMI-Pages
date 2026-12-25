import { NextResponse } from "next/server";
export const runtime="nodejs";
export async function GET(request:Request){
 const id=new URL(request.url).searchParams.get("session_id");
 const url=process.env.TIMI_SUPABASE_URL;const key=process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;const stripe=process.env.TIMI_STRIPE_SECRET_KEY;
 if(!id||!url||!key||!stripe)return NextResponse.json({error:"Dados insuficientes."},{status:400});
 try{
  const payment=await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`,{headers:{Authorization:`Bearer ${stripe}`},cache:"no-store"});
  if(!payment.ok)return NextResponse.json({error:"Sessão de pagamento inválida."},{status:404});
  const session=await payment.json();if(session.payment_status!=="paid")return NextResponse.json({status:"pending"},{status:202});
  const orderId=session.metadata?.order_id;if(!orderId)return NextResponse.json({error:"Encomenda não encontrada."},{status:404});
  const headers={apikey:key,Authorization:`Bearer ${key}`};
  const profile=await fetch(`${url}/rest/v1/timi_profiles?order_id=eq.${encodeURIComponent(orderId)}&select=slug,expires_at&limit=1`,{headers,cache:"no-store"});
  if(!profile.ok)throw new Error("Falha ao consultar publicação.");
  const rows=await profile.json();if(!rows[0])return NextResponse.json({status:"publishing"},{status:202});
  const origin=new URL(request.url).origin;
  return NextResponse.json({status:"published",url:`${origin}/p/${rows[0].slug}`,expiresAt:rows[0].expires_at});
 }catch{return NextResponse.json({error:"Não foi possível consultar a publicação."},{status:500});}
}