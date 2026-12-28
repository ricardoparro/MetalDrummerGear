const { test, expect } = require('@playwright/test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

// Exercise the server and browser code together without requesting a deployment.
test.beforeEach(async ({ page, baseURL }) => {
  const { renderGuitar } = await import('../api/guitar.js');
  const files = new Map([
    ['/guitar', ['text/html', renderGuitar()]],
    ['/guitar.js', ['text/javascript', readFileSync(join(__dirname, '../public/guitar.js'))]],
    ['/guitar.css', ['text/css', readFileSync(join(__dirname, '../public/guitar.css'))]],
  ]);
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    const asset = files.get(url.pathname);
    if (url.origin !== new URL(baseURL).origin || !asset) return route.abort();
    const [type, body] = asset;
    return route.fulfill({ contentType: type + '; charset=utf-8', body });
  });
  await page.goto('/guitar?ci_test=1');
  await expect(page.locator('#search')).toBeVisible();
});

// More than one player may own the model. Anchor the expectation to the
// source rig, independently of the generated index and its search results.
async function cardFor(page, term, setup) {
  const { rigs } = await import('../lib/guitar/rigs.js');
  const slug = Object.keys(rigs).find((key) =>
    rigs[key].some(({ year, context, gear }) =>
      Object.entries(gear).some(
        ([group, text]) => [year, context, group].join(' · ') === setup && text.includes(term),
      ),
    ),
  );
  expect(slug).toBeTruthy();
  return page.locator('.card[href="/guitar/' + slug + '"]');
}

test('a unique gear match identifies its setup and never becomes searchable text', async ({ page }) => {
  const input = page.locator('#search');
  const cues = page.locator('.rig-match:visible');
  for (const [term, setup] of [
    ['Maxon TS808', '2008 · Studio · Pedals'],
    ['Blackstar Series One 200', '2010 · Studio · Amps'],
  ]) {
    const card = await cardFor(page, term, setup);
    await input.fill('  ' + term.toUpperCase() + ' ');
    await expect(card).toBeVisible();
    await expect(card.locator('.rig-match:visible')).toHaveText('Match in ' + setup);
    await input.fill(setup);
    await expect(page.locator('.card:visible')).toHaveCount(0);
    await expect(cues).toHaveCount(0);
  }
  await page.locator('#clear').click();
  await expect(input).toHaveValue('');
  await expect(page.locator('.card[hidden]')).toHaveCount(0);
  await expect(cues).toHaveCount(0);
});

test('partial, repeated, numeric and artist matches keep results without a misleading cue', async ({
  page,
}) => {
  const input = page.locator('#search');
  const card = await cardFor(page, 'Maxon TS808', '2008 · Studio · Pedals');
  for (const term of ['Maxon TS80', 'Rockerverb', 'Herbert', '2008', await card.locator('h2').innerText()]) {
    await input.fill(term);
    await expect(card).toBeVisible();
    await expect(card.locator('.rig-match')).toBeHidden();
  }
  await input.fill('Maxon TS808');
  const toggle = page.locator('#toggle-filters');
  if (await toggle.isVisible()) await toggle.click();
  const otherCount = await page
    .locator('#strings option')
    .evaluateAll(
      (options, current) => options.find((o) => o.value && o.value !== current).value,
      await card.getAttribute('data-strings'),
    );
  await page.locator('#strings').selectOption(otherCount);
  await expect(card).toBeHidden();
  await expect(card.locator('.rig-match')).toHaveText('');
  await page.locator('#strings').selectOption('');
  await expect(card.locator('.rig-match')).toBeVisible();
});
