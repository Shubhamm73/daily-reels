/* ---------- Compounding curiosity (Shubham, 19 Dec, his second list; DATA-SPEC 3.19) ----------
   Seen in the wild: a lesson's or timeless idea's page lists the news, markets and world stories on the device that link
   to it (links, go, ref), newest first. Applied recall: a story that links to an idea read 7 or more days ago says so at
   its top, with one tap back to that idea. Guided trails: Start a rabbit hole and The thread offer a 4-step trail along
   the links, and the trail bar shows four dots for how far along it you are. Blind spots: Your mix shows which areas
   you read and which you rarely touch, with one bridge card. Listen can play only what you haven't read, or skip the
   news. Export to Markdown (You, Settings): notes, highlights, the kept verse and saved trails as one file. */
const linksTo=c=>[...(c.links||[]).map(l=>l&&l.to),...(c.go||[]).map(g=>g&&g.to),c.ref].filter(Boolean);
const NEWSK=new Set(['news','markets','world']);
function wildOf(p){if(!p||!p.key||NEWSK.has(p._k))return [];const out=[];
 for(const c of KN.values())if(c&&NEWSK.has(c._k)&&c.id!==p.id&&linksTo(c).includes(p.key))out.push(c);
 return out.sort((a,b)=>String(b.d||'').localeCompare(String(a.d||''))).slice(0,6)}
function wildB(p){const W=wildOf(p);if(!W.length)return '';
 return `<section class="wild" aria-label="Seen in the wild"><h5>${ic('globe')}<span>Seen in the wild</span></h5><p class="wildp">Where this idea turned up in the news${W.length>1?`, ${W.length} times`:''}:</p>${W.map(c=>{const t=TOP[c._k]||TOP.news;return `<button type="button" class="lk wlk" data-hopen="${esc(c.id)}" style="${vars(t)}"><div class="av">${ic(t.ic)}</div><span><small>${esc(t.n)} · ${esc(c.d?dayName(c.d):'')}</small><b>${esc(String(c.t||'').replace(/\*/g,''))}</b></span></button>`}).join('')}</section>`}
/* applied recall: an idea you read a week or more ago, at work in today's story */
function recallB(p){if(!p||!NEWSK.has(p._k))return '';const now=Date.now();
 for(const k of linksTo(p)){const q=byKey[k];if(!q||NEWSK.has(q._k))continue;const at=rd[q.id];if(!at)continue;const days=Math.floor((now-at)/864e5);if(days<7)continue;
  return `<button type="button" class="rcl2" data-hopen="${esc(q.id)}">${ic('bulb')}<span>You met <b>${esc(wLabel(q))}</b> ${days} days ago. Spot it in this story, or tap to see it again.</span></button>`}
 return ''}
{const _pg=page;page=function(p){let h=_pg(p);if(!p)return h;const r=recallB(p),w=wildB(p);
 if(r){const i=h.indexOf('<h1');if(i>=0)h=h.slice(0,i)+r+h.slice(i)}
 if(w){const i=h.indexOf('<div class="acts dacts">');if(i>=0)h=h.slice(0,i)+w+h.slice(i)}return h}}

/* guided trails: four ideas joined by their links */
let GT=null;
function gtFrom(p){if(!p||!p.key)return null;const ks=[p.key],ids=[p.id],seen=new Set([wLabel(p).toLowerCase()]);let cur=p;
 /* four different ideas: never the same card twice, and never two cards that share a name (a lesson and its library twin) */
 for(let s=0;s<3;s++){const I=wItems(cur).filter(n=>n.id&&!ks.includes(n.k));const n=I.find(n=>{const q=byId(n.id)||KN.get(n.id);return q&&!seen.has(wLabel(q).toLowerCase())});if(!n)return null;const q=byId(n.id)||KN.get(n.id);seen.add(wLabel(q).toLowerCase());ks.push(n.k);ids.push(n.id);cur=q}
 return {k:ks,ids}}
function gtStart(t){GT={k:t.k,ids:t.ids};try{sessionStorage.setItem('dr_gt',JSON.stringify(GT))}catch(e){}}
try{const g=JSON.parse(sessionStorage.getItem('dr_gt')||'null');if(g&&Array.isArray(g.k))GT=g}catch(e){}
{const _t=wTrail;wTrail=function(){const h=_t();const p=state.det;if(!GT||!p)return h;const i=GT.k.indexOf(p.key);if(i<0)return h;
 const nx=GT.k[i+1],q=nx&&(byKey[nx]||KN.get(GT.ids[i+1]));
 const dots=`<span class="gtd" aria-label="Step ${i+1} of ${GT.k.length}">${GT.k.map((_,j)=>`<i class="${j<i?'done':j==i?'on':''}"></i>`).join('')}</span>`;
 return h+`<nav class="gtb" aria-label="A four-step trail">${dots}<span class="gtl">${i==GT.k.length-1?'Trail done: four ideas, one thread':`Step ${i+1} of ${GT.k.length}`}</span>${q?`<button type="button" class="gtn" data-wk="${esc(nx)}">Next: ${esc(wLabel(q))} ›</button>`:''}</nav>`}}
