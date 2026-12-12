// @ts-check
const { test, expect } = require('@playwright/test');

const route = '/tools/compare';
const pair = 'lars-ulrich-vs-dave-lombardo';
const canonical = 'https://metalforge.io' + route;
const heading = page => page.getByRole('heading', {name:'Compare drum kits', level:1});
const button = (page,name) => page.getByRole('button', {name,exact:typeof name === 'string'});
const metadata = page => page.locator('link[rel="canonical"]');

test.beforeEach(async ({page, baseURL}) => {
  const origin = new URL(baseURL).origin;
  // Do not load analytics or open a third-party retailer.
  await page.route('**/*', req => new URL(req.request().url()).origin === origin ? req.continue() : req.abort());
});

for (const [width, colorScheme] of [[390,'light'],[1280,'dark']]) {
  test(`select, swap, restore and clear a matchup at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({colorScheme});
    await page.goto(route + '?ci_test=true', {waitUntil:'domcontentloaded'});
    await expect(heading(page)).toBeVisible();
    await expect(page).toHaveTitle(/Gear Comparison Tool/i);
    await expect(metadata(page)).toHaveAttribute('href',canonical);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',/Compare.*drummers/i);
    await expect(page.getByText('Select two drummers to compare', {exact:false})).toBeVisible();
    await button(page,'Select drummer 1').click();
    const modal = page.getByRole('dialog');
    const search = modal.getByRole('searchbox');
    await search.fill('metallica');
    await modal.getByRole('button',{name:/Lars Ulrich/}).click();
    await expect(page).toHaveURL(/[?&]d1=lars-ulrich/);
    await button(page,'Select drummer 2').click();
    await search.fill('lars ulrich');
    await expect(modal.getByRole('button',{name:/Lars Ulrich/})).toHaveCount(0);
    await search.fill('lombardo');
    await search.press('Enter');
    await expect(modal).toHaveCount(0);
    await expect(page).toHaveURL(/\/tools\/compare\/lars-ulrich-vs-dave-lombardo\?ci_test=true$/);
    await expect(metadata(page)).toHaveAttribute('href',canonical + '/' + pair);
    await expect(page).toHaveTitle(/Lars Ulrich vs Dave Lombardo/);
    await expect(page.getByRole('heading',{name:'Gear breakdown'})).toBeVisible();
    const breakdown = page.locator('.gc-breakdown');
    await expect(breakdown.getByText(/^€[\d,.]+$/)).toHaveCount(2);
    await expect(breakdown).not.toContainText('[object Object]');
    await expect(breakdown).not.toContainText('NaN');
    await expect(breakdown).toContainText('Tama Starclassic Maple');
    const drums = breakdown.locator('details').first();
    await expect(drums.getByText('Both use Tama')).toBeVisible();
    const affiliate = drums.getByRole('link',{name:/Shop Tama/}).first();
    await expect(affiliate).toHaveAttribute('href',/thomann.*utm_campaign=drums/);
    await drums.locator('summary').click();
    await expect(affiliate).toBeHidden();
    await drums.locator('summary').click();
    await expect(affiliate).toBeVisible();
    expect(await page.locator('.gc-page').evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    await button(page,'Switch drummers').click();
    await expect(page).toHaveURL(/dave-lombardo-vs-lars-ulrich/);
    await expect(page.locator('.gc-labels strong').first()).toHaveText('Dave Lombardo');
    await page.goBack();
    await expect(page.locator('.gc-labels strong').first()).toHaveText('Lars Ulrich');
    await button(page,'Clear selection').click();
    await expect(page).toHaveURL(/\/tools\/compare\?ci_test=true$/);
    await expect(metadata(page)).toHaveAttribute('href',canonical);
    await expect(button(page,'Select drummer 1')).toBeVisible();
    await expect(breakdown).toHaveCount(0);
  });
}

test('popular links, accessible picker and random pair work without repeated history entries', async ({page}) => {
  await page.goto(route+'?ci_test=true');
  const links = page.locator('#gc-pairings a:visible');
  await expect(links).toHaveCount(6);
  await button(page,'Show all 20').click();
  await expect(links).toHaveCount(20);
  const match = page.getByRole('link',{name:'Lars Ulrich vs Dave Lombardo'});
  await expect(match).toHaveAttribute('href',route+'/'+pair);
  await match.click();
  await expect(page.getByRole('heading',{name:'Gear breakdown'})).toBeVisible();
  await button(page,/Change drummer 1, Lars Ulrich/).click();
  await page.getByRole('dialog').getByRole('searchbox').fill('rudinger');
  await expect(page.getByRole('dialog').getByRole('button',{name:/Alex Rüdinger/})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await button(page,'Random matchup').click();
  await expect(page).not.toHaveURL(/lars-ulrich-vs-dave-lombardo/);
  const [a,b] = new URL(page.url()).pathname.split('/').pop().split('-vs-');
  expect(a).toBeTruthy();
  expect(b).toBeTruthy();
  expect(a).not.toEqual(b);
  await expect(page.getByRole('heading',{name:'Gear breakdown'})).toBeVisible();
  await page.goBack();
  await expect(metadata(page)).toHaveAttribute('href',canonical+'/'+pair);
  await page.goBack();
  await expect(button(page,'Select drummer 1')).toBeVisible();
  await expect(page.getByRole('link',{name:/Back to tools/i})).toHaveAttribute('href','/tools');
});

test('profile preselection, short URLs and copy fallback all point to the canonical matchup', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator,'clipboard',{value:undefined}));
  await page.goto(route+'?ci_test=true&d1=lars-ulrich');
  await expect(button(page,/Change drummer 1, Lars Ulrich/)).toBeVisible();
  await expect(button(page,'Select drummer 2')).toBeVisible();
  await page.goto('/compare/'+pair+'?ci_test=true');
  await expect(heading(page)).toBeVisible();
  await expect(metadata(page)).toHaveAttribute('href',canonical+'/'+pair);
  await button(page,'Copy link').click();
  await expect(page.getByRole('textbox',{name:'Comparison link'})).toHaveValue(canonical+'/'+pair);
  await expect(page.getByRole('link',{name:'Beginner guide →'})).toHaveAttribute('href','/guides/beginner-metal-drummer-setup');
  await expect(page.getByRole('link',{name:'Kit builder →'})).toHaveAttribute('href','/kit-builder');
  await expect(page.locator('.gc-breakdown a').first()).toHaveAttribute('href','/drummer/lars-ulrich');
  await page.goto('/compare?ci_test=true&d1=lars-ulrich&d2=dave-lombardo');
  await expect(page).toHaveURL(/\/compare\/lars-ulrich-vs-dave-lombardo\?ci_test=true$/);
});

test('failed lookups retry and unknown gear never contributes an estimated cost', async ({page}) => {
  let failed = false;
  await page.route('**/api/drummers/4', req => {
    if (failed) return req.fallback();
    failed = true;
    return req.fulfill({status:503,body:'Unavailable'});
  });
  await page.goto(route+'/'+pair+'?ci_test=true');
  await button(page,'Retry').click();
  await expect(page.getByRole('heading',{name:'Gear breakdown'})).toBeVisible();
  await page.goto(route+'/lars-ulrich-vs-isaac-lamb?ci_test=true');
  await expect(page.locator('.gc-breakdown')).toContainText('0 categories priced');
  await expect(page.locator('.gc-breakdown')).not.toContainText('difference');
  await page.goto(route+'/lars-ulrich-vs-lars-ulrich?ci_test=true');
  await expect(page.getByText(/This pairing isn’t available/)).toBeVisible();
  await expect(button(page,'Select drummer 2')).toBeVisible();
});

test('notes and votes stay local to the same pair including when swapped', async ({page}) => {
  await page.goto(route+'/'+pair+'?ci_test=true');
  const picks = page.locator('.gc-extra');
  await button(picks,'Lars Ulrich').click();
  await picks.locator('summary').click();
  await picks.getByRole('textbox',{name:'Note'}).fill('Check the snare size');
  await button(picks,'Save note').click();
  await expect(picks).toContainText('Check the snare size');
  await button(page,'Switch drummers').click();
  await expect(button(picks,/Lars Ulrich/)).toHaveAttribute('aria-pressed','true');
  await expect(picks).toContainText('My notes (1)');
  await page.getByRole('link',{name:'Joey Jordison vs Lars Ulrich'}).click();
  await expect(picks).toContainText('My notes (0)');
  await expect(button(picks,/Lars Ulrich/)).toHaveAttribute('aria-pressed','false');
});

test('short branded comparisons and three-player shares open the right page', async ({page}) => {
  await page.goto('/compare/tama-vs-pearl?ci_test=true');
  await expect(page.getByText('Tama vs Pearl Drums', {exact:true}).first()).toBeVisible();
  await expect(heading(page)).toHaveCount(0);
  await page.goto('/compare?ci_test=true&d1=lars-ulrich&d2=dave-lombardo&d3=tomas-haake');
  await expect(page).toHaveTitle(/Lars Ulrich vs Dave Lombardo vs Tomas Haake/);
  await expect(page).toHaveURL(/ci_test=true&d1=1&d2=4&d3=5/);
  await page.reload();
  await expect(page).toHaveTitle(/Lars Ulrich vs Dave Lombardo vs Tomas Haake/);
});

test('share copies a clean URL and late server responses cannot replace a new pair', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator,'clipboard',{value:{
    writeText: async url => sessionStorage.setItem('test-copied',url),
  }}));
  let release;
  const late = new Promise(resolve => { release = resolve; });
  await page.route('**/api/drummers/4', async req => { await late; await req.fallback(); });
  await page.goto(route+'/'+pair+'?ci_test=true&utm_source=test',{waitUntil:'domcontentloaded'});
  await page.getByRole('link',{name:'Joey Jordison vs Lars Ulrich'}).click();
  release();
  await expect(page.locator('.gc-breakdown')).toContainText('Pearl Reference Series');
  await expect(page.locator('.gc-breakdown')).not.toContainText('Dave Lombardo');
  await button(page,'Copy link').click();
  await expect(button(page,'Link copied')).toBeVisible();
  expect(await page.evaluate(()=>sessionStorage.getItem('test-copied'))).toEqual(canonical+'/joey-jordison-vs-lars-ulrich');
});
