// Captures annotated screenshots for the step-by-step guides in src/app/manual/guides.ts.
// For each shot it may open a form with an "Add/New/Create" button, then draws a
// highlight box and a numbered circle over each target. It never types or saves.
// Usage: node tools/guides.mjs [guideIdFilter]
import { chromium } from 'playwright';
import fs from 'node:fs';
import { GUIDES, guideImage } from '../src/app/manual/guides.ts';

const BASE = 'https://insights.kwikpos.ph/kwikpos-live-sales/';
// Buttons that only OPEN a form or panel. Nothing that saves, deletes, pings, syncs or zaps.
const SAFE_OPEN = /^\s*\+?\s*(Add|New|Create)\b|^(Notify When Offline|Shift Settings|Targets & Velocity|Bulk Classifier)$/i;
// Read-only view switches: drill-downs and form tabs.
const SAFE_VIEW_TEXT = /^(Transactions|Product Image|Pricing & Options|Inventory & System|Value Preset|Group Preset|Item Visibility|Create your first group|Go to Source Templates)$/;
// The archive icon only opens a confirmation window; the script never presses its Archive button.
const SAFE_VIEW_SELECTOR = /pi-(cog|bell)\b|^tbody a\.url$|^button\[ptooltip=\"More Actions\"\]$|^tbody button:has\(\.pi-folder\)$/;
fs.mkdirSync('public/guides', { recursive: true });

const session = JSON.parse(fs.readFileSync('.auth/session.json', 'utf8'));
const filter = process.argv[2] || '';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ storageState: '.auth/state.json', viewport: { width: 1440, height: 1200 } });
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

