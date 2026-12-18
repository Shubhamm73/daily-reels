/* ---------- upgrades beyond the mockup (his ask, 18 Dec night: "small-small, big-big, whatever it is") ----------
   1. Pick up where you left off: a story closed part-way (not marked read) comes back at the top of For you with how
      far you got, and a tap opens it at the same spot (dr_half, on the device; up to 3 days, newest two shown).
   2. Why this card?: the ⋯ sheet says in one line why a card is on For you (today's news, carried from an earlier day,
      outside your usual, more of a topic you asked for, a topic you finish often, timeless).
   3. Keys on a laptop: j and k move card by card, o or Enter opens, l likes, s saves, / searches, ? lists the keys. */

/* 1. pick up where you left off */
let half=ls.get('dr_half',{});if(!half||typeof half!='object'||Array.isArray(half))half={};
const halfSave=()=>ls.set('dr_half',half);
function halfNote(){const p=state.det,b=dp.querySelector('.dbody');if(!p||!b||!p.id)return;const max=b.scrollHeight-b.clientHeight;
 if(rd[p.id]||max<b.clientHeight){if(half[p.id]){delete half[p.id];halfSave()}return}
 const f=Math.max(0,Math.min(1,b.scrollTop/max));
 if(f>=0.12&&f<=0.92){half[p.id]={f:+f.toFixed(2),dsa:typeof dsAt=='function'?dsAt():null,at:Date.now()};
  const ks=Object.keys(half).sort((a,c)=>half[c].at-half[a].at);ks.slice(10).forEach(k=>delete half[k]);halfSave()}
 else if(half[p.id]){delete half[p.id];halfSave()}}
{const _c=closeP;closeP=function(){try{halfNote()}catch(e){}return _c.apply(this,arguments)}}
{const _m=markRead;markRead=function(p,on=true){const r=_m(p,on);if(on&&p&&half[p.id]){delete half[p.id];halfSave()}return r}}
function halfList(){const now=Date.now(),out=[];for(const [id,v] of Object.entries(half).sort((a,c)=>c[1].at-a[1].at)){if(!v||now-v.at>3*864e5||rd[id])continue;const p=byId(id)||KN.get(id);if(p&&!hid[id])out.push([prep(p),v]);if(out.length>=2)break}return out}
function halfB(){const L=halfList();if(!L.length)return '';
 return `<div class="half"><div class="hft">${ic('book')}<span>Pick up where you left off</span></div>${L.map(([p,v])=>`<button type="button" class="hfr" data-half="${esc(p.id)}" style="${vars(p._tl?TOP.lessons:TOP[p._k]||TOP.news)}"><b>${esc(String(p.sh||p.t||'').replace(/\*/g,''))}</b><small>About ${Math.max(10,Math.round(v.f*10)*10)}% read · ${esc(whenOf(p))}</small><i class="hfb"><i style="transform:scaleX(${v.f})"></i></i></button>`).join('')}</div>`}
{const _c=compose;compose=function(){const r=_c.apply(this,arguments);if(state.f==='all'&&r&&(typeof FF=='undefined'||FF=='all')){const h=halfB();if(h){const i=(r.head||'').indexOf('<div class="ffc"');
  if(i>=0){const j=r.head.indexOf('</div>',i)+6;r.head=r.head.slice(0,j)+h+r.head.slice(j)}else r.head=h+(r.head||'')}}return r}}
function halfOpen(id){const p=byId(id)||KN.get(id);if(!p)return;const v=half[id];open(p);if(!v||!v.dsa)return;
 setTimeout(()=>{const b=dp.querySelector('.dbody');if(!b||state.det!==p)return;const go=()=>{const s=b.querySelectorAll('.dsec')[v.dsa.i];if(s)b.scrollTop+=s.getBoundingClientRect().top-b.getBoundingClientRect().top-v.dsa.dy};go();requestAnimationFrame(go)},420)}
dev.addEventListener('click',e=>{const h=e.target.closest('[data-half]');if(!h)return;e.stopPropagation();e.preventDefault();buzz(6);halfOpen(h.dataset.half)},true);

