const { test, expect } = require('@playwright/test');

for (const width of [390, 1280]) {
  test(`drummer links, filters and canonicals at ${width}px`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => localStorage.setItem('metalforge_newsletter_dismissed', String(Date.now())));
    const origin = new URL(baseURL).origin;
    await page.route('**/*', route => new URL(route.request().url()).origin === origin
      ? route.continue() : route.abort());
    await page.goto('/drummers?ci_test=true', { waitUntil: 'domcontentloaded' });
    const canonical = page.locator('link[rel="canonical"]');
    const cards = page.locator('a[href^="/drummer/"][aria-label^="View "]');
    const search = page.getByLabel('Search drummers, bands or genres', { exact: true });
    const checkWidth = async () => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    };
    await expect(search).toBeVisible();
    await expect(cards.first()).toBeVisible();
    await expect(canonical).toHaveAttribute('href', 'https://metalforge.io/drummers');
    const total = await cards.count();
    expect(total).toBeGreaterThan(60);
    await checkWidth();
    if (width < 768) await page.getByRole('button', { name: /Show Filters/ }).click();
    await page.getByRole('combobox', { name: 'Sort' }).selectOption('name-desc');
    await page.getByRole('combobox', { name: 'Brand' }).selectOption('tama');
    await page.getByRole('button', { name: 'Thrash Metal', exact: true }).click();
    await checkWidth();
    await search.fill('lars');
    await expect(cards).toHaveCount(1);
    const directory = new URL(page.url());
    expect(directory.searchParams.get('genre')).toBe('thrash');
    expect(directory.searchParams.get('brand')).toBe('tama');
    expect(directory.searchParams.get('sort')).toBe('name-desc');
    expect(directory.searchParams.get('ci_test')).toBeTruthy();
    await expect(cards.first()).toHaveAttribute('href', '/drummer/lars-ulrich');
    await cards.first().click();
    await expect(page.getByTestId('quick-facts')).toBeVisible();
    await expect(page.locator('h1')).toHaveText('Lars Ulrich');
    await expect(canonical).toHaveAttribute('href', 'https://metalforge.io/drummer/lars-ulrich');
    await checkWidth();
    const photo = page.locator('img[alt*="Lars Ulrich"]').first();
    await expect(photo).toBeVisible();
    expect((await photo.boundingBox()).y).toBeLessThan((await page.getByTestId('quick-facts').boundingBox()).y);
    await page.getByLabel('Go back to drummer list').click();
    await expect(search).toHaveValue('lars');
    await expect(cards).toHaveCount(1);
    await page.getByText('Clear filters', { exact: true }).click();
    await expect(cards).toHaveCount(total);
    expect(new URL(page.url()).pathname).toBe('/drummers');
    await expect(canonical).toHaveAttribute('href', 'https://metalforge.io/drummers');
  });
}
