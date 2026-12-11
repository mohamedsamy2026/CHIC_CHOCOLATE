import 'server-only';
import initial from '../initial-catalog.json';
import {sb,configured,base,HttpError} from './supabase.js';
import {revalidateTag} from 'next/cache';
export function seed(){const d=structuredClone(initial);d.settings.whatsapp=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'';return d;}
const tag='chic-catalog';
export async function state({cached=false}={}){if(!configured())return {data:null,version:0};const rows=await sb('/rest/v1/chic_store?id=eq.1&select=data,version',{privileged:true,...(cached?{next:{revalidate:60,tags:[tag]}}:{})});return rows[0]||{data:null,version:0};}
export async function publicCatalog(){const {data}=await state({cached:true});return data||seed();}
export const invalidate=()=>revalidateTag(tag,{expire:0});
const assert=(condition,msg)=>{if(!condition)throw new HttpError(400,msg);};
const text=(s,max=1000)=>typeof s==='string'&&s.length<=max&&!/[<>\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s);
const id=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(s);
const price=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=100000;
export const mediaPrefix=()=>base()+'/storage/v1/object/public/chic-media/';
const image=s=>typeof s==='string'&&s.length<600&&(/^\/images\/[\w%./()\-]+\.webp$/i.test(s)&&!s.includes('..')||s.startsWith(mediaPrefix())&&/^[a-f0-9]{64}\.webp$/.test(s.slice(mediaPrefix().length)));
const socialPlatforms=new Set(['Instagram','Facebook','WhatsApp','TikTok','Snapchat','Telegram','YouTube','LinkedIn','X','Pinterest','Threads']);
function url(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&value.length<=600;}catch{return false;}}
export function validate(d){assert(d&&typeof d==='object'&&JSON.stringify(d).length<1000000,'بيانات غير صالحة أو حجم كبير.');
 const arrays=['products','categories','flavors','shapes','sizes','packaging','occasions','colors','faq','reviews','replies','socials','gallery','media','slots','featured'];for(const k of arrays)assert(Array.isArray(d[k])&&d[k].length<=1000,'قائمة غير صالحة: '+k);
 for(const k of ['products','categories','flavors','shapes','sizes','packaging','occasions']){const seen=new Set();for(const x of d[k]){assert(x&&id(x.id)&&!seen.has(x.id)&&text(x.name,150)&&x.name.trim(),'اسم أو معرف غير صالح.');seen.add(x.id);if(k!=='sizes')assert(image(x.image),'صورة غير صالحة.');if(x.available!==undefined)assert(typeof x.available==='boolean','حالة غير صالحة.');if(x.extra!==null&&x.extra!==undefined)assert(price(x.extra),'سعر غير صالح.');if(x.order!==undefined)assert(Number.isInteger(x.order)&&x.order>=0,'ترتيب غير صالح.');if(k==='categories')assert(typeof x.href==='string'&&(/^\/(custom-box|chocolate-dates|assorted-boxes|occasions)$/.test(x.href)||x.href===`/shop?category=${x.id}`),'رابط تصنيف غير صالح.');if(k==='products'){assert(d.categories.some(c=>c.id===x.category)&&price(x.price)&&text(x.description,2000)&&typeof x.available==='boolean','بيانات المنتج غير صالحة.');if(x.pieces!=null)assert(Number.isInteger(x.pieces)&&x.pieces>0&&x.pieces<=100000,'عدد غير صالح.');if(x.prices)assert(price(x.prices.small)&&price(x.prices.large),'سعر غير صالح.');if(x.images)assert(Array.isArray(x.images)&&x.images.length<=12&&x.images.every(image),'صور إضافية غير صالحة.');}if(x.icon)assert(id(x.icon),'أيقونة غير صالحة.');if(k==='flavors')assert(['كريمي','مقرمش','غني'].includes(x.mood),'نوع نكهة غير صالح.');}}
 for(const [name,hex] of d.colors)assert(text(name,80)&&name.trim()&&/^#[0-9a-f]{6}$/i.test(hex),'لون غير صالح.');
 for(const k of ['faq','reviews','replies'])for(const x of d[k])assert(Array.isArray(x)&&text(x[0],250)&&x[0].trim()&&text(x[1],2000)&&x[1].trim()&&(k!=='reviews'||Number.isInteger(x[2])&&x[2]>=1&&x[2]<=5),'محتوى غير صالح.');
 assert(new Set(d.socials.map(x=>x[0])).size===d.socials.length,'منصة مكررة.');
 for(const x of d.socials)assert(Array.isArray(x)&&socialPlatforms.has(x[0])&&(url(x[1])||x[0]==='WhatsApp'&&/^\+?[1-9]\d{6,14}$/.test(x[1])),'رابط تواصل غير صالح.');
 assert(d.gallery.every(image)&&d.media.every(x=>x&&image(x.path)&&Number.isInteger(x.bytes)&&x.bytes>0),'وسائط غير صالحة.');
 assert(d.slots.length===initial.slots.length&&d.slots.every((x,i)=>x[0]===initial.slots[i][0]&&x[1]===initial.slots[i][1]&&(x[2]===initial.slots[i][2]||image(x[2]))),'موضع صورة غير صالح.');
 assert(d.replacements&&Object.entries(d.replacements).every(([k,v])=>image(k)&&image(v)),'استبدال غير صالح.');
 assert(d.featured.every(x=>id(x)&&d.products.some(p=>p.id===x)),'منتج مميز غير موجود.');
 assert(d.prices&&['normal','colored','occasion'].every(k=>price(d.prices[k])),'أسعار غير صالحة.');
 const s=d.settings;assert(s&&text(s.whatsapp,24)&&(!s.whatsapp||/^\+?[1-9]\d{6,14}$/.test(s.whatsapp))&&text(s.delivery,200)&&text(s.preparation,200)&&text(s.hours,200)&&typeof s.support==='boolean'&&Number.isInteger(s.retention)&&s.retention>=1&&s.retention<=365,'إعدادات غير صالحة.');
 // Restrict the object shape to fields actually used by the storefront; no arbitrary HTML or secrets.
 for(const k of Object.keys(d))assert(Object.keys(initial).includes(k),'حقل غير معروف.');
 return d;
}
export function references(d){const refs=new Set();for(const k of ['products','categories','flavors','shapes','packaging','occasions'])for(const x of d[k]||[]){if(x.image)refs.add(x.image);for(const p of x.images||[])refs.add(p);}for(const x of d.gallery||[])refs.add(x);for(const x of d.slots||[])refs.add(x[2].startsWith('/')||x[2].startsWith('https:')?x[2]:'/images/photos/'+x[2]+'.webp');for(const p of Object.values(d.replacements||{}))refs.add(p);return refs;}
export async function save(d,version){validate(d);const old=await state();if(!old.data||old.version!==version)throw new HttpError(409,'تغيّرت البيانات. أعد تحميل الصفحة ثم حاول مجددًا.');const before=references(old.data),after=references(d);const removed=[...before].filter(x=>!after.has(x)&&x.startsWith(mediaPrefix()));d.media=d.media.filter(x=>!removed.includes(x.path));const rows=await sb(`/rest/v1/chic_store?id=eq.1&version=eq.${version}`,{method:'PATCH',privileged:true,headers:{Prefer:'return=representation'},body:{data:d,version:version+1}});if(!rows.length)throw new HttpError(409,'تغيّرت البيانات. أعد تحميل الصفحة.');invalidate();let cleanupFailed=false;for(const p of removed){try{await removeObject(p);}catch{cleanupFailed=true;}}return {...rows[0],cleanupFailed};}
export async function removeObject(path){assert(path.startsWith(mediaPrefix())&&/^[a-f0-9]{64}\.webp$/.test(path.slice(mediaPrefix().length)),'مسار غير صالح.');return sb('/storage/v1/object/chic-media',{method:'DELETE',privileged:true,body:{prefixes:[path.slice(mediaPrefix().length)]}});}
