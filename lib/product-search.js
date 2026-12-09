import { products, categories, flavors } from './catalog.js';
import { matchesSearch, normalizeSearch } from './search.js';

const flavorText = flavors.map(x => `${x.name} ${x.id}`).join(' ');
const index = new Map(products.map(p => [p.id, normalizeSearch([
  p.name, p.description, categories.find(c => c.id === p.category)?.name,
  p.pieces, p.category === 'custom' ? flavorText : '',
].filter(Boolean).join(' '))]));

export function matchesProduct(product, query) {
  return matchesSearch(index.get(product.id) || product.name, query);
}

export function searchProducts(query) {
  const q = normalizeSearch(query);
  if (!q) return [];
  const rank = p => {
    const name = normalizeSearch(p.name);
    return name === q ? 0 : name.startsWith(q) ? 1 : name.includes(q) ? 2 : 3;
  };
  return products.filter(p => matchesProduct(p, q)).sort((a,b) => rank(a)-rank(b));
}
