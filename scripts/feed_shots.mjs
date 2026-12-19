#!/usr/bin/env node
/* Feed shots: pictures of For you as a reader sees it, for a person to judge a day by eye.
   Opens the real app in headless Chrome at one size, with the app's clock at 8 AM India time on the newest day in
   data/ (so nothing reads as stale or as late at night), and saves:
     - screen-01.png, screen-02.png ...: the first N screens of For you, top to bottom
     - card-01-<kind>-<name>.png ...: each post and each box between posts (Wait, what?, The thread, Both sides ...)
   Used by "Rehearse a day" to put pictures of a rehearsed day on its rehearse/ branch, next to the live day's.
   Usage:  node scripts/feed_shots.mjs [--size 390x844] [--screens 14] [--cards 40] --out DIR
   Needs:  npm i --no-save playwright-core and Google Chrome (or set CHROME_PATH)
   Exit:   0 done, 2 could not run */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const OUT = path.resolve(opt('--out', path.join(ROOT, 'feed-shots')));
const [W, H] = opt('--size', '390x844').split('x').map(Number);
const SCREENS = +opt('--screens', 14), CARDS = +opt('--cards', 40);
const days = fs.readdirSync(path.join(ROOT, 'data')).map(f => (f.match(/^day-(\d{4}-\d{2}-\d{2})\.json$/) || [])[1]).filter(Boolean).sort();
const NEWEST = days[days.length - 1];

let chromium;
try { ({chromium} = await import('playwright-core')); }
catch (e) { console.error('ERROR feed_shots needs playwright-core: npm i --no-save playwright-core'); process.exit(2); }

const MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.css': 'text/css', '.mp3': 'audio/mpeg'};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store'});
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;
const exe = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => fs.existsSync(p));
let browser;
try { browser = await chromium.launch(exe ? {executablePath: exe} : {channel: 'chrome'}); }
catch (e) { console.error('ERROR could not start Chrome: ' + String(e.message || e).split('\n')[0]); server.close(); process.exit(2); }

fs.mkdirSync(OUT, {recursive: true});
const slug = s => String(s || '').normalize('NFKD').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 36).toLowerCase() || 'card';
const ctx = await browser.newContext({viewport: {width: W, height: H}, deviceScaleFactor: 2, reducedMotion: 'reduce', serviceWorkers: 'block',
  timezoneId: 'Asia/Kolkata', locale: 'en-GB', isMobile: W < 600, hasTouch: W < 600});
await ctx.addInitScript(`(()=>{const R=Date,off=new R('${NEWEST}T08:00:00+05:30').getTime()-R.now();
  class D extends R{constructor(...a){super(...(a.length?a:[R.now()+off]))}static now(){return R.now()+off}}window.Date=D})()`);
const page = await ctx.newPage();
await page.goto(BASE, {waitUntil: 'networkidle'});
await page.evaluate(() => document.fonts.ready);
await page.waitForSelector('article.post', {timeout: 20000});
await page.waitForTimeout(1500);
/* the scrolling element is the app's page, not the window */
const scroller = await page.evaluate(() => { const s = [...document.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 50 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)); if (s) s.setAttribute('data-fs', '1'); return !!s; });
const scrollTo = y => page.evaluate(([y, s]) => { const e = s ? document.querySelector('[data-fs]') : document.scrollingElement; e.scrollTop = y; return e.scrollTop; }, [y, scroller]);
let y = 0;
for (let i = 1; i <= SCREENS; i++) {
  await scrollTo(y); await page.waitForTimeout(700);
  await page.screenshot({path: path.join(OUT, `screen-${String(i).padStart(2, '0')}.png`)});
  y += H - 120;
}
await scrollTo(0); await page.waitForTimeout(400);
/* every post and box in For you, in order */
const blocks = await page.evaluate(() => {
  const sel = 'article.post, .wowc, .memc, .brc, .bkc, .sides, .mkbs, .rcl, .tlt, .stop';
  const out = []; let n = 0;
  for (const el of document.querySelectorAll(sel)) { if (el.closest('article.post') && el.tagName !== 'ARTICLE') continue; const r = el.getBoundingClientRect(); if (!r.height) continue;
    el.setAttribute('data-fsb', String(++n));
    const kind = el.tagName === 'ARTICLE' ? (el.className.match(/\b(news|markets|world|lessons|poems|timeless)\b/) || [, 'post'])[1] : el.className.split(' ')[0];
    out.push({n, kind, name: (el.querySelector('.ph1 .tg')?.textContent || el.querySelector('.pt,b,p')?.textContent || '').trim()}); }
  return out; });
for (const b of blocks.slice(0, CARDS)) {
  const el = await page.$(`[data-fsb="${b.n}"]`); if (!el) continue;
  await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(450);
  await el.screenshot({path: path.join(OUT, `card-${String(b.n).padStart(2, '0')}-${slug(b.kind)}-${slug(b.name)}.png`)}).catch(() => {});
}
fs.writeFileSync(path.join(OUT, 'blocks.json'), JSON.stringify({day: NEWEST, size: `${W}x${H}`, blocks}, null, 1));
console.log(`feed shots for ${NEWEST} at ${W}x${H}: ${SCREENS} screens, ${Math.min(blocks.length, CARDS)} blocks in ${OUT}`);
await browser.close(); server.close();
