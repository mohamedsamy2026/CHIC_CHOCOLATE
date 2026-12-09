export const money=n=>new Intl.NumberFormat('ar-PS-u-nu-latn',{maximumFractionDigits:2}).format(n)+' ₪';
export const positive=n=>Number.isSafeInteger(Number(n))&&Number(n)>0;
export const boxPrice=(count,colored)=>Number(count)*(colored?2.5:2);
export const total=items=>items.reduce((sum,item)=>sum+item.price*item.quantity,0);
export const line=(product,quantity=1,size='large')=>({key:`${product.id}:${size}`,productId:product.id,name:product.name,image:product.image,price:product.prices?.[size]??product.price,quantity,details:product.pieces?[`${product.pieces} حبة${product.prices?' — حجم '+(size==='small'?'صغير':'كبير'):''}`]:[],pending:false});
export function orderText(items,notes='') {return ['مرحبًا CHIC CHOCOLATE، أرغب بطلب:',...items.flatMap((item,i)=>[`${i+1}. ${item.name} × ${item.quantity}`, ...item.details.map(d=>'   • '+d),`   السعر الأساسي: ${money(item.price*item.quantity)}`,item.pending?'   تكلفة الخيارات الإضافية تحتاج تأكيدًا عبر واتساب.':''].filter(Boolean)),`الإجمالي المعروف: ${money(total(items))}`,notes.trim()?`ملاحظات الطلب: ${notes.trim()}`:'','تكلفة التوصيل وتأكيد السعر النهائي والطلب يتم الاتفاق عليها عبر واتساب.'].filter(Boolean).join('\n');}
export function whatsappUrl(number,items,notes=''){const phone=String(number||'').replace(/[+\s()-]/g,'');return /^[1-9]\d{6,14}$/.test(phone)?`https://wa.me/${phone}?text=${encodeURIComponent(orderText(items,notes))}`:null;}
export function safeUrl(url){try{const u=new URL(url);return u.protocol==='https:'?u.href:null}catch{return null}}
