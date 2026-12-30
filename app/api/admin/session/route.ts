import {NextResponse} from "next/server";
import {adminCookie,isAdminRequest,sameOrigin,verifyAdminPassword,checkAdminLoginRateLimit} from "../../../../lib/admin";
export const runtime="nodejs";
export async function GET(request:Request){const authenticated=isAdminRequest(request);return NextResponse.json({authenticated},{headers:{"Cache-Control":"no-store",...(authenticated?{}:{"Set-Cookie":adminCookie("clear")})}});}
export async function POST(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:"Pedido não autorizado."},{status:403});
 if(!(await checkAdminLoginRateLimit(request)))return NextResponse.json({error:"Demasiadas tentativas. Aguarda 15 minutos."},{status:429});
 try{
  const raw=await request.text();
  if(new TextEncoder().encode(raw).byteLength>2048)return NextResponse.json({error:"Pedido demasiado grande."},{status:413});
  const body=JSON.parse(raw) as {password?:unknown};
  if(!verifyAdminPassword(body.password))return NextResponse.json({error:"Palavra-passe incorreta."},{status:401});
  return NextResponse.json({authenticated:true},{headers:{"Set-Cookie":adminCookie("set"),"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({error:"Não foi possível validar o acesso."},{status:400});}
}
export async function DELETE(request:Request){if(!sameOrigin(request))return NextResponse.json({error:"Pedido não autorizado."},{status:403});return NextResponse.json({ok:true},{headers:{"Set-Cookie":adminCookie("clear"),"Cache-Control":"no-store"}});}
