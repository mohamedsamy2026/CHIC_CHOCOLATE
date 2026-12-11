import { settings, photo, brand } from './catalog.js';
import { safeUrl } from './order.js';

export const siteName = 'CHIC CHOCOLATE';
export const siteBase = safeUrl(settings.url);
export const absoluteUrl = path => siteBase ? new URL(path, siteBase).href : undefined;
export const homeTitle = 'CHIC CHOCOLATE | شوكولاتة فاخرة وهدايا في فلسطين';
export const homeDescription = 'متجر CHIC CHOCOLATE للشوكولاتة الفاخرة والتمر المغطس والهدايا المخصصة. صمم علبتك واطلب عبر واتساب مع التوصيل لجميع مناطق فلسطين.';

export function pageMetadata(path, title, description, { image = photo('Hero_Box_Photography'), index = true, absolute = false } = {}) {
  const canonical = absoluteUrl(path);
  const socialTitle = absolute ? title : `${title} | ${siteName}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    robots: { index: Boolean(siteBase && index), follow: Boolean(siteBase) },
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: { type: 'website', locale: 'ar_PS', siteName, title: socialTitle, description,
      ...(canonical ? { url: canonical, images: [{ url: absoluteUrl(image), alt: title }] } : {}) },
    twitter: { card: 'summary_large_image', title: socialTitle, description,
      ...(siteBase ? { images: [absoluteUrl(image)] } : {}) },
  };
}

export function homeSchema() {
  if (!siteBase) return null;
  const url = absoluteUrl('/');
  // A generic social-network homepage is not a verified business profile.
  const socials = [settings.instagram, settings.snapchat].filter(value => {
    const safe = safeUrl(value);
    return safe && new URL(safe).pathname.replace(/\//g, '').length > 0;
  });
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': `${url}#organization`, name: siteName, url,
      logo: absoluteUrl(brand('CHIC_Original_Logo')), ...(socials.length ? { sameAs: socials } : {}) },
    { '@type': 'WebSite', '@id': `${url}#website`, name: siteName, url, inLanguage: 'ar', publisher: { '@id': `${url}#organization` } },
  ] };
}

export function productSchema(p) {
  if (!siteBase) return null;
  const url = absoluteUrl(`/products/${p.id}`);
  const product = { '@type': 'Product', '@id': `${url}#product`, name: p.name,
    description: p.description, image: absoluteUrl(p.image), sku: p.id, url, brand: { '@type': 'Brand', name: siteName } };
  // The custom builder charges per piece and options need confirmation; do not publish a fixed-price offer for it.
  if (!['custom','occasions'].includes(p.category)) {
    const offer = price => ({ '@type': 'Offer', price, priceCurrency: 'ILS', url,
      availability: `https://schema.org/${p.available ? 'InStock' : 'OutOfStock'}` });
    product.offers = p.prices ? Object.entries(p.prices).map(([size,price]) => ({ ...offer(price), name: size === 'small' ? 'حبة صغيرة' : 'حبة كبيرة' })) : offer(p.price);
  }
  return { '@context': 'https://schema.org', '@graph': [product, {
    '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'المتجر', item: absoluteUrl('/shop') },
      { '@type': 'ListItem', position: 3, name: p.name, item: url },
    ],
  }] };
}
export const jsonLd = value => JSON.stringify(value).replace(/</g, '\\u003c');
