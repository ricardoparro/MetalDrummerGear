// Run after npm run build. Uses localhost and a test store; never sends messages.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';
import { createNewsletterHandler } from '../api/newsletter/subscribe.js';
import guitar from '../api/guitar.js';
import init from '../api/init/index.js';
import { QUIZ_QUESTIONS } from '../packages/frontend/data/quizData.js';
import { createTestStore } from '../tests/helpers/newsletter-store.mjs';

const dist = fileURLToPath(new URL('../packages/frontend/dist/', import.meta.url));
await stat(path.join(dist, 'index.html'));
let store = null;
const submissions = [];
const testDatabase = await createTestStore();
const handler = createNewsletterHandler({ getStore: async () => store, notify: async () => false });
const types = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    res.status = code => { res.statusCode = code; return res; };
    res.json = body => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)); };
    req.query = Object.fromEntries(url.searchParams);
    if (url.pathname === '/api/newsletter/subscribe') {
      let body = '';
      for await (const chunk of req) body += chunk;
      req.body = JSON.parse(body);
      submissions.push(req.body);
      return await handler(req, res);
    }
    if (url.pathname === '/guitar' || url.pathname.startsWith('/guitar/')) {
      res.send = html => res.end(html);
      req.query = url.pathname === '/guitar' ? { hub: '1' } : { slug: url.pathname.split('/')[2] };
      return guitar(req,res);
    }
    if (url.pathname === '/api/init') return init(req, res);
    let file = path.resolve(dist, '.' + decodeURIComponent(url.pathname));
    if (file !== path.resolve(dist) && !file.startsWith(dist)) return res.status(403).end();
    if (!(await stat(file).catch(() => null))?.isFile()) file = path.join(dist, 'index.html');
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    res.end(await readFile(file));
  } catch (error) {
    res.statusCode = 500;
    res.end(error.message);
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await context.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await context.addInitScript(() => localStorage.setItem('metalforge_subscribed', 'true'));
  await page.goto(`${origin}/?ci_test=1`);
  const email = page.getByRole('textbox', { name: 'Email address for newsletter signup' });
  const guitarTab = page.getByRole('button', {name:'Guitar',exact:true});
  await email.fill('footer@example.com');
  await page.locator('input[type=checkbox]').check();
  await guitarTab.click();
  await expect(page.locator('input[type=checkbox]')).not.toBeChecked();
  await expect(page.getByText('Behind the Riff',{exact:true})).toBeVisible();
  await page.getByRole('group',{name:'Monthly newsletter'}).screenshot({path:'/tmp/mf-news-tabs.png'});
  await page.getByRole('button',{name:'Drums',exact:true}).click();
  await expect(email).toHaveValue('footer@example.com');
  await page.getByRole('button', { name: 'Subscribe to newsletter', exact: true }).click();
  await expect(page.getByText('Please agree to receive emails to subscribe')).toBeVisible();
  assert.equal(submissions.length, 0);
  await page.locator('input[type=checkbox]').check();
  await page.getByRole('button', { name: 'Subscribe to newsletter', exact: true }).click();
  await expect(page.getByText('Signups are temporarily unavailable. Please try again later.')).toBeVisible();
  assert.equal(await page.evaluate(() => localStorage.getItem('metalforge_newsletter_saved_v1')), null);
  store = testDatabase.store;
  await page.getByRole('button', { name: 'Subscribe to newsletter', exact: true }).click();
  await expect(page.getByText("You're on the list. Look out for Behind the Kit, our metal drumming roundup.")).toBeVisible();
  assert.equal((await store.query('SELECT source FROM metalforge_newsletter.newsletter_subscribers WHERE email=$1', ['footer@example.com']))[0].source, 'homepage');
  await expect(page.getByText('🤘 Take Quiz', { exact: true })).toHaveCount(0);
  await page.screenshot({ path: '/tmp/metalforge-newsletter-audit-mobile.png', fullPage: true });

  // Reload with the legacy drummer confirmation. The guitar form still works.
  await page.reload();
  await expect(guitarTab).toHaveAttribute('aria-pressed','true');
  await email.fill('footer@example.com');
  await page.locator('input[type=checkbox]').check();
  await page.getByRole('button',{name:'Subscribe to newsletter',exact:true}).click();
  await expect(page.getByText(/You're on the list. Look out for Behind the Riff/)).toBeVisible();
  assert.equal(await store.activeCount('guitar'),1);
  assert.equal(await store.activeCount('drums'),1);
  await page.goto(`${origin}/guitar?ci_test=1`);
  await expect(page.getByText(/on the list for Behind the Riff/)).toBeVisible();
  await expect(email).not.toBeVisible();
  for (const [path,source,width] of [['/guitar','guitar_directory',390],['/guitar/james-hetfield','guitar_profile',1200]]) {
    await page.evaluate(()=>localStorage.removeItem('metalforge_newsletter_guitar_saved_v1'));
    await page.setViewportSize({width,height:844});
    await page.goto(`${origin}${path}?ci_test=1`);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    await email.fill(source+'@example.com');
    await page.locator('#newsletter').screenshot({path:`/tmp/mf-${source}.png`});
    const before = submissions.length;
    await page.getByRole('button',{name:'Subscribe to newsletter'}).click();
    assert.equal(submissions.length,before);
    await page.locator('#newsletter input[type=checkbox]').check();
    await page.getByRole('button',{name:'Subscribe to newsletter'}).click();
    await expect(page.getByText(/You're on the list. Look out for Behind the Riff/)).toBeVisible();
    assert.equal(submissions.at(-1).instrument,'guitar');
    assert.equal(submissions.at(-1).source,source);
  }
  assert.equal(await store.activeCount('guitar'),3);
  assert.equal(await store.activeCount('drums'),1);
  await page.setViewportSize({width:390,height:844});
  // Complete the quiz with a dismissed footer: its embedded form must still work.
  await page.evaluate(() => {
    localStorage.removeItem('metalforge_newsletter_saved_v1');
    localStorage.setItem('metalforge_newsletter_dismissed', String(Date.now() + 86400000));
  });
  await page.goto(`${origin}/quiz?ci_test=1&subscribed=true`);
  await page.getByText('🤘 Start Quiz', { exact: true }).click();
  for (const question of QUIZ_QUESTIONS) {
    await expect(page.getByText(question.question, { exact: true })).toBeVisible();
    await page.getByText(question.options[0].label, { exact: true }).click();
  }
  await email.fill('quiz@example.com');
  await page.locator('input[type=checkbox]').check();
  await page.getByRole('button', { name: 'Subscribe to newsletter', exact: true }).click();
  await expect(page.getByText("You're on the list. Look out for Behind the Kit, our metal drumming roundup.")).toBeVisible();
  assert.equal((await store.query('SELECT source FROM metalforge_newsletter.newsletter_subscribers WHERE email=$1', ['quiz@example.com']))[0].source, 'quiz');
  assert.equal((await store.activeSubscribers()).length, 2);
  const match = new URL(page.url()).searchParams.get('match');
  assert.ok(match);
  // Previously shared result/drummer URLs must still open the saved result.
  for (const legacyParam of ['result', 'drummer']) {
    await page.goto(`${origin}/quiz?ci_test=1&${legacyParam}=${match}`);
    await expect(page.getByText("✓ You're on the list. Look out for Behind the Kit, our metal drumming roundup.")).toBeVisible();
  }
  assert.deepEqual(errors, []);
  console.log('PASS: monthly edition selector, separate subscriptions, guitar directory and profile, mobile footer consent, storage outage/retry, success, quiz signup, source attribution, and no runtime errors.');
} finally {
  await browser.close();
  await testDatabase.close();
  await new Promise(resolve => server.close(resolve));
}
