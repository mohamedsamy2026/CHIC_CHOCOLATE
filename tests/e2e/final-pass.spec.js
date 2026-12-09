import { test, expect } from '@playwright/test';

const routes = ['/', '/shop', '/custom-box', '/chocolate-dates', '/assorted-boxes', '/occasions', '/products/dates-25', '/flavors', '/wishlist', '/cart', '/about', '/contact', '/faq', '/privacy', '/delivery-policy', '/download-app'];

test('desktop live search uses fuzzy matching, closes outside, and navigates', async ({page}) => {
  await page.goto('/');
  const input = page.locator('.live-search-desktop input');
  await input.fill('باكج');
  const results = page.locator('.live-search-desktop .live-search-panel');
  await expect(results.locator('.live-search-item').first()).toBeVisible();
  await expect(results.locator('.live-search-item img').first()).toBeVisible();
  await page.locator('.announcement').click();
  await expect(results).toHaveCount(0);
  await input.click();
  await expect(results.locator('.live-search-item').first()).toBeVisible();
  await input.press('Escape');
  await expect(results).toHaveCount(0);
  await input.fill('تمر');
  await expect(results.locator('.live-search-item').first()).toBeVisible();
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(page).toHaveURL(/\/products\//);
});

test('mobile search and customer review arrows', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await page.getByRole('button',{name:'القائمة',exact:true}).click();
  const input = page.locator('.live-search-mobile input');
  await input.fill('فستق');
  const panel = page.locator('.live-search-mobile .live-search-panel');
  await expect(panel.locator('.live-search-item').first()).toBeVisible();
  await panel.locator('.live-search-all').click();
  await expect(page).toHaveURL(/\/shop\?q=/);
  await page.goto('/');
  const prev = page.locator('.reviews-content .carousel-prev');
  const next = page.locator('.reviews-content .carousel-next');
  await next.scrollIntoViewIfNeeded();
  await expect(prev).toBeVisible();
  await expect(next).toBeVisible();
  const initial = await page.locator('.reviews-content .swiper').evaluate(el => el.swiper.realIndex);
  await next.click();
  await expect.poll(() => page.locator('.reviews-content .swiper').evaluate(el => el.swiper.realIndex)).not.toBe(initial);
});

for (const [width, products, reviews] of [[320,2,1],[390,2,1],[700,3,2],[1000,4,3],[1440,4,3],[2560,4,3],[3840,4,3]]) {
  test(`integer Swiper counts and no horizontal overflow at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    const p = page.locator('.featured .swiper');
    const r = page.locator('.reviews-content .swiper');
    await expect.poll(() => p.evaluate(el=>el.swiper?.params.slidesPerView)).toBe(products);
    await expect.poll(() => r.evaluate(el=>el.swiper?.params.slidesPerView)).toBe(reviews);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  });
}

test('all 16 public route types at mobile and wide viewport, no runtime errors', async ({page}) => {
  test.setTimeout(120000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  for (const width of [390,2560]) {
    await page.setViewportSize({width,height:900});
    for (const path of routes) {
      const response=await page.goto(path);
      expect(response.status(),path).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width}: ${path}`).toBe(true);
    }
  }
  await page.goto('/not-an-existing-page');
  await expect(page.getByRole('heading',{name:'404'})).toBeVisible();
  expect(errors).toEqual([]);
});
