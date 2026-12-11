import { siteBase, absoluteUrl } from '@/lib/seo';
export default function robots() {
  if (!siteBase) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/admin-ui/', '/api/'] }, sitemap: absoluteUrl('/sitemap.xml') };
}
