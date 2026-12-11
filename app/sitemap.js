import { navPages, settings } from '@/lib/catalog';
import { safeUrl } from '@/lib/order';
import { siteBase, absoluteUrl } from '@/lib/seo';
import {publicCatalog} from '@/lib/server/catalog';
export default async function sitemap(){
  const {products}=await publicCatalog();
  if(!siteBase)return [];
  const excluded = new Set(['/cart','/wishlist', ...(!safeUrl(settings.apk) ? ['/download-app'] : [])]);
  return [...new Set([...navPages.map(([path])=>path).filter(path=>!excluded.has(path)), ...products.map(p=>`/products/${p.id}`)])].map(path=>({url:absoluteUrl(path)}));
}
