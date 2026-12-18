/* ---------- reading levels: Simple, Standard and Expert on every card (his pick, 18 Dec; DATA-SPEC 3.3) ----------
   A card from 19 Dec carries rl {s, x}: a simple and an expert telling of b, written by the daily run and never made up
   on the phone. Standard is b itself. The default level lives in Settings; a card can be switched on its own page, and
   that choice is kept for that card. A card without rl (older days, built-in lessons) reads as Standard and shows no switch. */
const LVN={s:'Simple',m:'Standard',x:'Expert'};
function lvDef(){const v=ls.get('dr_lvl','m');return LVN[v]?v:'m'}
function lvMap(){const m=ls.get('dr_lvc',null);return m&&typeof m=='object'?m:{}}
function lvOf(p){if(!p||!p.rl)return 'm';const c=lvMap()[p.key||p.id];return LVN[c]?c:lvDef()}
/* the body text at the reader's level */
function bOf(p){const l=lvOf(p);return l=='s'&&p.rl?p.rl.s:l=='x'&&p.rl?p.rl.x:(p&&p.b)||''}
function lvBar(p){if(!p||!p.rl)return '';const l=lvOf(p);
 return `<div class="lvb" role="radiogroup" aria-label="Reading level">${Object.keys(LVN).map(k=>`<button type="button" role="radio" data-lvl="${k}" aria-checked="${l==k}" class="${l==k?'on':''}">${LVN[k]}</button>`).join('')}</div>`}
/* a choice on one card; the same as the default drops back to following the default */
function lvSet(p,l){const m=lvMap(),k=p.key||p.id;if(l==lvDef())delete m[k];else m[k]=l;const ks=Object.keys(m);if(ks.length>400)ks.slice(0,ks.length-400).forEach(x=>delete m[x]);ls.set('dr_lvc',m)}
