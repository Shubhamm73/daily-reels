// Light mode, made from the dark styles at build time, so it can never fall behind them.
// Every rule that sets a colour gets a twin under html.lt with that colour turned into its light-mode partner:
// black surfaces become white, light text becomes near-black ink (the X light palette), white glows become soft
// grey shades, and bright accents are darkened just enough to read on white. Rules without colours are left alone.
import {readFileSync} from 'node:fs';
// the colour partners live in the app itself (src/js/00t-theme.js), so the page and this build use one rule
const here = new URL('../src/js/00t-theme.js', import.meta.url);
export const swap = new Function(readFileSync(here, 'utf8') + ';return themeSwap')();
const COL = /#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{4}\b|#[0-9a-fA-F]{3}\b|rgba?\([^)]*\)/g;
const useOf = prop => /shadow/.test(prop) ? 'sh' : /^(color|fill|stroke|caret-color|outline|text-decoration|-webkit-text-fill-color|column-rule|text-emphasis)/.test(prop) ? 'fg' : /^border/.test(prop) ? 'bd' : 'bg';
function decls(body) { // split a declaration block on ; outside brackets
  const out = []; let d = 0, cur = '';
  for (const ch of body) { if (ch == '(') d++; if (ch == ')') d--; if (ch == ';' && !d) { out.push(cur); cur = '' } else cur += ch }
  if (cur.trim()) out.push(cur); return out;
}
function scope(sel) {
  return sel.split(/,(?![^()]*\))/).map(s => { s = s.trim(); if (!s) return s;
    if (/^:root\b/.test(s)) return s.replace(/^:root/, 'html.lt');
    if (/^html\b/.test(s)) return s.replace(/^html/, 'html.lt');
    return 'html.lt ' + s }).join(',');
}
// walk the stylesheet; @media and @supports blocks are kept, @keyframes are given light twins under a new name
export function light(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let i = 0, out = '';
  const kf = new Map();
  const rules = []; const coll = (stop, wrap) => {
    while (i < css.length) {
      const j = css.indexOf('{', i), k = css.indexOf('}', i);
      if (k >= 0 && (j < 0 || k < j)) { i = k + 1; return }
      if (j < 0) { i = css.length; return }
      const head = css.slice(i, j).trim(); i = j + 1;
      if (/^@(media|supports|container|layer)/.test(head)) { coll(true, [...wrap, head]); continue }
      if (/^@(-webkit-)?keyframes/.test(head) || head.startsWith('@')) { let d = 1; const s = i; while (i < css.length && d) { if (css[i] == '{') d++; if (css[i] == '}') d--; i++ }
        if (/keyframes/.test(head)) { const body = css.slice(s, i - 1); const name = head.split(/\s+/)[1]; if (/#[0-9a-f]{3}|rgba?\(/i.test(body))
          kf.set(name, head.replace(name, name + '-lt') + '{' + body.replace(/([^{}]*)\{([^{}]*)\}/g, (_, at, b) => at + '{' + decls(b).map(x => { const m = x.match(/^\s*([\w-]+)\s*:(.*)$/s); return m ? m[1] + ':' + m[2].replace(COL, c => swap(c, useOf(m[1]))) : x }).join(';') + '}') + '}') }
        continue }
      const k2 = css.indexOf('}', i), body = css.slice(i, k2); i = k2 + 1; rules.push({ head, body, wrap });
    }
  };
  coll(false, []);
  for (const { head, body, wrap } of rules) {
    if (/html\.lt\b/.test(head)) continue; // rules written for light mode by hand are already light
    const got = [];
    for (const x of decls(body)) { const m = x.match(/^\s*(--[\w-]+|[\w-]+)\s*:(.*)$/s); if (!m) continue; const [, prop, val0] = m; const val = val0.trim();
      if (/^animation(-name)?$/.test(prop)) { let hit = false; const v = val.replace(/[\w-]+/g, w => kf.has(w) ? (hit = true, w + '-lt') : w); if (hit) got.push(prop + ':' + v); continue }
      COL.lastIndex = 0; if (!COL.test(val)) continue; COL.lastIndex = 0;
      const use = prop.startsWith('--') ? (/^--(fg|tx|mu|ac|up|dn|ink|text|txt|sub|dim|t\d|c\d)\b/.test(prop) ? 'fg' : 'bg') : useOf(prop);
      got.push(prop + ':' + val.replace(COL, c => swap(c, use))) }
    if (got.length) { let r = scope(head) + '{' + got.join(';') + '}'; for (const w of [...wrap].reverse()) r = w + '{' + r + '}'; out += r }
  }
  return out + [...kf.values()].join('');
}
