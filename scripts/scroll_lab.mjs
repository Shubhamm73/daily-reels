#!/usr/bin/env node
/* Scroll lab: finds what makes scrolling slow by switching one part of the app off at a time (?perf=...).
   Each variant scrolls the phone feed (390x844, CPU 4x slower) 3 times; prints the median of the runs.
   Also prints, for the normal app, which scripts ran inside long frames (long-animation-frame entries)
   and how many frames the compositor really dropped (from Chrome's frame reporter), if Chrome reports it.
   Usage: node scripts/scroll_lab.mjs [variant,variant ...]   (not part of the normal checks) */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.css': 'text/css'};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;
const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/index.json'), 'utf8'));
const NEWEST = [...(index.days || []).map(d => d.date || d)].sort().pop();
const exe = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const browser = await chromium.launch(exe ? {executablePath: exe} : {channel: 'chrome'});
const VARIANTS = process.argv.slice(2).length ? process.argv.slice(2) : (process.env.VARIANTS || ',noart,nocv,nobg,nokin,noio,noscr,noanim,nohdr,noart+noanim+nobg').split(',').map(v => v.replace(/\+/g, ','));
const REPS = +(process.env.REPS || 3);
const SIZES = (process.env.SIZES || 'phone').split(',');

const startTiming = () => {
  window.__fr = []; window.__loaf = []; let last = performance.now();
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__loaf.push({d: e.duration, block: e.blockingDuration, style: e.styleAndLayoutStart ? e.startTime + e.duration - e.styleAndLayoutStart : 0, scripts: (e.scripts || []).map(s => ({d: s.duration, fl: s.forcedStyleAndLayoutDuration, src: (s.sourceFunctionName || '?') + '@' + (s.sourceURL || '').split('/').pop() + ':' + (s.sourceCharPosition ?? ''), inv: s.invoker}))}); }).observe({type: 'long-animation-frame'}); } catch (e) {}
  const tick = (t) => { window.__fr.push(t - last); last = t; if (window.__go) requestAnimationFrame(tick); };
  window.__an = {}; window.__ai = setInterval(() => { for (const a of document.getAnimations()) if (a.playState === 'running') { const t = a.effect && a.effect.target; const k = (a.animationName || a.transitionProperty || a.constructor.name) + ' on ' + (t ? (t.tagName || '').toLowerCase() + '.' + String(t.getAttribute && t.getAttribute('class') || '').split(' ').slice(0, 2).join('.') + ' in ' + ((t.closest && t.closest('.post,.dsec,.bgl,.hdr,.side,.rc')) ? t.closest('.post,.dsec,.bgl,.hdr,.side,.rc').className.split(' ').slice(0, 4).join('.') : '?') : '?'); window.__an[k] = (window.__an[k] || 0) + 1; } }, 200);
  window.__go = true; requestAnimationFrame(tick);
};
const stopTiming = () => { window.__go = false; clearInterval(window.__ai); const f = window.__fr.slice(2).sort((a, b) => a - b); const q = (p) => f[Math.min(f.length - 1, Math.floor(f.length * p))] || 0;
  return {frames: f.length, p50: q(.5), p95: q(.95), slow: f.filter(x => x > 20).length / Math.max(1, f.length), loaf: window.__loaf, an: window.__an}; };
/* a thumb: repeated swipes up the screen (touch start, moves every 16 ms, lift), like flicking through a feed */
async function finger(cdp, ms, W, H) { const t = Date.now(); const x = Math.round(W / 2);
  while (Date.now() - t < ms) { let y = Math.round(H * 0.8); await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y}]});
    for (let i = 0; i < 14; i++) { y -= 36; await cdp.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: [{x, y}]}); await new Promise(r => setTimeout(r, 16)); }
    await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []}); await new Promise(r => setTimeout(r, 120)); } }
async function wheel(page, ms, dy) { const t = Date.now(); while (Date.now() - t < ms) { await page.mouse.wheel(0, dy); await page.waitForTimeout(16); } }
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };

