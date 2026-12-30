type AuthUser={id:string};
const PROFILE_SELECT="id,order_id,slug,name,bio,whatsapp,city,photo_url,website_theme,website_layout,headline,about_title,about_text,cta_label,contact_text,active,expires_at,owner_user_id";
function serviceConfig(){const url=process.env.TIMI_SUPABASE_URL?.replace(/\/$/,"");const key=process.env.TIMI_SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)throw new Error("A ligação segura à base de dados não está configurada.");return{url,key};}
async function rest(path:string,init:RequestInit={}){const{url,key}=serviceConfig();const response=await fetch(`${url}/rest/v1/${path}`,{...init,headers:{apikey:key,Authorization:`Bearer ${key}`,"Content-Type":"application/json",...(init.headers||{})},cache:"no-store",signal:AbortSignal.timeout(8000)});if(!response.ok)throw new Error("Não foi possível consultar a conta.");return response.status===204?[]:response.json();}
export async function getOrClaimProfile(user:AuthUser){const query=new URLSearchParams({select:PROFILE_SELECT,owner_user_id:`eq.${user.id}`,active:"eq.true",expires_at:`gt.${new Date().toISOString()}`,limit:"1"});const rows=await rest(`timi_profiles?${query}`) as Record<string,unknown>[];return rows[0]||null;}
export async function getReferralStats(orderId:string){
 const rewardQuery=new URLSearchParams({select:"amount_cents,status,level",referrer_order_id:`eq.${orderId}`,limit:"500"});
 const rewards=await rest(`timi_referral_rewards?${rewardQuery}`) as {amount_cents:number;status:string;level:number}[];
 const referralQuery=new URLSearchParams({select:"id,status",referred_by_order_id:`eq.${orderId}`,limit:"500"});
 const referrals=await rest(`timi_orders?${referralQuery}`) as {id:string;status:string}[];
 const sum=(status:string,level?:number)=>rewards.filter(x=>x.status===status&&(level===undefined||x.level===level)).reduce((n,x)=>n+Number(x.amount_cents||0),0);
 return{directReferrals:referrals.length,pendingCents:sum("pending"),availableCents:sum("available"),paidCents:sum("paid"),level1PendingCents:sum("pending",1),level1AvailableCents:sum("available",1),level2PendingCents:sum("pending",2),level2AvailableCents:sum("available",2)};
}