/* 2. why this card? */
function whyLine(p){if(!p||state.f!=='all')return '';const tp=p.tp,n=tp?tpName(tp):'';
 if(CY.has(p.id))return `Still unread from ${cyDay(p.d)}. Lessons, verses and poems stay until you read them.`;
 if(XSET.has(p.id))return 'Outside your usual, so you keep meeting new things. Set how often in You, Your mix.';
 if(p._tl)return 'Timeless: an idea that doesn’t age, from the library.';
 if(['news','world','markets'].includes(p._k))return 'Today’s edition. News shows only on its own day.';
 if(tp&&mix.t&&mix.t[tp]=='more')return `You asked for more ${n}.`;
 const s=tp&&prof.t[tp];if(s&&(+s.r||0)>=3)return `You often read ${n} to the end, so it comes up a little more.`;
 return n?`Today’s ${n} card, from today’s edition.`:'From today’s edition.'}
{const _o=mshOpen;mshOpen=function(p,from){_o(p,from);const w=whyLine(p);const h=msh.querySelector('.mhd');if(w&&h)h.insertAdjacentHTML('afterend',`<p class="mwhy"><b>Why this card?</b> ${esc(w)}</p>`)}}

/* 3. keys on a laptop */
const KEYS=[['j','Next card'],['k','Previous card'],['o','Open the card (or Enter)'],['l','Like'],['s','Save'],['/','Search'],['Esc','Close'],['?','These keys']];
let kCur=null;
function kCards(){return [...fin.querySelectorAll(':scope > article.post')]}
function kAt(){const top=(hdr.getBoundingClientRect().bottom||0)+2,C=kCards();if(kCur&&kCur.isConnected){const r=kCur.getBoundingClientRect();if(r.bottom>top&&r.top<innerHeight)return kCur}return C.find(el=>el.getBoundingClientRect().bottom>top+40)||null}
function kGo(d){const C=kCards();if(!C.length)return;const at=kAt();let i=at?C.indexOf(at)+d:0;i=Math.max(0,Math.min(C.length-1,i));const el=C[i];
 if(kCur&&kCur!==el)kCur.classList.remove('kcur');kCur=el;el.classList.add('kcur');const top=(hdr.getBoundingClientRect().bottom||0)+8;
 scrollTo({top:PG.scrollTop+el.getBoundingClientRect().top-top,behavior:beh()})}
addEventListener('keydown',e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target,tag=t&&t.tagName;
 if(tag=='INPUT'||tag=='TEXTAREA'||tag=='SELECT'||(t&&t.isContentEditable))return;if(!msh.hidden)return;
 const k=e.key;
 if(k=='?'){e.preventDefault();toast(KEYS.map(([a,b])=>a+' '+b).join(' · '));return}
 if(k=='/'){e.preventDefault();openSearch('');return}
 if(state.det){if(k=='l'||k=='s'){const b=dp.querySelector(k=='l'?'.dacts .act.lv':'.dacts .act.sv');if(b){e.preventDefault();b.click()}}return}
 if(k=='j'||k=='k'){e.preventDefault();kGo(k=='j'?1:-1);return}
 const el=kAt();if(!el)return;
 if(k=='o'||(k=='Enter'&&t===document.body)){const p=byId(el.dataset.id);if(p){e.preventDefault();open(p)}return}
 if(k=='l'||k=='s'){const b=el.querySelector(k=='l'?'.act.lv':'.act.sv');if(b){e.preventDefault();b.click()}}});
/* app shortcuts: press and hold the Sutras icon (Android, Windows, Mac) for Listen, Saved or Search; the manifest's
   shortcuts open ./?go=listen|saved|search, and this opens that place once the day is on screen, then tidies the address */
{const _f=first;first=function(){const r=_f.apply(this,arguments);try{const g=new URLSearchParams(location.search).get('go');
 if(g){history.replaceState(history.state,'',location.pathname+location.hash);
  setTimeout(()=>{if(g==='saved'){if(state.det)closeP(true);state.yt='saved';if(state.f==='you')render();else setF('you')}else if(g==='search')openSearch('');else if(g==='listen'){const b=document.querySelector('[data-f="listen"]');b&&b.click()}},60)}}catch(e){}return r}}
/* a story's part tabs never scroll sideways: when they don't fit one row (with room for a tab that turns bold) they share the row, each name on up to two lines (class tall, 30f-fit.css) */
function progFit(){const pr=dp.querySelector('.prog');if(!pr)return;pr.classList.remove('tall');if(pr.scrollWidth>pr.clientWidth-16)pr.classList.add('tall')}
{const _o=open;open=function(){const r=_o.apply(this,arguments);try{progFit();requestAnimationFrame(progFit);setTimeout(progFit,260);document.fonts&&document.fonts.ready.then(()=>{if(state.det)progFit()})}catch(e){}return r}}
{let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(state.det)progFit()},180)},{passive:true})}
