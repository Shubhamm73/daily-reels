/* ---- Simple, Standard and Expert that truly differ, and "Read the full story" (Shubham, 19 Dec; DATA-SPEC 3.12) ----
   "From simple to standard to expert, the content and the data representation should expand ... The expert mode should
   actually feel like expert mode." On a story's page, under its text:
   - Simple: the gist (rl.s) and one line to carry; the story's parts stay below for anyone who wants them.
   - Standard: the text (b) and the story's parts, as before.
   - Expert: the expert text (rl.x) and the expert layer xp: how it works underneath, the numbers as a table, what came
     before, what is uncertain or argued, key terms and primary sources.
   And on every news, markets and world story, "Read the full story" opens the exact article it rests on (full). */
const okU=u=>typeof u=='string'&&/^https:\/\/[^\s"<>]+$/.test(u);
function xpB(p){const x=p.xp;if(!x)return '';const d=x.data||{},C=Array.isArray(d.cols)&&d.cols.length>=2?d.cols:null,rows=(d.rows||[]).filter(r=>Array.isArray(r)&&r.length==(C?C.length+1:2));
  const sec=(h,b)=>b?`<section class="xps"><h5>${h}</h5>${b}</section>`:'';
  const P=p._k=='poems'||p.tp=='poem',T=P?['How the poem works','The tradition it writes in','Other readings','Words and devices']:['How it works underneath','What came before','What is uncertain','Key terms'];
  return `<div class="xpl" aria-label="Expert layer"><div class="xpt">${ic('chart')}<span>Expert layer</span></div>`
   +sec(T[0],x.how?`<p>${hl(x.how)}</p>`:'')
   +sec('The numbers',rows.length?`<table class="xpd${C?' xpc':''}">${d.cap?`<caption>${esc(d.cap)}</caption>`:''}${C?`<thead><tr><td></td>${C.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>`:''}<tbody>${rows.map(r=>`<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>${d.s&&okU(d.s[1])?`<p class="xpsrc">Source: <a href="${esc(d.s[1])}" target="_blank" rel="noopener noreferrer">${esc(d.s[0])}</a></p>`:''}`:'')
   +sec(T[1],x.past?`<p>${hl(x.past)}</p>`:'')
   +sec(T[2],x.unk?`<p>${hl(x.unk)}</p>`:'')
   +sec(T[3],(x.terms||[]).length?`<dl class="xpk">${x.terms.map(t=>`<dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd>`).join('')}</dl>`:'')
   +sec('Primary sources',(x.src||[]).filter(s=>s&&okU(s[1])).length?`<ul class="xpr">${x.src.filter(s=>s&&okU(s[1])).map(s=>`<li><a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a></li>`).join('')}</ul>`:'')
   +`</div>`}
function lvxB(p){const l=lvOf(p);
  if(l=='x')return xpB(p);
  if(l=='s'){const t=p.take||p.why;return t?`<div class="why lvs"><b class="wh">In one line</b>${hl(t)}</div>`:''}
  return ''}
const fullB=p=>p.full&&okU(p.full[1])?`<a class="fullb" href="${esc(p.full[1])}" target="_blank" rel="noopener noreferrer">${ic('link')}<span>Read the full story</span><small>${esc(p.full[0])}</small></a>`:'';
{const _pg=page;page=function(p){const h=_pg(p);if(!p||!p.rl&&!p.full)return h;
  return h.replace(/(<p class="lvt">[\s\S]*?<\/p>)/,m=>m+`<div class="lvx">${p.rl?lvxB(p):''}</div>${fullB(p)}`)}}
/* switching the level on a story's page redraws the extra layer too (24v-levels.js redraws the text) */
dp.addEventListener('click',e=>{const b=e.target.closest('.lvb button[data-lvl]');if(!b)return;const p=state.det;if(!p||!p.rl)return;
  requestAnimationFrame(()=>{const x=dp.querySelector('.lvx');if(x){x.innerHTML=lvxB(p);dp.classList.toggle("lvexp",lvOf(p)=="x")}})},true);
