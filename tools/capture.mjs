// Visits each KwikPOS Live page (read-only: navigation only, no clicks) and saves a screenshot.
// Usage: node tools/capture.mjs [routeFilter]
import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = 'https://insights.kwikpos.ph/kwikpos-live-sales/';
const OUT = 'public/screenshots';
fs.mkdirSync(OUT, { recursive: true });

const session = JSON.parse(fs.readFileSync('.auth/session.json', 'utf8'));
const menu = JSON.parse(fs.readFileSync('.auth/menu.json', 'utf8'));
const filter = process.argv[2] || '';
// Pages that are not in the menu but are documented in the manual.
const EXTRA_ROUTES = ['#/product/bulkimage'];
const routes = [...new Set([...menu.links.map(l => l.href), ...EXTRA_ROUTES].filter(h => h.startsWith('#/') && h !== '#/login'))]
  .filter(r => r.includes(filter));

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({
  storageState: '.auth/state.json',
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});
await context.addInitScript(s => {
  for (const [k, v] of Object.entries(s)) if (sessionStorage.getItem(k) === null) sessionStorage.setItem(k, v);
}, session);

const page = await context.newPage();
// Stop early if the saved login has expired: the app still loads, but every data request returns 401
// and the screenshots would show empty pages.
let unauthorized = 0;
page.on('response', r => { if (r.status() === 401 && r.url().includes('/kwikpos-live')) unauthorized++; });
async function assertSignedIn() {
  if (unauthorized > 0) {
    console.error('Session expired (the API returned 401). Sign in again with: node tools/login.mjs');
    await browser.close();
    process.exit(2);
  }
}
const results = [];
for (const route of routes) {
  const slug = route.slice(2).replace(/[\/]/g, '-');
  try {
    await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
    await page.mouse.move(900, 650); // keep the hover-expand sidebar closed
    await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(/sales|dashboard|inventory/.test(route) ? 8000 : 4000);
    if (page.url().includes('#/login')) { results.push({ route, slug, error: 'redirected to login' }); continue; }
    await assertSignedIn();
    // Stop the hover-to-expand drawer menu from opening during the full-page capture.
    await page.addStyleTag({ content: '.layout-sidebar{pointer-events:none!important}' });
    await page.mouse.move(1430, 890);
    // Blur anything that looks like an email address (e.g. the signed-in user in the header).
    await page.evaluate(() => {
      const re = /[\w.+-]+@[\w-]+\.[\w.]+/;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const hits = [];
      while (walker.nextNode()) if (re.test(walker.currentNode.nodeValue)) hits.push(walker.currentNode.parentElement);
      for (const el of hits) el.style.filter = 'blur(5px)';
      for (const i of document.querySelectorAll('input')) if (re.test(i.value)) i.style.filter = 'blur(6px)';
    });
    // Grow the viewport to the page height instead of fullPage (fullPage makes the app's menu pop open).
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewportSize({ width: 1440, height: Math.min(Math.max(height, 900), 4000) });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/${slug}.jpg`, type: 'jpeg', quality: 80 });
    await page.setViewportSize({ width: 1440, height: 900 });
    const heading = await page.evaluate(() => (document.querySelector('h1,h2,h3,h4,h5,.card-title,.p-card-title')?.innerText || '').trim().slice(0, 80));
    results.push({ route, slug, heading });
    console.log('ok ', route, '|', heading);
  } catch (e) {
    results.push({ route, slug, error: String(e).slice(0, 200) });
    console.log('ERR', route, String(e).slice(0, 120));
  }
}
fs.writeFileSync('.auth/capture-results.json', JSON.stringify(results, null, 2));
await browser.close();
