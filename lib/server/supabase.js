import 'server-only';
export const configured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY && process.env.SUPABASE_SECRET_KEY && process.env.CHIC_ADMIN_UID);
export class HttpError extends Error { constructor(status,message){super(message);this.status=status;} }
export const base = () => {const u=process.env.SUPABASE_URL;if(!u) throw new HttpError(503,'لم يتم إعداد Supabase.');return u.replace(/\/$/,'');};
export async function sb(path,{method='GET',body,token,privileged=false,headers={},cache='no-store',next}={}){
  const key=privileged?process.env.SUPABASE_SECRET_KEY:process.env.SUPABASE_PUBLISHABLE_KEY;
  if(!key)throw new HttpError(503,'مفاتيح Supabase غير مكتملة.');
  const h={apikey:key,...headers};if(token)h.Authorization=`Bearer ${token}`;else if(key.startsWith('eyJ'))h.Authorization=`Bearer ${key}`;
  if(body!==undefined && !(body instanceof Uint8Array) && !(body instanceof Blob)){h['Content-Type']='application/json';body=JSON.stringify(body);}
  const res=await fetch(base()+path,{method,headers:h,body,...(next?{next}:{cache})});
  if(!res.ok){console.error('Supabase request failed',res.status,path.split('?')[0]);throw new HttpError(res.status===401?401:res.status===409?409:502,'تعذر إتمام العملية لدى Supabase.');}
  return res.status===204?null:res.json();
}
export const sessionCookie='chic-admin';
export async function adminUser(req){const token=req.cookies.get(sessionCookie)?.value;if(!token)throw new HttpError(401,'يرجى تسجيل الدخول.');const u=await sb('/auth/v1/user',{token});if(u.id!==process.env.CHIC_ADMIN_UID)throw new HttpError(403,'لا تملك صلاحية الإدارة.');return {u,token};}
export const cookieOptions = {httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',path:'/'};
export function sameOrigin(req){const origin=req.headers.get('origin');if(!origin || new URL(origin).host!==new URL(req.url).host && new URL(origin).host!==req.headers.get('host'))throw new HttpError(403,'طلب غير مصرح به.');}
