import {NextResponse} from "next/server";
import {isAdminRequest,sameOrigin} from "../../../../lib/admin";
export const runtime="nodejs";
function config(){const url=process.env.TIMI_SUPABASE_URL?.replace(/\/$/,"");const key=process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)throw new Error("Configuração da base de dados em falta.");return{url,key};}
function headers(key:string){return{apikey:key,Authorization:`Bearer ${key}`,"Content-Type":"application/json"};}
export async function GET(request:Request){
 if(!isAdminRequest(request))return NextResponse.json({error:"Sessão de administração inválida."},{status:401});
 try{const{url,key}=config();const h=headers(key);
  const [pr,ur]=await Promise.all([
   fetch(`${url}/rest/v1/timi_profiles?select=id,name,slug,owner_user_id,order_id&order=created_at.desc&limit=500`,{headers:h,cache:"no-store"}),
   fetch(`${url}/auth/v1/admin/users?page=1&per_page=1000`,{headers:h,cache:"no-store"})
  ]);
  if(!pr.ok||!ur.ok)throw new Error("Não foi possível consultar contas e páginas.");
  const profiles=await pr.json() as {id:string;name:string;slug:string;owner_user_id:string|null;order_id:string}[];
  const orderIds=profiles.map(p=>p.order_id);
  const ordersResponse=orderIds.length?await fetch(`${url}/rest/v1/timi_orders?select=id,whatsapp&id=in.(${orderIds.join(",")})`,{headers:h,cache:"no-store"}):null;
  if(ordersResponse&&!ordersResponse.ok)throw new Error("Não foi possível consultar os contactos dos pedidos.");
  const orders=ordersResponse?await ordersResponse.json() as {id:string;whatsapp:string}[]:[];
  const orderPhones=new Map(orders.map(o=>[o.id,o.whatsapp]));
  const auth=await ur.json() as {users?:{id:string;phone?:string;created_at:string;user_metadata?:{name?:string}}[]};
  const users=(auth.users||[]).map(u=>({id:u.id,phone:u.phone||"",name:typeof u.user_metadata?.name==="string"?u.user_metadata.name:"",createdAt:u.created_at}));
  return NextResponse.json({profiles:profiles.map(p=>({...p,order_phone:orderPhones.get(p.order_id)||""})),users},{headers:{"Cache-Control":"no-store"}});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Erro inesperado."},{status:503});}
}
export async function PATCH(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:"Pedido não autorizado."},{status:403});
 if(!isAdminRequest(request))return NextResponse.json({error:"Sessão de administração inválida."},{status:401});
 try{const body=await request.json() as {profileId?:unknown;userId?:unknown};const profileId=String(body.profileId||"");const userId=String(body.userId||"");
  if(!/^[0-9a-f-]{36}$/i.test(profileId)||!/^[0-9a-f-]{36}$/i.test(userId))return NextResponse.json({error:"Seleciona uma página e uma conta válidas."},{status:400});
  const{url,key}=config();const user=await fetch(`${url}/auth/v1/admin/users/${userId}`,{headers:headers(key),cache:"no-store"});
  if(!user.ok)return NextResponse.json({error:"A conta selecionada não existe."},{status:404});
  const q=new URLSearchParams({id:`eq.${profileId}`,select:"id,owner_user_id"});
  const updated=await fetch(`${url}/rest/v1/timi_profiles?${q}`,{method:"PATCH",headers:{...headers(key),Prefer:"return=representation"},body:JSON.stringify({owner_user_id:userId}),cache:"no-store"});
  if(!updated.ok)throw new Error("Não foi possível associar a conta à página.");
  const rows=await updated.json() as {id:string}[];if(!rows[0])return NextResponse.json({error:"Página não encontrada."},{status:404});
  return NextResponse.json({ok:true});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Erro inesperado."},{status:503});}
}