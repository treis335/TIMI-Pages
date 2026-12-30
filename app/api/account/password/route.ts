import {NextResponse} from "next/server";
import {createSupabaseServerClient} from "../../../../lib/supabase/server";
export const runtime="nodejs";
export async function POST(request:Request){
 if(request.headers.get("origin")!==new URL(request.url).origin)return NextResponse.json({error:"Pedido não autorizado."},{status:403});
 if(Number(request.headers.get("content-length")||0)>1024)return NextResponse.json({error:"Pedido demasiado grande."},{status:413});
 try{const body=await request.json() as {password?:unknown};const password=typeof body.password==="string"?body.password:"";if(password.length<8||password.length>128)return NextResponse.json({error:"A palavra-passe deve ter entre 8 e 128 caracteres."},{status:400});const supabase=await createSupabaseServerClient();const{data,error}=await supabase.auth.getUser();if(error||!data.user)return NextResponse.json({error:"Inicia sessão para continuar."},{status:401});const updated=await supabase.auth.updateUser({password});if(updated.error)return NextResponse.json({error:"Não foi possível atualizar a palavra-passe."},{status:400});return NextResponse.json({ok:true},{headers:{"Cache-Control":"no-store"}});}catch{return NextResponse.json({error:"Não foi possível alterar a palavra-passe."},{status:503});}
}