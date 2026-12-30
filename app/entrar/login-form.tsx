"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";

function normalizePhone(value: string) {
 const compact=value.trim().replace(/[\\s().-]/g,"");
 if(/^9\\d{8}$/.test(compact)) return "+351"+compact;
 if(/^00351\\d{9}$/.test(compact)) return "+"+compact.slice(2);
 if(/^\\+\\d{8,15}$/.test(compact)) return compact;
 return "";
}
export default function LoginForm() {
 const router=useRouter();
 const [mode,setMode]=useState<"login"|"register">("login");
 const [phone,setPhone]=useState("");
 const [password,setPassword]=useState("");
 const [name,setName]=useState("");
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 async function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault(); setError(""); setNotice("");
  const normalized=normalizePhone(phone);
  if(!normalized){setError("Introduz um número válido. Em Portugal, basta escrever os 9 dígitos.");return;}
  if(password.length<8){setError("A palavra-passe deve ter pelo menos 8 caracteres.");return;}
  if(mode==="register" && name.trim().length<2){setError("Indica o teu nome.");return;}
  setBusy(true);
  try {
   const url=process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_TIMI_SUPABASE_URL;
   const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_TIMI_SUPABASE_ANON_KEY;
   if(!url||!key) throw new Error("A autenticação ainda não está configurada. Contacta a equipa TIMI.");
   const supabase=createBrowserClient(url,key);
   if(mode==="register"){
    const {data,error}=await supabase.auth.signUp({phone:normalized,password,options:{data:{name:name.trim()}}});
    if(error) throw error;
    if(!data.session){setNotice("Conta criada. Agora entra com o teu número e palavra-passe.");setMode("login");setPassword("");return;}
   } else {
    const {error}=await supabase.auth.signInWithPassword({phone:normalized,password});
    if(error) throw error;
   }
   router.replace("/dashboard"); router.refresh();
  } catch(e) { setError(e instanceof Error ? e.message : "Não foi possível concluir o pedido."); }
  finally { setBusy(false); }
 }
 return <div className="account-form" style={{display:"grid",gap:14}}>
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,padding:4,borderRadius:10,background:"#101814"}}>
   <button type="button" onClick={()=>{setMode("login");setError("");setNotice("");}} aria-pressed={mode==="login"} style={{padding:12,border:0,borderRadius:8,background:mode==="login"?"#a8f36b":"transparent",color:mode==="login"?"#10170e":"#c4d1c7",fontWeight:800}}>Entrar</button>
   <button type="button" onClick={()=>{setMode("register");setError("");setNotice("");}} aria-pressed={mode==="register"} style={{padding:12,border:0,borderRadius:8,background:mode==="register"?"#a8f36b":"transparent",color:mode==="register"?"#10170e":"#c4d1c7",fontWeight:800}}>Criar conta</button>
  </div>
  <form onSubmit={submit} style={{display:"grid",gap:11}}>
   {mode==="register"&&<label style={{display:"grid",gap:6,fontSize:12,color:"#c4d1c7"}}>O teu nome<input value={name} onChange={e=>setName(e.target.value)} autoComplete="name" required placeholder="Nome" style={fieldStyle}/></label>}
   <label style={{display:"grid",gap:6,fontSize:12,color:"#c4d1c7"}}>Número de telemóvel<input value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" inputMode="tel" required placeholder="912 345 678" style={fieldStyle}/></label>
   <label style={{display:"grid",gap:6,fontSize:12,color:"#c4d1c7"}}>Palavra-passe<input value={password} onChange={e=>setPassword(e.target.value)} type="password" autoComplete={mode==="login"?"current-password":"new-password"} minLength={8} required placeholder="Pelo menos 8 caracteres" style={fieldStyle}/></label>
   {error&&<p role="alert" style={{color:"#ffb4a9",fontSize:12,margin:0}}>{error}</p>}
   {notice&&<p role="status" style={{color:"#a8f36b",fontSize:12,margin:0}}>{notice}</p>}
   <button disabled={busy} type="submit" className="button button-primary" style={{width:"100%",justifyContent:"center",minHeight:50}}>{busy?"Aguarda…":mode==="login"?"Entrar na minha conta":"Criar a minha conta"}</button>
  </form>
  <small style={{color:"#9aa9a1",lineHeight:1.6}}>Sem SMS, sem Google e sem códigos. A associação à tua página é feita pela equipa TIMI depois de confirmar o pedido.</small>
 </div>;
}
const fieldStyle={width:"100%",minHeight:48,padding:"0 13px",borderRadius:9,border:"1px solid #344238",background:"#101814",color:"#f2f6f3",font:"inherit",outline:"none"} as const;
