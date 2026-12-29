// Screenshots every page at three widths in both modes, and checks accessibility,
// overflow, console errors, keyboard focus, links, and use without JavaScript.
// Usage: pnpm check [folder]     Screenshots go to .check/
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { mkdir, readdir } from 'node:fs/promises';
import { serve } from './serve.mjs';

const dir = process.argv[2] ?? 'dist';
const pages = (await readdir(dir, { recursive: true })).filter((f) => f.endsWith('index.html')).map((f) => '/' + f.replace(/index\.html$/, ''));
await mkdir('.check', { recursive: true });
const site = await serve(dir), browser = await chromium.launch();
const problems = [];
const jobs = pages.flatMap((p) => [375, 768, 1440].flatMap((w) => ['light', 'dark'].map((c) => [p, w, c])));

async function visit([p, width, colorScheme]) {
  const name = `${p === '/' ? 'home' : p.slice(1, -1).replaceAll('/', '-')}-${width}-${colorScheme}`;
  const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme });
  const page = await context.newPage();
  page.on('pageerror', (e) => problems.push(`${name}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && problems.push(`${name}: ${m.text()}`));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${name}: ${r.status()} ${r.url()}`));
  await page.goto(site.url + p);
  await page.waitForTimeout(p === '/' ? 4000 : 200);
  await page.screenshot({ path: `.check/${name}.png`, fullPage: true });
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.push(`${name}: scrolls sideways`);
  for (const v of (await new AxeBuilder({ page }).analyze()).violations) problems.push(`${name}: ${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`);
  if (width === 1440 && colorScheme === 'light') {
    const count = await page.locator('a:visible, button:visible').count();
    const seen = new Set();
    for (let i = 0; i < count; i++) {
      await page.keyboard.press('Tab');
      const f = await page.evaluate(() => { const e = document.activeElement; return { id: [...document.querySelectorAll('a,button')].indexOf(e), ring: getComputedStyle(e).outlineStyle !== 'none' }; });
      if (!f.ring) problems.push(`${name}: no focus ring on item ${f.id}`);
      seen.add(f.id);
    }
    if (seen.size !== count) problems.push(`${name}: tab reached ${seen.size} of ${count}`);
    for (const href of await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href'))))
      if ((await context.request.get(site.url + href)).status() !== 200) problems.push(`${name}: broken link ${href}`);
  }
  await context.close();
}

async function noScript() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(site.url + '/');
  await page.screenshot({ path: '.check/home-no-js.png', fullPage: true });
  if (await page.locator('.pond button').isVisible()) problems.push('no-js: dead Pause button');
  if (!(await page.locator('.lodge').isVisible())) problems.push('no-js: lodge missing');
  await context.close();
}

const queue = [noScript, ...jobs.map((j) => () => visit(j))];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await queue.shift()(); }));
await browser.close(); site.close();
console.log(`${pages.length} pages, ${jobs.length + 1} views`);
console.log(problems.length ? problems.join('\n') : 'No problems found');
process.exitCode = problems.length ? 1 : 0;
