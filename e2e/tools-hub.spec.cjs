const { test, expect } = require('@playwright/test');
const { tools } = require('../packages/frontend/tool-links.cjs');

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

async function openTool(page, path) {
  await page.goto(`${path}?ci_test=true`);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://metalforge.io${path}`);
}

test('the tool index links to both instruments and matches its structured data', async ({ page }) => {
  await openTool(page, '/tools');
  const links = page.locator('.mf-tools section a');
  await expect(links).toHaveCount(tools.length);
  const routes = await links.evaluateAll(items => items.map(item => item.getAttribute('href')));
  expect(routes).toEqual(tools.map(item => item.route));
  expect(routes).toContain('/guitar#compare');
  expect(routes).toContain('/tools/compare');
  const schema = JSON.parse(await page.locator('script[data-schema="tools-hub"]').textContent());
  expect(schema.itemListElement.map(item => item.url)).toEqual(routes.map(route => 'https://metalforge.io' + route));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('gear search restores the selected brand, price and order', async ({ page }) => {
  await openTool(page, '/tools/gear-search');
  await page.getByText('Tama', { exact: true }).filter({ visible: true }).first().click();
  await page.getByLabel('Price range').selectOption('budget');
  await page.getByLabel('Sort results').selectOption('price-low');
  await page.getByText('💾 Save').click();
  await page.getByText('Clear filters').click();
  await page.getByText('tama · budget').click();
  await expect(page.getByLabel('Brand', { exact: true })).toHaveValue('tama');
  await expect(page.getByLabel('Price range')).toHaveValue('budget');
  await expect(page.getByLabel('Sort results')).toHaveValue('price-low');
  await page.getByRole('button', { name: 'Remove saved search' }).click();
  await expect(page.getByText('tama · budget')).toHaveCount(0);
});

test('typing spaces in a song name does not measure tempo', async ({ page }) => {
  await openTool(page, '/bpm');
  const search = page.getByPlaceholder('Search songs, bands, drummers...');
  await search.pressSequentially('Master of Puppets');
  await expect(search).toHaveValue('Master of Puppets');
  await expect(page.getByTestId('bpm-value')).toHaveText('Tap here');
});

test('a recommended kit fits the budget and the link restores its parts', async ({ page }) => {
  await openTool(page, '/tools/setup-builder');
  for (const label of ['$1,000 - $2,000', 'Thrash Metal', 'Intermediate', 'Speed']) {
    await page.getByText(label, { exact: true }).click();
  }
  const estimate = page.getByText(/items · .* estimated/);
  const total = Number((await estimate.innerText()).match(/\$([\d,]+)/)[1].replaceAll(',', ''));
  expect(total).toBeGreaterThan(0);
  expect(total).toBeLessThanOrEqual(2000);
  const url = page.url();
  const kit = JSON.parse(new URL(url).searchParams.get('kit'));
  expect(kit.drums).toBeTruthy();
  await page.reload();
  await expect(estimate).toBeVisible();
  await expect(page).toHaveURL(url);
  await expect(page.getByRole('button', { name: /^Remove / }).first()).toBeVisible();
});

test('a drummer can be ranked and removed without dragging', async ({ page }) => {
  await openTool(page, '/tools/tier-list');
  await page.getByLabel('Find a drummer').fill('Lars');
  const rank = page.getByLabel('Rank Lars Ulrich');
  await rank.selectOption('S');
  await page.getByRole('button', { name: 'Remove Lars Ulrich from S' }).click();
  await rank.selectOption('A');
  await expect(page.getByRole('button', { name: 'Remove Lars Ulrich from A' })).toBeVisible();
});

test('kit categories work on touch and a partial kit survives reload', async ({ page }) => {
  await openTool(page, '/kit-builder');
  await page.getByLabel('Start from scratch').click();
  const sticks = page.getByRole('button', { name: 'Sticks', exact: true });
  await sticks.tap();
  await page.getByRole('button', { name: /^Add .* to kit$/ }).first().tap();
  await expect(page).toHaveURL(/[?&]sticks=/);
  const selected = new URL(page.url()).searchParams.get('sticks');
  await page.reload();
  await sticks.tap();
  await expect(page.getByRole('button', { name: /^Remove .* from kit$/ }).first()).toBeVisible();
  expect(new URL(page.url()).searchParams.get('sticks')).toBe(selected);
});

test('photo quiz conceals portraits in answer choices until selection', async ({ page }) => {
  await openTool(page, '/guess-the-kit');
  await page.getByText('Start Photo Quiz', {exact: false}).click();
  await expect(page.getByAltText('Drummer photo challenge')).toHaveCSS('object-fit', 'contain');
  const answers = page.getByRole('button', { name: / from / });
  await expect(answers).toHaveCount(4);
  await expect(answers.locator('img')).toHaveCount(0);
  await answers.first().click();
  await expect(page.getByText('Question 2 of 10')).toBeVisible();
});
