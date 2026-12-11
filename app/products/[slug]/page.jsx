import { notFound } from 'next/navigation';
import { ProductDetails } from '@/components/shop';
import { publicCatalog } from '@/lib/server/catalog';
import { pageMetadata, productSchema, jsonLd } from '@/lib/seo';
export const dynamicParams=true;
export async function generateMetadata({params}) {
  const {slug}=await params;
  const {products}=await publicCatalog();
  const p=products.find(x=>x.id===slug);
  if(!p)return {title:'المنتج غير موجود', robots:{index:false,follow:false}};
  return pageMetadata(`/products/${p.id}`, p.name, `${p.description}${p.pieces ? ` ${p.pieces} قطعة.` : ''} اطلب عبر واتساب مع التوصيل لجميع مناطق فلسطين.`, {image:p.image});
}
export default async function Page({params}) {
  const {slug}=await params;
  const {products}=await publicCatalog();
  const p=products.find(x=>x.id===slug);
  if(!p)notFound();
  const schema=productSchema(p);
  return <>{schema&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}}/>}<ProductDetails product={p}/></>;
}