const SZ = {phone: [390, 844, 4], laptop: [1440, 900, 2]};
for (const size of SIZES) {
  const [W, H, rate] = SZ[size];
  for (const v of VARIANTS) {
    const runs = [];
    for (let rep = 0; rep < REPS; rep++) {
      const ctx = await browser.newContext({viewport: {width: W, height: H}, deviceScaleFactor: W < 600 ? 3 : 2, hasTouch: process.env.GESTURE === 'finger', serviceWorkers: 'block', timezoneId: 'Asia/Kolkata'});
      await ctx.addInitScript(`(()=>{const R=Date,off=new R('${NEWEST}T08:00:00+05:30').getTime()-R.now();class D extends R{constructor(...a){super(...(a.length?a:[R.now()+off]))}static now(){return R.now()+off}}window.Date=D})()`);
      const page = await ctx.newPage();
      await page.goto(BASE + (v ? '?perf=' + v : ''), {waitUntil: 'networkidle'}); await page.waitForSelector('article.post'); await page.waitForTimeout(1500);
      const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', {rate});
      await page.mouse.move(W / 2, H / 2);
      const trace = rep === 0;
      const ev = []; let done;
      if (trace) { cdp.on('Tracing.dataCollected', d => ev.push(...d.value)); done = new Promise(r => cdp.once('Tracing.tracingComplete', r));
        await cdp.send('Tracing.start', {traceConfig: {includedCategories: ['benchmark', 'devtools.timeline', 'disabled-by-default-devtools.timeline']}, transferMode: 'ReportEvents'}); }
      const y0 = await page.evaluate(() => document.scrollingElement.scrollTop);
      await page.evaluate(startTiming); if (process.env.GESTURE === 'finger') await finger(cdp, 3500, W, H); else await wheel(page, 3500, 120); const r = await page.evaluate(stopTiming);
      r.moved = (await page.evaluate(() => document.scrollingElement.scrollTop)) - y0;
      if (trace) { await cdp.send('Tracing.end'); await done;
        const st = {}; let shape = '';
        for (const e of ev) if (e.name === 'PipelineReporter' && e.ph === 'b' && e.args) { const fr = e.args.chrome_frame_reporter || e.args.data || {}; const s = fr.state || fr.frame_type || JSON.stringify(e.args).slice(0, 80); if (!shape) shape = JSON.stringify(e.args).slice(0, 200); st[s] = (st[s] || 0) + 1; }
        r.pipe = st; r.shape = shape;
        const mains = new Set(ev.filter(e => e.ph === 'M' && e.name === 'thread_name' && e.args && e.args.name === 'CrRendererMain').map(e => e.pid + ':' + e.tid));
        const tot = {}; for (const e of ev) if (e.ph === 'X' && e.dur && mains.has(e.pid + ':' + e.tid) && !/^(RunTask|ThreadControllerImpl|ProxyMain|TimerBase)/.test(e.name)) tot[e.name] = (tot[e.name] || 0) + e.dur / 1000;
        r.where = Object.entries(tot).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, x]) => `${k} ${Math.round(x)}`).join(', ');
        const inv = {}; for (const e of ev) if (e.name === 'FunctionCall' && e.ph === 'X' && e.args && e.args.data) { const k = (e.args.data.functionName || '(anon)') + ':' + (e.args.data.lineNumber ?? '') + ':' + (e.args.data.columnNumber ?? ''); inv[k] = (inv[k] || 0) + e.dur / 1000; }
        r.js = Object.entries(inv).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, x]) => `${k} ${Math.round(x)}`).join(', ');
        const evs = {}; for (const e of ev) if ((e.name === 'EventDispatch' || e.name === 'TimerFire' || e.name === 'FireAnimationFrame' || e.name === 'FireIdleCallback' || e.name === 'IntersectionObserverController::computeIntersections' || e.name === 'UpdateLayoutTree' || e.name === 'Layout' || e.name === 'Paint' || e.name === 'PrePaint' || e.name === 'Layerize' || e.name === 'Commit') && e.ph === 'X') { const k = e.name + (e.args && e.args.data && e.args.data.type ? '/' + e.args.data.type : ''); evs[k] = evs[k] || [0, 0]; evs[k][0]++; evs[k][1] += e.dur / 1000; }
        r.counts = Object.entries(evs).sort((a, b) => b[1][1] - a[1][1]).slice(0, 12).map(([k, [n, x]]) => `${k} x${n} ${Math.round(x)}ms`).join(', ');
      }
      runs.push(r); await ctx.close();
    }
    const t = runs[0];
    console.log(`VAR ${size} ${v || 'normal'}: moved ${runs.map(r => Math.round(r.moved)).join('/')} px, median ${med(runs.map(r => r.p50)).toFixed(1)} ms, p95 ${med(runs.map(r => r.p95)).toFixed(1)} ms, over 20 ms ${runs.map(r => (r.slow * 100).toFixed(0) + '%').join('/')} (median ${(med(runs.map(r => r.slow)) * 100).toFixed(0)}%)`);
    console.log(`  WHERE ${t.where}`);
    console.log(`  COUNTS ${t.counts}`);
    console.log(`  JS ${t.js}`);
    console.log(`  RUNNING (samples every 200 ms) ` + Object.entries(t.an).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, n]) => `${k} x${n}`).join(' | '));
    console.log(`  PIPE ${JSON.stringify(t.pipe)} ${t.shape}`);
    if (!v) { const agg = {}; let fl = 0, n = 0; for (const r of runs) for (const l of r.loaf) { n++; for (const s of l.scripts) { const k = s.inv + ' ' + s.src; agg[k] = (agg[k] || 0) + s.d; fl += s.fl || 0; } }
      console.log(`  LOAF ${n} long frames over ${REPS} runs; forced layout in scripts ${Math.round(fl)} ms; scripts: ` + Object.entries(agg).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, x]) => `${k} ${Math.round(x)}`).join(' | ')); }
  }
}
await browser.close(); server.close();
