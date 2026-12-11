import { products, categories, flavors } from './catalog.js';
import { matchesSearch, normalizeSearch } from './search.js';
export function matchesProduct(product, query, categoryList=categories, flavorList=flavors) {
  return matchesSearch(normalizeSearch([product.name,product.description,categoryList.find(c=>c.id===product.category)?.name,product.pieces,product.category==='custom'?flavorList.map(f=>f.name).join(' '):''].filter(Boolean).join(' ')),query);
}
export function searchProducts(query, productList=products, categoryList=categories, flavorList=flavors) {
  const q=normalizeSearch(query);if(!q)return [];
  const rank=p=>{const n=normalizeSearch(p.name);return n===q?0:n.startsWith(q)?1:n.includes(q)?2:3;};
  return productList.filter(p=>matchesProduct(p,q,categoryList,flavorList)).sort((a,b)=>rank(a)-rank(b));
}
