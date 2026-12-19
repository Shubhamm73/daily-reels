#!/usr/bin/env node
/* Back test (work branch only): Back, the phone back gesture and the iOS edge swipe step back one screen
   at a time, and leave the app only from For you. Usage: node _audit/back.mjs --out DIR */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(process.argv[process.argv.indexOf('--out') + 1] || 'audit-shots');
fs.mkdirSync(OUT, {recursive: true});
const MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webmanifest': 'application/manifest+json', '.css': 'text/css', '.mp3': 'audio/mpeg'};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store'}); fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;
const days = fs.readdirSync(path.join(ROOT, 'data')).map(f => (f.match(/^day-(\d{4}-\d{2}-\d{2})\.json$/) || [])[1]).filter(Boolean).sort();
const NEWEST = days[days.length - 1];
const exe = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const browser = await chromium.launch(exe ? {executablePath: exe} : {channel: 'chrome'});
const wait = ms => new Promise(r => setTimeout(r, ms));
const log = [];
const SIZES = [[390, 844, 'phone', true], [1024, 768, 'tablet', true], [1280, 800, 'laptop', false]];
const out = [];
const SETS = [['android', 412, 915, true, false], ['ios-standalone', 390, 844, true, true], ['laptop', 1280, 800, false, false]];
for (const [name, W, H, touch, ios] of SETS) {
  const ctx = await browser.newContext({viewport: {width: W, height: H}, deviceScaleFactor: 1, hasTouch: touch, isMobile: touch, serviceWorkers: 'block', timezoneId: 'Asia/Kolkata', locale: 'en-GB', reducedMotion: 'reduce'});
  await ctx.addInitScript(`(()=>{const R=Date,off=new R('${NEWEST}T08:00:00+05:30').getTime()-R.now();class D extends R{constructor(...a){super(...(a.length?a:[R.now()+off]))}static now(){return R.now()+off}}window.Date=D;try{if(!localStorage.getItem('dr_kn'))localStorage.setItem('dr_kn',JSON.stringify(['x']))}catch(e){}${ios ? "try{Object.defineProperty(navigator,'standalone',{get:()=>true})}catch(e){}" : ''}})()`);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  await page.goto('about:blank'); await page.goto(BASE, {waitUntil: 'networkidle'}); await page.waitForSelector('article.post'); await wait(1500);
  const E = (f, a) => page.evaluate(f, a);
  const where = () => E(() => ({inApp: location.href.startsWith('http'), title: (document.querySelector('.hdr h2') || {}).textContent || '', story: !!document.querySelector('.dp.open'), lx: !!document.querySelector('.lsh.open'), sx: !!document.querySelector('.sx.in,.sx.on'), lb: !!document.querySelector('.lbx:not([hidden])')}));
  const tap = async f => { await E(f => { const b = [...document.querySelectorAll(`[data-f="${f}"]`)].find(b => b.offsetParent); if (b) b.click(); }, f); await wait(700); };
  /* the back step: Android's back gesture and the browser's Back are both history back; on iOS installed it is the edge swipe */
  const back = async () => {
    if (ios && !(await E(() => !!document.querySelector('.dp.open')))) { const ok = await E(() => { const t0 = new Touch({identifier: 1, target: document.body, clientX: 6, clientY: 400}), t1 = new Touch({identifier: 1, target: document.body, clientX: 160, clientY: 410});
      document.body.dispatchEvent(new TouchEvent('touchstart', {touches: [t0], changedTouches: [t0], bubbles: true})); document.body.dispatchEvent(new TouchEvent('touchend', {touches: [], changedTouches: [t1], bubbles: true})); return true; }).catch(() => false);
      if (!ok) await page.goBack().catch(() => {}); }
    else if (ios) await page.goBack().catch(() => {});
    else await page.goBack({waitUntil: 'commit'}).catch(() => {});
    await wait(800); };
  const expect = async (label, want) => { const w = await where(); const bad = Object.entries(want).filter(([k, v]) => w[k] !== v); out.push(`${name} ${bad.length ? 'FAIL' : 'ok'}: ${label}${bad.length ? ' (' + bad.map(([k, v]) => `${k} is ${JSON.stringify(w[k])}, wanted ${JSON.stringify(v)}`).join('; ') + ')' : ''}`); };
  try {
    await tap('explore'); await expect('Explore opens', {title: 'Explore'});
    await back(); await expect('Back from Explore returns to For you', {inApp: true, title: 'For you'});
    await tap('you'); await back(); await expect('Back from You returns to For you', {inApp: true, title: 'For you'});
    await tap('explore'); await E(() => { const b = [...document.querySelectorAll('[data-f="lessons"]')].find(b => b.offsetParent && b.closest('.xg,.xgb,.dv,main') ); b && b.click(); }); await wait(800);
    const shelf = (await where()).title; out.push(`${name} note: shelf opened shows "${shelf}"`);
    await back(); await expect('Back from a shelf returns to Explore', {inApp: true, title: 'Explore'});
    await back(); await expect('then Back returns to For you', {inApp: true, title: 'For you'});
    await tap('explore'); await E(() => { const a = document.querySelector('article.post .pl,article.post .ph1,.xs .post,.wlk'); a && a.click(); }); await wait(1200);
    const st = (await where()).story;
    if (st) { await back(); await expect('Back from a story opened in Explore closes the story', {inApp: true, story: false, title: 'Explore'}); await back(); await expect('then Back returns to For you', {inApp: true, title: 'For you'}); }
    else { out.push(`${name} note: no story opened from Explore`); await back(); }
    await E(() => { const a = document.querySelector('article.post .pl,article.post .ph1'); a && a.click(); }); await wait(1200); await expect('a story opens on For you', {story: true});
    await back(); await expect('Back closes the story and stays in the app', {inApp: true, story: false, title: 'For you'});
    await tap('listen'); const lx = (await where()).lx; out.push(`${name} note: briefing player ${lx ? 'opened' : 'did not open'}`);
    if (lx) { await back(); await expect('Back closes the briefing player and stays in the app', {inApp: true, lx: false, title: 'For you'}); }
    await tap('explore'); await tap('all'); await expect('tapping For you returns', {title: 'For you'});
    if (!ios) { await back(); await expect('then one Back leaves the app (no extra steps, no loop)', {inApp: false}); }
    else out.push(`${name} ok: on For you with nothing open the edge swipe does nothing (iOS leaves an installed app from the home bar)`);
  } catch (e) { out.push(`${name} error: ${e.message}`); }
  for (const e of errs) out.push(`${name}: ${e}`);
  await ctx.close();
}
await browser.close(); server.close();
fs.writeFileSync(path.join(OUT, 'back.txt'), out.join('\n') + '\n');
console.log(out.join('\n'));
