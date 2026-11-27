// Opens a visible Chrome window at the KwikPOS Live login page.
// Sign in manually; the session is saved to .auth/ for the screenshot script.
import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = 'https://insights.kwikpos.ph/kwikpos-live-sales/';
fs.mkdirSync('.auth', { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto(BASE + '#/login');
console.log('Waiting for you to sign in (up to 15 minutes)...');

await page.waitForURL(u => !u.hash.includes('login'), { timeout: 15 * 60 * 1000 });
await page.waitForLoadState('networkidle').catch(() => {});
await page.waitForTimeout(4000);

await context.storageState({ path: '.auth/state.json' });
const session = await page.evaluate(() => JSON.stringify(sessionStorage));
fs.writeFileSync('.auth/session.json', session);

// Record the menu so screenshots can be mapped to manual topics.
const links = await page.evaluate(() =>
  [...document.querySelectorAll('a')]
    .map(a => ({ text: a.innerText.trim().replace(/\s+/g, ' '), href: a.getAttribute('href') || '', router: a.getAttribute('ng-reflect-router-link') || '' }))
    .filter(l => l.text || l.href));
fs.writeFileSync('.auth/menu.json', JSON.stringify({ url: page.url(), links }, null, 2));
fs.writeFileSync('.auth/home.html', await page.content());
console.log('Signed in. Landed on', page.url(), '- saved', links.length, 'links.');
await browser.close();
