#!/usr/bin/env node
/* Audit shots (work branch only, never on main): the screens the 19 Dec audit names, at phone, tablet landscape and
   laptop, so a person can compare before and after by eye. Usage: node _audit/shots.mjs --out DIR */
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
for (const mode of ['dark', 'light']) for (const [W, H, name, touch] of SIZES) {
  if (mode === 'light' && name !== 'phone') continue;
  const ctx = await browser.newContext({viewport: {width: W, height: H}, deviceScaleFactor: 2, hasTouch: touch, isMobile: touch && W < 600, serviceWorkers: 'block', timezoneId: 'Asia/Kolkata', locale: 'en-GB', reducedMotion: 'reduce'});
  await ctx.addInitScript(`(()=>{const R=Date,off=new R('${NEWEST}T08:00:00+05:30').getTime()-R.now();class D extends R{constructor(...a){super(...(a.length?a:[R.now()+off]))}static now(){return R.now()+off}}window.Date=D;try{sessionStorage.setItem('dr_shuf','checks')}catch(e){}try{if(!localStorage.getItem('dr_kn'))localStorage.setItem('dr_kn',JSON.stringify(['x']));localStorage.setItem('dr_set',JSON.stringify({lt:${mode === 'light'}}))}catch(e){}})()`);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  await page.goto(BASE, {waitUntil: 'networkidle'}); await page.waitForSelector('article.post'); await wait(1800);
  const E = (f, a) => page.evaluate(f, a);
  const tag = `${name}${mode === 'light' ? '-light' : ''}`;
  const shot = async k => { await wait(500); await page.screenshot({path: path.join(OUT, `${tag}-${k}.png`)}); };
  const elShot = async (sel, k) => { const el = await page.$(sel); if (!el) { log.push(`${tag} ${k}: no ${sel}`); return false; } await el.evaluate(e => e.scrollIntoView({block: 'center'})); await wait(600); await el.screenshot({path: path.join(OUT, `${tag}-${k}.png`)}).catch(e => log.push(`${tag} ${k}: ${e.message}`)); return true; };
  const go = async f => { await E(f => { const b = [...document.querySelectorAll(`[data-f="${f}"]`)].find(b => b.offsetParent); if (b) b.click(); else if (typeof setF === 'function') setF(f); }, f); await wait(900); await E(() => scrollTo(0, 0)); };
  const esc = async () => { await page.keyboard.press('Escape'); await wait(600); };
  try {
    await shot('01-top');
    /* each kind of card on For you, once */
    const kinds = {'q': 'article.post .qcard', 'q-open': null, 'num': 'article.post .bign', 'verse': 'article.post .mkvr', 'board': 'article.post .mktick', 'quote': 'article.post .mkqt',
      'sides': '.mkbs', 'wow': '.wowc', 'thread': '.brc', 'meme': '.memc', 'photo': 'article.post figure.phf', 'mkt-words': 'article.post.ar-mkt', 'good-words': 'article.post.ar-good', 'stretch': 'article.post .xs'};
    for (const [k, sel] of Object.entries(kinds)) { if (!sel) continue;
      const ok = await E(s => { const e = document.querySelector(s); if (!e) return false; const a = e.closest('article,.mkbs,.wowc,.brc,.memc') || e; document.querySelectorAll('[data-as]').forEach(x => x.removeAttribute('data-as')); a.setAttribute('data-as', '1'); return true; }, sel);
      if (ok) await elShot('[data-as="1"]', `card-${k}`); else log.push(`${tag}: no card ${k}`);
      if (k === 'meme' && ok) { await E(() => { const d = document.querySelector('[data-as="1"] details'); if (d) d.open = true; }); await wait(500); await elShot('[data-as="1"]', 'card-meme-expert'); }
      if (k === 'q' && ok) { await E(() => { const b = document.querySelector('[data-as="1"] .showme'); b && b.click(); }); await wait(700); await elShot('[data-as="1"]', 'card-q-open'); }
      if (k === 'wow' && ok) { await E(() => { const g = document.querySelector('[data-as="1"] [data-wgi="0"]'); g && g.click(); }); await wait(700); await elShot('[data-as="1"]', 'card-wow-guessed'); await E(() => { const b = document.querySelector('[data-as="1"] .wft'); b && b.click(); }); await wait(300); await E(() => { const d = document.querySelector('[data-as="1"] details'); if (d) d.open = true; }); await wait(700); await elShot('[data-as="1"]', 'card-wow-open'); }
    }
    /* the verse story, its words */
    await E(() => scrollTo(0, 0));
    /* a news story with a photo at Expert level */
    await E(() => { const a = [...document.querySelectorAll('article.post')].find(a => a.querySelector('figure.phf')); a && a.querySelector('.pl,.ph1').click(); }); await wait(1400); await shot('20-story-photo');
    await E(() => { const b = document.querySelector('.dp .lvb button[data-lvl="x"]'); b && b.click(); }); await wait(900);
    await E(() => { const x = document.querySelector('.dp .xpl') || document.querySelector('.dp .dacts'); x && x.scrollIntoView({block: 'start'}); }); await shot('21-story-expert');
    await E(() => { const d = document.querySelector('.dp .dacts'); d && d.scrollIntoView({block: 'center'}); }); await shot('22-story-actions');
    await E(() => { const d = document.querySelector('.dp figure.phf, .dp figure.md'); d && d.scrollIntoView({block: 'center'}); }); await wait(400);
    await E(() => { const i = document.querySelector('.dp figure.phf img, .dp figure.phf, .dp figure.md'); i && i.click(); }); await wait(900); await shot('23-photo-tapped');
    await esc(); await esc();
    await go('explore'); await shot('30-explore'); await E(() => scrollTo(0, innerHeight * .9)); await shot('31-explore-down');
    /* a drawn chart on a story page, and read a few stories so the map has dots */
    await go('all');
    for (const [k, pick] of [['24-chart-markets', 'article.post.ar-mkt'], ['25-chart-news', 'article.post.news'], [null, 'article.post.lessons'], [null, 'article.post.timeless']]) {
      await E(s => { const a = document.querySelector(s); a && (a.querySelector('.pl,.ph1') || a).click(); }, pick); await wait(1300);
      if (k) { await E(() => { const f = document.querySelector('.dp figure.md'); f && f.scrollIntoView({block: 'center'}); }); await wait(1600); await shot(k); }
      await E(() => { const b = document.querySelector('.dp .act.rd:not(.on)'); b && b.click(); }); await wait(400); await esc(); }
    await go('explore'); await E(() => { const g = document.querySelector('.gts'); g && g.scrollIntoView({block: 'center'}); }); await shot('32-explore-trails');
    await E(() => { const g = document.querySelector('.gts'); g && g.click(); }); await wait(1400); await shot('33-trail-step-1');
    await E(() => { const n = document.querySelector('.dp .gtn'); n && n.click(); }); await wait(1400); await shot('34-trail-step-2'); await esc(); await esc(); await esc();
    /* a lesson and a timeless card at Expert */
    for (const [k, f, pick] of [['26-lesson-expert', 'ideas', 'article.post.ar-learn'], ['27-timeless-expert', 'timeless', 'article.post'], ['28-poem-expert', 'verses', 'article.post.ar-poem'], ['29-lesson2-expert', 'science', 'article.post']]) {
      await go('all'); await E(f => { const b = document.querySelector(`[data-ff="${f}"]`); b && b.click(); }, f); await wait(900);
      await E(s => { const a = document.querySelector(s); a && (a.querySelector('.pl,.ph1,.mkpoem') || a).click(); }, pick); await wait(1300);
      await E(() => { const b = document.querySelector('.dp .lvb button[data-lvl="x"]'); b && b.click(); }); await wait(900);
      await E(() => { const x = document.querySelector('.dp .xpl') || document.querySelector('.dp .lvt'); x && x.scrollIntoView({block: 'start'}); }); await shot(k);
      await E(() => { const w = document.querySelector('.dp .wild'); w && w.scrollIntoView({block: 'center'}); }); await wait(300); await shot(k + '-wild'); await E(() => { const b = document.querySelector('.dp .act.rd:not(.on)'); b && b.click(); }); await wait(300); await esc(); }
    await E(() => { const b = document.querySelector('[data-ff="all"]'); b && b.click(); }); await wait(600);
    await go('you'); await shot('40-you');
    await E(() => { const b = document.querySelector('[data-yt="map"]'); b && b.click(); }); await wait(900); await shot('41-you-map');
    await E(() => { const d = document.querySelector('[data-km]'); d && d.dispatchEvent(new MouseEvent('click', {bubbles: true})); }); await wait(900); await shot('42-you-map-tapped');
    await esc();
    if (name === 'laptop') { await go('all'); await elShot('.rbox', '50-right-column'); }
    await E(() => { const b = document.querySelector('[data-yt="mix"]'); b && b.click(); }); await wait(900); await E(() => { const b = document.querySelector('.blind'); b && b.scrollIntoView({block: 'center'}); }); await shot('43-you-mix-blind-spots');
    await E(() => { const b = document.querySelector('[data-yt="set"]'); b && b.click(); }); await wait(900); await E(() => { const b = document.querySelector('[data-exp]'); b && b.scrollIntoView({block: 'center'}); }); await shot('44-you-settings-export');
    await go('listen'); await shot('60-listen');
  } catch (e) { log.push(`${tag}: ${e.message}`); }
  for (const e of errs) log.push(`${tag}: ${e}`);
  await ctx.close();
}
await browser.close(); server.close();
fs.writeFileSync(path.join(OUT, 'log.txt'), log.join('\n') + '\n');
console.log(log.join('\n') || 'ok');
