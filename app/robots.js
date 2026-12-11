import { siteBase, absoluteUrl } from '@/lib/seo';
export default function robots(){return siteBase ? {rules:{userAgent:'*',allow:'/',disallow:['/admin','/admin-ui/','/api/']},sitemap:absoluteUrl('/sitemap.xml')} : {rules:{userAgent:'*',disallow:'/',disallow:['/admin','/admin-ui/','/api/']}};}
