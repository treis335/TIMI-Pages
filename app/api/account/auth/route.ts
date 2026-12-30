import {NextResponse} from "next/server";
import {createSupabaseServerClient} from "../../../../lib/supabase/server";
export const runtime="nodejs";
function normalizePhone(value:string){const compact=value.trim().replace(/[\\s().-]/g,"");if(/^9\\d{8}$/.test(compact))return "+351"+compact;if(/^00351\\d{9}$/.test(compact))return "+"+compact.slice(2);if(/^\\+\\d{8,15}$/.test(compact))return compact;return "";}
export async function POST(request:Request){
 if(request.headers.get("origin")!==new URL(request.url).origin)return NextResponse.json({error:"Pedido não autorizado."},{status:403});
 if(!request.headers.get("content-type")?.toLowerCase().includes("application/json"))return NextResponse.json({error:"Formato inválido."},{status:415});
 try{
  const body=await request.json() as {action?:unknown;phone?:unknown;password?:unknown;name?:unknown};
  const action=body.action;const phone=typeof body.phone==="string"?normalizePhone(body.phone):"";const password=typeof body.password==="string"?body.password:"";const name=typeof body.name==="string"?body.name.trim():"";
  if(action!=="login"&&action!=="register")return NextResponse.json({error:"Operação inválida."},{status:400});
  if(!phone)return NextResponse.json({error:"Número de telemóvel inválido."},{status:400});
  if(password.length<8||password.length>128)return NextResponse.json({error:"A palavra-passe deve ter entre 8 e 128 caracteres."},{status:400});
  if(action==="register"&&name.length<2)return NextResponse.json({error:"Indica o teu nome."},{status:400});
  const supabase=await createSupabaseServerClient();
  if(action==="register"){
   const {data,error}=await supabase.auth.signUp({phone,password,options:{data:{name}}});
   if(error)return NextResponse.json({error:"Não foi possível criar a conta. Confirma se o número já está registado e se a autenticação por telefone está ativa."},{status:400});
   if(!data.session)return NextResponse.json({authenticated:false,message:"Conta criada. Se o Supabase pedir confirmação por telefone, a equipa terá de desligar essa opção antes de poderes entrar sem SMS."},{status:200});
   return NextResponse.json({authenticated:true},{headers:{"Cache-Control":"no-store"}});
  }
  const {error}=await supabase.auth.signInWithPassword({phone,password});
  if(error)return NextResponse.json({error:"Número ou palavra-passe incorretos."},{status:401});
  return NextResponse.json({authenticated:true},{headers:{"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({error:"Não foi possível concluir a autenticação."},{status:503});}
}