/** Runs in the page: find each target, draw boxes + numbered circles, return crop rect. */
function annotate({ markers, start, crop, scopeText }) {
  const norm = s => (s || '').replace(/\s+/g, ' ').replace(/^\*\s*/, '').trim().toLowerCase();
  const visible = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const dialogs = [...document.querySelectorAll('.p-dialog, [role=dialog]')].filter(visible);
  const dialog = dialogs[dialogs.length - 1] || null;
  let scope = dialog || document.body;
  if (scopeText) {
    const head = [...scope.querySelectorAll('h1,h2,h3,h4,h5,label')].find(h => visible(h) && norm(h.innerText).includes(norm(scopeText)));
    if (head) scope = head.closest('.card, .p-card, section') || head.parentElement.parentElement;
  }
  const FIELD = 'p-dropdown, p-select, p-multiselect, p-calendar, p-datepicker, p-inputswitch, p-toggleswitch, p-selectbutton, p-inputnumber, p-chips, p-autocomplete, textarea, input:not([type=hidden])';

  const byText = (root, sel, text) => [...root.querySelectorAll(sel)].filter(visible).find(e => norm(e.innerText || e.value) === norm(text))
    || [...root.querySelectorAll(sel)].filter(visible).find(e => norm(e.innerText || e.value).includes(norm(text)));

  function find(t) {
    if (t.button) return byText(document.body, 'button, a.p-button', t.button);
    if (t.dialogButton) return byText(scope, 'button', t.dialogButton);
    if (t.text) {
      // Match on an element's own text (ignores child icons), exact first, then contains.
      const own = e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join(' ');
      const all = [...scope.querySelectorAll('*')].filter(e => visible(e) && !e.closest('.layout-sidebar') && own(e).trim());
      return all.find(e => norm(own(e)) === norm(t.text)) || all.find(e => norm(own(e)).includes(norm(t.text)));
    }
    if (t.selector) return [...scope.querySelectorAll(t.selector)].filter(e => visible(e) && !e.closest('.layout-sidebar'))[t.nth ?? 0];
    if (t.field) {
      const label = byText(scope, 'label, h5, h6', t.field);
      if (!label) return null;
      let el = label.htmlFor ? document.getElementById(label.htmlFor) : null;
      if (!el) {
        // First visible field that comes after the label in the document.
        el = [...scope.querySelectorAll(FIELD)].filter(visible)
          .find(f => !label.contains(f) && (label.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING));
      }
      if (!el) return label;
      return el.closest('p-dropdown, p-select, p-multiselect, p-calendar, p-datepicker, p-inputnumber, p-chips, p-autocomplete, .p-inputswitch, p-inputswitch, p-toggleswitch') || el;
    }
    return null;
  }

  const layer = document.createElement('div');
  layer.id = 'kp-annotations';
  layer.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none';
  document.body.appendChild(layer);
  const missing = [];
  let box = null;
  const found = markers.map(m => {
    const el = find(m.target);
    if (!el) missing.push(JSON.stringify(m.target));
    return el ? el.getBoundingClientRect() : null;
  });
  // Rectangles a circle must not cover: every highlighted target, plus circles already placed.
  const taken = found.filter(Boolean).map(r => ({ l: r.left - 6, t: r.top - 6, r: r.right + 6, b: r.bottom + 6 }));
  const hits = c => taken.some(o => c.l < o.r && c.r > o.l && c.t < o.b && c.b > o.t);
  const D = 32;
  found.forEach((r, i) => {
    if (!r) return;
    const midY = r.top + r.height / 2 - D / 2;
    // Prefer the left side, then the right side, then below, then above. Never off-screen.
    const options = [
      { l: r.left - D - 14, t: midY },
      { l: r.right + 14, t: midY },
      { l: r.left + r.width / 2 - D / 2, t: r.bottom + 10 },
      { l: r.left - 4, t: r.top - D - 8 },
    ].map(o => ({ ...o, r: o.l + D, b: o.t + D }));
    const onScreen = o => o.l >= 0 && o.t >= 0 && o.r <= innerWidth;
    const pos = options.find(o => !hits(o) && onScreen(o)) || options.find(onScreen) || options[0];
    taken.push(pos);
    const x = r.left + scrollX, y = r.top + scrollY;
    const hl = document.createElement('div');
    hl.style.cssText = `position:absolute;left:${x - 5}px;top:${y - 5}px;width:${r.width + 10}px;height:${r.height + 10}px;border:3px solid #ff3b5c;border-radius:10px;box-shadow:0 0 0 4px rgba(255,59,92,.18)`;
    const dot = document.createElement('div');
    dot.textContent = String(start + i);
    dot.style.cssText = `position:absolute;left:${pos.l + scrollX}px;top:${pos.t + scrollY}px;width:30px;height:30px;border-radius:50%;background:#ff3b5c;color:#fff;font:700 16px/30px system-ui,Segoe UI,sans-serif;text-align:center;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)`;
    layer.append(hl, dot);
    const l = Math.min(r.left, pos.l) - 4, t = Math.min(r.top, pos.t), rr = Math.max(r.right, pos.r) + 4, b = Math.max(r.bottom, pos.b);
    box = box ? { l: Math.min(box.l, l), t: Math.min(box.t, t), r: Math.max(box.r, rr), b: Math.max(box.b, b) } : { l, t, r: rr, b };
  });

  let clip = null;
  if (!crop && box) {
    // Crop to the band of the page that holds the markers, full width.
    const top = Math.max(0, box.t - 140);
    clip = { x: 0, y: top, width: innerWidth, height: Math.min(innerHeight - top, box.b - top + 90) };
  } else if (crop === 'dialog' && dialog) {
    const d = dialog.getBoundingClientRect();
    const l = Math.min(d.left, box?.l ?? d.left), t = Math.min(d.top, box?.t ?? d.top);
    const r = Math.max(d.right, box?.r ?? d.right), b = Math.max(d.bottom, box?.b ?? d.bottom);
    const pad = 36;
    clip = { x: Math.max(0, l - pad), y: Math.max(0, t - pad), width: r - l + pad * 2, height: b - t + pad * 2 };
  }
  return { missing, clip };
}

