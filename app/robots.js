import { siteBase, absoluteUrl } from '@/lib/seo';
export default function robots(){return siteBase ? {rules:{userAgent:'*',allow:'/'},sitemap:absoluteUrl('/sitemap.xml')} : {rules:{userAgent:'*',disallow:'/'}};}
