import { test } from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../lib/catalog.js';
import { searchProducts, matchesProduct } from '../lib/product-search.js';
import { normalizeSearch } from '../lib/search.js';
import { pageMetadata, productSchema, homeSchema, jsonLd } from '../lib/seo.js';

test('live suggestions and catalog use identical fuzzy matches', () => {
  for (const query of ['تمر','باكج','شوكلاطه','فستق','٢٥','assorted','ضيافه']) {
    assert.deepEqual(new Set(searchProducts(query).map(p=>p.id)), new Set(products.filter(p=>matchesProduct(p,query)).map(p=>p.id)));
  }
});
test('Arabic numbers, misspellings, empty input and no results', () => {
  assert.equal(normalizeSearch('٢٥'), '25');
  assert.ok(searchProducts('باكج').length);
  assert.ok(searchProducts('فستق').some(p=>p.category==='custom'));
  assert.deepEqual(searchProducts('   '), []);
  assert.deepEqual(searchProducts('zzzzzzzzzzzz'), []);
});
test('unconfigured domain stays noindex and schema is not fabricated', () => {
  if (!process.env.NEXT_PUBLIC_SITE_URL) {
    assert.equal(pageMetadata('/shop','المتجر','وصف').robots.index,false);
    assert.equal(homeSchema(),null);
    assert.equal(productSchema(products[0]),null);
  }
  assert.equal(pageMetadata('/cart','سلة','وصف',{index:false}).robots.index,false);
  assert.ok(!jsonLd({text:'</script>'}).includes('<'));
});

test('configured HTTPS domain generates canonicals, valid offers and no generic instagram profile', async () => {
  const { execFileSync } = await import('node:child_process');
  const result = execFileSync(process.execPath, ['--input-type=module','-e',`
    import {pageMetadata, productSchema, homeSchema} from './lib/seo.js';
    import {products} from './lib/catalog.js';
    const standard=productSchema(products.find(p=>p.id==='dates-25'))['@graph'][0];
    const variable=productSchema(products.find(p=>p.id==='custom-chocolate'))['@graph'][0];
    console.log(JSON.stringify({meta:pageMetadata('/shop','المتجر','وصف'),standard,variable,home:homeSchema()}));
  `],{encoding:'utf8',env:{...process.env,NEXT_PUBLIC_SITE_URL:'https://example.com'}});
  const {meta,standard,variable,home}=JSON.parse(result);
  assert.equal(meta.alternates.canonical,'https://example.com/shop');
  assert.equal(meta.robots.index,true);
  assert.equal(standard.offers.price,75);
  assert.equal(standard.offers.priceCurrency,'ILS');
  assert.equal(variable.offers,undefined);
  assert.ok(!(home['@graph'][0].sameAs||[]).some(x=>new URL(x).hostname==='www.instagram.com' && new URL(x).pathname==='/'));
});
