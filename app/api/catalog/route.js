import {publicCatalog} from '@/lib/server/catalog';
export async function GET(){try{return Response.json(await publicCatalog(),{headers:{'Cache-Control':'no-store'}});}catch{return Response.json({error:'تعذر تحميل الكتالوج.'},{status:503});}}