/* Start a rabbit hole: each start offers its four steps */
{const _x=xStarts;xStarts=function(Lx){const h=_x(Lx);if(!h)return h;return h.replace(/<button class="lk wlk" data-hopen="([^"]+)"([\s\S]*?)<\/button>/g,(m,id)=>{const p=byId(id)||KN.get(id),t=p&&gtFrom(p);if(!t)return m;
  const names=t.ids.map(x=>{const q=byId(x)||KN.get(x);return q?wLabel(q):''}).filter(Boolean);return m+`<button type="button" class="gts" data-gts="${esc(t.ids.join('|'))}" data-gtk="${esc(t.k.join('|'))}">${ic('wander')}<span><small>A four-step trail</small><b>${esc(names.join(' → '))}</b></span></button>`})}}
dev.addEventListener('click',e=>{const b=e.target.closest('[data-gts]');if(!b)return;e.stopPropagation();e.preventDefault();const ids=b.dataset.gts.split('|'),k=b.dataset.gtk.split('|');gtStart({k,ids});WT=[];const p=byId(ids[0])||KN.get(ids[0]);if(p){buzz(6);open(prep(p))}},true);
/* The thread: follow it four steps */
{const _b=bridgeB;bridgeB=function(p){const h=_b(p);if(!h)return h;const t=gtFrom(p);if(!t)return h;return h.replace('<div class="bxa">',()=>`<button type="button" class="gts gtsb" data-gts="${esc(t.ids.join('|'))}" data-gtk="${esc(t.k.join('|'))}">${ic('wander')}<span><b>Follow it four steps ›</b></span></button><div class="bxa">`)}}

/* blind spots in Your mix: what you read by area, the area you rarely touch, and one card that bridges to it */
const AREAS=[['News and world',c=>c._k=='news'||c._k=='world'],['Markets and money',c=>c._k=='markets'||['micro','macro','money','fin'].includes(c.tp)],
 ['Science and nature',c=>['phys','chem','envs','mnat','anim','bio','nature','how','big'].includes(c.tp)],['History and stories',c=>['hist','story','words'].includes(c.tp)],
 ['Mind and behaviour',c=>['psych','pers','game','grit','stat','math'].includes(c.tp)],['Wisdom, verses and poems',c=>['wis','veda','philo','ethics','poem'].includes(c.tp)||c._k=='poems'],
 ['Technology',c=>['cs','ai','ml','power'].includes(c.tp)]];
const areaOfC=c=>{const a=AREAS.findIndex(([,f])=>f(c));return a<0?-1:a};
function blindB(){const n=AREAS.map(()=>0);let tot=0;for(const id of Object.keys(rd)){const c=KN.get(id);if(!c)continue;const a=areaOfC(c);if(a>=0){n[a]++;tot++}}
 if(tot<5)return `<div class="blind"><h5>Your blind spots</h5><p class="kms">Read a few more cards and this shows which areas you lean on and which you rarely touch.</p></div>`;
 const mx=Math.max(...n),lo=n.indexOf(Math.min(...n)),hiA=n.indexOf(mx);
 const cand=[...KN.values()].filter(c=>c&&!rd[c.id]&&areaOfC(c)===lo&&!NEWSK.has(c._k)),heavy=new Set([...KN.values()].filter(c=>rd[c.id]&&areaOfC(c)===hiA).map(c=>c.key));
 const br=cand.find(c=>linksTo(c).some(k=>heavy.has(k)))||cand.find(c=>[...KN.values()].some(h=>rd[h.id]&&areaOfC(h)===hiA&&linksTo(h).includes(c.key)))||cand[0];
 return `<div class="blind"><h5>Your blind spots</h5><p class="kms">What you have read on this device, by area. No scores; just where you lean.</p><div class="blr">${AREAS.map(([l],i)=>`<div class="${i===lo?'lo':''}"><span>${esc(l)}</span><i><b style="transform:scaleX(${mx?(n[i]/mx).toFixed(3):0})"></b></i><small>${n[i]}</small></div>`).join('')}</div>
  ${br?`<p class="blb">You rarely read <b>${esc(AREAS[lo][0].toLowerCase())}</b>. One way in from what you like:</p><button type="button" class="lk wlk" data-hopen="${esc(br.id)}" style="${vars(br._tl?TOP.lessons:TOP[br._k]||TOP.lessons)}"><div class="av">${ic('wander')}</div><span><small>${esc(br._tl?'Timeless':tpName(br.tp))}</small><b>${esc(String(br.t||'').replace(/\*/g,''))}</b></span></button>`:''}</div>`}
{const _m=mixBlock;mixBlock=function(){return _m()+blindB()}}

