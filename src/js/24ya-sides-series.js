/* ---------- item 106a: Both sides and series ----------
   sides (DATA-SPEC 3.5): one hard question a news or world story raises, the strongest case each way, and where you
   lean, kept on this device (dr_lean). arc (DATA-SPEC 3.6): part i of a short series of lessons or timeless ideas. */
Object.assign(X,{scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM12 3l-2 4M12 3l2 4"/>',
 layers:'<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5"/>'});
let lean=ls.get('dr_lean',{});
const LEANS={y:'I lean yes',u:'Not sure',n:'I lean no'},LEANW={y:'You lean yes',u:'You’re not sure',n:'You lean no'};
/* on the card in the feed: the question, and where you lean once you have said */
function sidesRow(p){const S=p&&p.sides;if(!S||p._k=='lessons'||p._k=='poems')return '';const l=lean[p.id];
 return `<button type="button" class="bsr" data-bs="1" aria-label="Both sides: ${esc(S.q)}"><small>${ic('scale')}<span>Both sides</span></small><span class="bsq1">${esc(S.q)}</span><b>${l?esc(LEANW[l]):'See the case each way ›'}</b></button>`}
/* on the full story: both cases side by side, then your lean */
function sidesSec(p){const S=p&&p.sides;if(!S)return '';const l=lean[p.id],side=(k,c)=>`<div class="bs${c}"><h5>${esc(S[k].l)}</h5><ul>${S[k].pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
 return `<p class="bsq">${esc(S.q)}</p><div class="bsg">${side('yes','y')}${side('no','n')}</div>
 <div class="bsv" role="radiogroup" aria-label="Where do you lean?">${Object.keys(LEANS).map(k=>`<button type="button" role="radio" data-lean="${k}" aria-checked="${l==k}" class="${l==k?'on':''}">${LEANS[k]}</button>`).join('')}</div>
 <p class="bsf" aria-live="polite">${l?`${esc(LEANW[l])}. Tap again to clear it.`:'There’s no right answer. Your lean stays on this device.'}</p>`}
dp.addEventListener('click',e=>{const b=e.target.closest('[data-lean]');if(!b)return;const p=state.det;if(!p)return;const k=b.dataset.lean;
 if(lean[p.id]==k)delete lean[p.id];else lean[p.id]=k;ls.set('dr_lean',lean);buzz(6);const l=lean[p.id];
 b.parentNode.querySelectorAll('[data-lean]').forEach(x=>{const on=x.dataset.lean==l;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});
 const f=dp.querySelector('.bsf');if(f)f.textContent=l?`${LEANW[l]}. Tap again to clear it.`:'There’s no right answer. Your lean stays on this device.';
 const c=cardEl(p),r=c&&c.querySelector('.bsr b');if(r)r.textContent=l?LEANW[l]:'See the case each way ›'});
dev.addEventListener('click',e=>{const b=e.target.closest('.bsr');if(!b)return;e.stopPropagation();e.preventDefault();const c=b.closest('[data-id]'),p=c&&byId(c.dataset.id);if(!p)return;
 open(p);setTimeout(()=>{if(state.det===p)jumpTo(dp.querySelector('.bsq')&&dp.querySelector('.bsq').closest('.dsec'))},380)},true);

/* ---- series ---- */
function arcParts(p){const a=p&&p.arc;if(!a)return [];const m=new Map();for(const q of KN.values()){if(q.arc&&q.arc.k===a.k&&!m.has(q.arc.i))m.set(q.arc.i,prep(q))}m.set(a.i,p);return [...m.entries()].sort((x,y)=>x[0]-y[0]).map(x=>x[1])}
function arcTag(p){const a=p&&p.arc;if(!a)return '';return `<div class="srt"><span>${ic('layers')}Series · ${esc(a.n)} · part ${a.i} of ${a.of}</span><span class="srd" aria-hidden="true">${Array.from({length:a.of},(_,i)=>`<i class="${i<a.i?'d':''}"></i>`).join('')}</span></div>`}
function arcSec(p){const a=p&&p.arc;if(!a)return '';const P=arcParts(p),last=P[P.length-1];
 const rows=P.map(q=>`<button type="button" class="srr${q.id===p.id?' now':''}" data-arc="${esc(q.key)}"${q.id===p.id?' aria-current="true" disabled':''}><i>${q.arc.i}</i><span><b>${esc(q.idea?q.idea[0].toUpperCase()+q.idea.slice(1):q.t)}</b><small>${q.id===p.id?'You’re here':rd[q.id]?'Read':q.d&&q.d!==state.data.date?esc(dayName(q.d)):'Today'}</small></span>${rd[q.id]&&q.id!==p.id?ic('chk'):''}</button>`).join('');
 const nx=last&&last.arc.i<a.of&&last.arc.next?`<div class="srr nx"><i>${last.arc.i+1}</i><span><b>${esc(last.arc.next)}</b><small>Comes in a later edition</small></span></div>`:'';
 return `<p class="srh">${esc(a.n)}: ${a.of} parts, one at a time. Each stands alone.</p><div class="srl">${rows}${nx}</div>`}
dp.addEventListener('click',e=>{const b=e.target.closest('[data-arc]');if(!b||b.disabled)return;wGo(b.dataset.arc,b)});