for (const g of GUIDES.filter(g => g.id.includes(filter))) {
  let n = 1;
  for (const [i, shot] of g.shots.entries()) {
    await page.goto('about:blank'); // fresh document: no leftover markers or dialogs
    const route = shot.route || g.route;
    await page.goto(BASE + '#/' + route);
    await page.mouse.move(1430, 1190);
    await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(/^(sales|dashboard)/.test(route) ? 7500 : 4000);
    await page.addStyleTag({ content: '.layout-sidebar{pointer-events:none!important}' });
    await assertSignedIn();

    if (!shot.crop) {
      // Page-level shot: grow the viewport to the page height so every marker is on screen.
      // Done before any clicks: resizing closes popup menus.
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.setViewportSize({ width: 1440, height: Math.min(Math.max(height, 1200), 4000) });
      await page.waitForTimeout(1500);
    }
    if (shot.open) {
      if (!SAFE_OPEN.test(shot.open)) throw new Error(`Refusing to click "${shot.open}" (only Add/New/Create buttons are allowed)`);
      await page.locator('button:visible').filter({ hasText: shot.open }).first().click();
      await page.waitForTimeout(1500);
      await page.mouse.move(1430, 1190);
    }
    for (const v of shot.view || []) {
      if (v.text) {
        if (!SAFE_VIEW_TEXT.test(v.text)) throw new Error(`Refusing view click "${v.text}"`);
        // Prefer links, buttons and menu items; fall back to any element with exactly this text.
        const clickable = page.locator('a:visible, button:visible, li:visible, span:visible').filter({ hasText: new RegExp('^\\s*' + v.text.replace(/[&()]/g, '\\$&') + '\\s*$') });
        if (await clickable.count()) await clickable.first().click();
        else await page.getByText(v.text, { exact: true }).filter({ visible: true }).first().click();
      } else if (v.selector) {
        if (!SAFE_VIEW_SELECTOR.test(v.selector)) throw new Error(`Refusing view click "${v.selector}"`);
        await page.locator(v.selector).first().click(v.selector.startsWith('tbody a') ? { position: { x: 12, y: 8 } } : {});
      }
      await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(7000);
      await page.mouse.move(1430, 1190);
    }
    // Blur email addresses.
    await page.evaluate(() => {
      const re = /[\w.+-]+@[\w-]+\.[\w.]+/;
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) if (re.test(w.currentNode.nodeValue)) w.currentNode.parentElement.style.filter = 'blur(5px)';
    });

    const { missing, clip } = await page.evaluate(annotate, { markers: shot.markers, start: n, crop: shot.crop, scopeText: shot.scope });
    const file = 'public/' + guideImage(g, i);
    await page.screenshot({ path: file, type: 'jpeg', quality: 85, ...(clip ? { clip } : {}) });
    console.log(missing.length ? 'WARN' : 'ok  ', file, missing.length ? 'missing: ' + missing.join(', ') : '');
    if (missing.length) {
      // Debug aid: list the visible controls so the target can be fixed.
      const controls = await page.evaluate(() => [...document.querySelectorAll('button, a, i[class*=pi-], label, th, h4, h5, p-dropdown, input')]
        .filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && !e.closest('.layout-sidebar, #kp-annotations'); })
        .map(e => `${e.tagName.toLowerCase()} ${(e.className.baseVal ?? e.className).toString().match(/pi-[\w-]+/g)?.join(',') || ''} "${(e.innerText || e.placeholder || '').replace(/\s+/g, ' ').trim().slice(0, 40)}" ${e.getAttribute('ptooltip') || ''}`)
        .filter((x, i, a) => a.indexOf(x) === i).join('\n'));
      fs.writeFileSync(`.auth/missing-${g.id}-${i + 1}.txt`, controls);
    }
    n += shot.markers.length;
    await page.setViewportSize({ width: 1440, height: 1200 });
  }
}
await browser.close();
