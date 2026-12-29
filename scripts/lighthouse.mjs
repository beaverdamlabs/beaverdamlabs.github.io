// Runs Lighthouse (mobile) on each page, one at a time so results stay reliable.
// Usage: pnpm lighthouse [folder]
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from 'playwright';
import { readdir } from 'node:fs/promises';
import { serve } from './serve.mjs';

const dir = process.argv[2] ?? 'dist';
const pages = (await readdir(dir, { recursive: true })).filter((f) => f.endsWith('index.html')).map((f) => '/' + f.replace(/index\.html$/, ''));
const site = await serve(dir);
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new'] });
for (const p of pages) {
  const { lhr } = await lighthouse(site.url + p, { port: chrome.port, logLevel: 'error' });
  console.log(p, Object.values(lhr.categories).map((c) => `${c.title} ${Math.round(c.score * 100)}`).join(', '), `| LCP ${lhr.audits['largest-contentful-paint'].displayValue}, TBT ${lhr.audits['total-blocking-time'].displayValue}, CLS ${lhr.audits['cumulative-layout-shift'].displayValue}`);
  for (const a of Object.values(lhr.audits)) if (a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative') console.log('   ', a.id, a.displayValue ?? '', a.id === 'bf-cache' ? a.details.items.map((i) => i.reason).join('; ') : '');
}
await chrome.kill(); site.close();