/* Listen: play everything, only what you haven't read, or skip the news */
const LMODE=()=>{const v=ls.get('dr_lmode','all');return ['all','unread','nonews'].includes(v)?v:'all'};
const lSkip=(p,m)=>{if(!p||p.ch=='open'||p.ch=='close'||m=='all')return false;if(m=='nonews')return ['news','markets','world'].includes(p.ch);const c=partCard(p);return !!(c&&rd[c.id])};
{const _o=onTime;onTime=function(){_o.apply(this,arguments);const a=LX.a,m=LMODE();if(!a||a.paused||m=='all'||!LX.j)return;const P=LX.j.parts,i=partAt(a.currentTime);if(!lSkip(P[i],m))return;
 let j=i+1;while(j<P.length&&lSkip(P[j],m))j++;if(j>=P.length){a.currentTime=Math.max(0,(a.duration||LX.j.dur)-.2);return}if(P[j].t0>a.currentTime)a.currentTime=P[j].t0+.01}}
{const _s=sheetHTML;sheetHTML=function(){const m=LMODE(),b=(k,l)=>`<button type="button" data-lmode="${k}" aria-pressed="${m==k}" class="${m==k?'on':''}">${l}</button>`;
 return _s().replace('<nav class="lchs"',`<div class="lmode" role="group" aria-label="What to play">${b('all','Everything')}${b('unread','Only unread')}${b('nonews','Skip news')}</div><nav class="lchs"`)}}
dev.addEventListener('click',e=>{const b=e.target.closest('[data-lmode]');if(!b)return;e.stopPropagation();e.preventDefault();ls.set('dr_lmode',b.dataset.lmode);buzz(4);
 b.parentNode.querySelectorAll('[data-lmode]').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 toast(b.dataset.lmode=='all'?'Playing everything':b.dataset.lmode=='unread'?'Skipping what you’ve read':'Skipping the news')},true);

/* Export to Markdown, for Obsidian or any notes app */
function mdExport(){const L=[`# Sutras notes`,``,`Exported ${new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}.`,``];
 const T=c=>String((c&&c.t)||'').replace(/\*/g,''),day=c=>c&&c.d&&/^\d{4}/.test(c.d)?` (${c.d})`:'',link=c=>c&&c.id?`${location.origin}${location.pathname}#p=${encodeURIComponent(c.id)}`:'';
 const N=Object.entries(notes||{}).filter(([,v])=>v&&typeof v._note=='string'&&v._note.trim());
 if(N.length){L.push('## Notes','');for(const [id,v] of N){const c=KN.get(id)||v;L.push(`### ${T(c)}${day(c)}`,'',v._note.trim(),'',`Source: ${link(c)||'Sutras'}`,'')}}
 const H=Object.entries(hls||{}).filter(([,v])=>v&&Array.isArray(v._hl)&&v._hl.length);
 if(H.length){L.push('## Highlights','');for(const [id,v] of H){const c=KN.get(id)||v;L.push(`### ${T(c)}${day(c)}`,'');for(const x of v._hl)L.push(`> ${String(x).replace(/\n/g,' ')}`,'');L.push(`Source: ${link(c)}`,'')}}
 if(keepV&&keepV.p){const v=keepV.p;L.push('## Kept verse','',`### ${T(v)}`,'');for(const l of (v.vr&&v.vr.dv)||[])L.push(`> ${l}`);if(v.vr&&v.vr.en)L.push('',`*${v.vr.en}*`);if(v.vr&&v.vr.src)L.push('',`— ${v.vr.src}`);L.push('')}
 const R=(typeof trlGet=='function'?trlGet():[]);if(R.length){L.push('## Trails','');for(const t of R){L.push(`- ${t.ids.map(id=>{const c=byId(id)||KN.get(id);return c?(c.sh||T(c)):''}).filter(Boolean).join(' → ')}`)}L.push('')}
 if(L.length<=4)L.push('Nothing to export yet: write a note, highlight a line, keep a verse or save a trail.');
 const blob=new Blob([L.join('\n')],{type:'text/markdown'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`sutras-notes-${new Date().toISOString().slice(0,10)}.md`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Saved to your downloads')}
{const _a=appRows;appRows=function(){return `<div class="sets"><button class="setr sapp" data-exp="md"><span><b>Export to Markdown</b><small>Your notes, highlights, kept verse and trails as one file, for Obsidian or any notes app.</small></span><i class="sai">${ic('dl')}</i></button></div>`+_a()}}
dev.addEventListener('click',e=>{if(!e.target.closest('[data-exp]'))return;e.stopPropagation();e.preventDefault();buzz(6);mdExport()},true);
