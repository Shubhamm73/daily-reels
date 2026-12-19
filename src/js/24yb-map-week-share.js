/* ---------- item 106b: the map of what you read, your week in ideas (Sundays), share as a picture ----------
   All on the device: dr_read (what you read), dr_walk (trails you followed from one idea to the next). */
Object.assign(X,{nodes:'<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.3 7.9l2.6 7.7M15.7 7.2l-2.6 8.4M8.5 6.8l7-.6"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'});
/* trails: every hop from one story to another through Wander on, an underlined idea or a series */
let walk=ls.get('dr_walk',[]);if(!Array.isArray(walk))walk=[];
{const _o=open;open=function(p,how){const from=how=='wander'&&WT.length?WT[WT.length-1]:null;_o(p,how);
 if(from&&p&&from!==p.id){walk.push([from,p.id,Date.now()]);if(walk.length>400)walk=walk.slice(-400);ls.set('dr_walk',walk)}}}
const KMG=[['news','News'],['world','World'],['markets','Markets'],['lessons','Lessons'],['tl','Timeless'],['poems','Poems']];
const kgOf=p=>p._tl?'tl':TOP[p._k]?p._k:'news',kgAc=g=>g=='tl'?'#b69cff':(TOP[g]||TOP.news).ac;
/* what you read since a moment, newest first, as cards on hand */
function kmRead(since){const out=[];for(const [id,t] of Object.entries(rd).sort((a,b)=>b[1]-a[1])){if(+t<since)break;const p=KN.get(id);if(p)out.push(prep(p))}return out}
function kmEdges(P,since){const ids=new Set(P.map(p=>p.id)),E=new Map(),key=(a,b)=>a<b?a+'|'+b:b+'|'+a;
 for(const [a,b,t] of walk)if(+t>=since&&ids.has(a)&&ids.has(b))E.set(key(a,b),{a,b,w:1});
 const byK=new Map(P.map(p=>[p.key,p.id]));
 for(const p of P)for(const g of [...(p.go||[]),...(p.links||[])]){const b=byK.get(g.to);if(b&&b!==p.id&&!E.has(key(p.id,b)))E.set(key(p.id,b),{a:p.id,b,w:0})}
 return [...E.values()]}
/* clusters by section on a ring; each cluster a small sunflower, newest in the middle */
function kmSVG(P,since,mini){const S=mini?220:360,c=S/2,G=KMG.filter(([g])=>P.some(p=>kgOf(p)==g)),R=G.length>1?S*(mini?.3:.31):0,pos=new Map(),lab=[];
 G.forEach(([g,n],gi)=>{const a=-Math.PI/2+gi*2*Math.PI/G.length,cx=c+R*Math.cos(a),cy=c+R*Math.sin(a),Q=P.filter(p=>kgOf(p)==g).slice(0,mini?30:70),st=mini?4.6:6.4;
  Q.forEach((p,i)=>{const r=st*Math.sqrt(i+.6),t=i*2.39996;pos.set(p.id,[cx+r*Math.cos(t),cy+r*Math.sin(t),g])});
  if(!mini){const rr=st*Math.sqrt(Q.length+.6)+12,ly=cy<c-4?cy-rr:cy+rr+10;lab.push(`<text class="kml" x="${cx.toFixed(1)}" y="${Math.max(12,Math.min(S-4,ly)).toFixed(1)}" text-anchor="middle">${esc(n)} · ${Q.length}</text>`)}});
 const E=kmEdges(P.filter(p=>pos.has(p.id)),since);
 const ln=E.map(e=>{const a=pos.get(e.a),b=pos.get(e.b);return `<line class="${e.w?'kmw':'kmk'}" data-a="${esc(e.a)}" data-b="${esc(e.b)}" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`}).join('');
 const dots=[...pos].map(([id,[x,y,g]])=>{const p=KN.get(id),t=String((p&&(p.sh||p.idea||p.t))||'').replace(/\*/g,'');return `<g class="kmd"${mini?'':` data-km="${esc(id)}" role="button" tabindex="-1" aria-label="${esc(t)}"`}><circle class="kmh" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${mini?0:11}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${mini?2.6:4.2}" fill="${kgAc(g)}"/><title>${esc(t)}</title></g>`}).join('');
 return `<svg class="kmap${mini?' mini':''}" viewBox="0 0 ${S} ${S}" role="img" aria-label="${P.length} ideas you read, in ${G.length} sections, with ${E.length} links between them">${ln}${dots}${lab.join('')}</svg>`}
function kmBlock(){const P=kmRead(0);if(!P.length)return `<div class="kmb"><p class="kms">Read a few stories and your map starts to draw itself: each dot is an idea, each line a link you can follow.</p></div>`;
 const E=kmEdges(P,0),w=E.filter(e=>e.w).length;
 return `<div class="kmb"><p class="kms"><b>${P.length}</b> ${P.length==1?'idea':'ideas'} you read${w?`, <b>${w}</b> ${w==1?'trail':'trails'} you followed`:''}. Lines join ideas that connect; brighter ones are trails you walked. Tap a dot to see it and its links; tap it again to open it.</p>${kmSVG(P,0)}<div class="kmpv" aria-live="polite" hidden></div></div>${divider('Read lately','Newest first')}`}
YOU_TABS.push(['map','Map','nodes',['Nothing read yet','Read a few stories and your map starts to draw itself.']]);
{const _c=compose;compose=function(){const r=_c();if(state.f=='you'&&state.yt=='map'){r.head=(r.head||'')+kmBlock();r.list=kmRead(0).slice(0,20)}return r}}
/* a dot: the first tap shows what it is and lights its links (on a phone there is no hover to show a name); a second
   tap, or Open, opens it; a tap on the empty map clears it (audit, 19 Dec) */
function kmSel(svg,id){const pv=svg.parentNode.querySelector('.kmpv');svg.querySelectorAll('.kmd.on,.kmd.nb').forEach(x=>x.classList.remove('on','nb'));svg.querySelectorAll('line.lk').forEach(x=>x.classList.remove('lk'));
 if(!id){svg.classList.remove('sel');if(pv){pv.hidden=true;pv.innerHTML=''}return}
 const nb=new Set();svg.querySelectorAll('line').forEach(l=>{if(l.dataset.a===id||l.dataset.b===id){l.classList.add('lk');nb.add(l.dataset.a===id?l.dataset.b:l.dataset.a)}});
 svg.querySelectorAll('[data-km]').forEach(g=>{if(g.dataset.km===id)g.classList.add('on');else if(nb.has(g.dataset.km))g.classList.add('nb')});svg.classList.add('sel');
 const p=KN.get(id);if(!pv||!p)return;const t=String(p.sh||p.idea||p.t||'').replace(/\*/g,''),tp=TOP[p._k]||TOP.lessons;
 pv.innerHTML=`<small>${esc(p._k=='lessons'||p._tl?subjOf(p):tp.n)}</small><b>${esc(t)}</b><span>${nb.size?`${nb.size} ${nb.size==1?'link':'links'} on your map`:'No links on your map yet'}</span><button type="button" class="kmgo" data-hopen="${esc(id)}">Open ›</button>`;pv.hidden=false}
dev.addEventListener('click',e=>{const svg=e.target.closest('.kmap:not(.mini)');if(!svg)return;const g=e.target.closest('[data-km]');e.stopPropagation();
 if(!g){kmSel(svg,null);return}const id=g.dataset.km;if(g.classList.contains('on')){const p=KN.get(id);if(p){buzz(6);open(p)}return}buzz(4);kmSel(svg,id)},true);

/* ---- your week in ideas, inside the Sunday card and the archive's week page ---- */
function weekIdeas(){const since=Date.now()-7*864e5,P=kmRead(since);if(!P.length)return '';const w=walk.filter(x=>+x[2]>=since).length;
 const carry=P.find(p=>p.take)||P.find(p=>p.why),cl=carry?unmk(carry.take||carry.why):'';
 const ser=P.filter(p=>p.arc).map(p=>{const parts=arcParts(p),last=parts[parts.length-1];return last&&last.arc.i<last.arc.of&&last.arc.next?last:null}).filter(Boolean)[0];
 return `<div class="wki"><small>Your week in ideas</small><p><b>${P.length}</b> ${P.length==1?'idea':'ideas'}${w?`, <b>${w}</b> ${w==1?'trail':'trails'} followed`:''}, and how they link. No scores.</p>${kmSVG(P,since,1)}
 ${cl?`<div class="wkc2"><small>One line to carry</small><p>${esc(cl)}</p></div>`:''}${ser?`<p class="wks2">Next in “${esc(ser.arc.n)}”: ${esc(ser.arc.next)}</p>`:''}<button type="button" class="wkg2" data-ymap="1">Open your map ›</button></div>`}
{const _d=digestCard;digestCard=function(inArch){const h=_d(inArch);if(!h)return h;const b=weekIdeas();return b?h.replace('<p class="wkr">',()=>b+'<p class="wkr">'):h}}
dev.addEventListener('click',e=>{const b=e.target.closest('[data-ymap]');if(!b)return;e.stopPropagation();if(state.det)closeP();state.yt='map';if(state.f=='you')render();else setF('you')},true);

/* ---- share as a picture: drawn on the phone, no screenshot clutter, with a link back ---- */
function wrapTxt(g,t,w,max){const W=String(t).split(/\s+/),L=[];let s='';for(const x of W){const n=s?s+' '+x:x;if(g.measureText(n).width>w&&s){L.push(s);s=x;if(L.length==max)break}else s=n}if(L.length<max&&s)L.push(s);
 if(L.length==max&&W.join(' ')!==L.join(' ')){let l=L[max-1];while(l&&g.measureText(l+'…').width>w)l=l.replace(/\s*\S+$/,'');L[max-1]=l+'…'}return L}
async function sharePic(p){if(!p)return;prep(p);const C=document.createElement('canvas');C.width=1080;C.height=1350;const g=C.getContext('2d'),t=TOP[p._k]||TOP.news,ac=p._tl?'#b69cff':t.ac;
 /* each kind in its own type (audit, 19 Dec): lessons, wisdom, poems and timeless titles in Fraunces, a verse in the
    Devanagari face, and the Sutras mark with the address at the foot */
 const ff=getComputedStyle(document.body).fontFamily||'system-ui,sans-serif',isL=p._k=='lessons'||p._k=='poems'||p._tl,FR="'DR Fraunces',Georgia,serif",DV="'DR Devanagari','Noto Serif Devanagari',serif";
 try{await Promise.all([document.fonts.load(`700 66px ${FR}`),document.fonts.load(`500 44px ${DV}`,'सू'),document.fonts.load(`700 24px 'DR Space Grotesk'`)])}catch(e){}try{await document.fonts.ready}catch(e){}
 g.fillStyle='#000';g.fillRect(0,0,1080,1350);const gr=g.createRadialGradient(940,120,0,940,120,760);gr.addColorStop(0,ac+'40');gr.addColorStop(1,ac+'00');g.fillStyle=gr;g.fillRect(0,0,1080,1350);
 g.fillStyle=ac;g.fillRect(96,120,64,8);
 const lab=(p._k=='lessons'?subjOf(p):p._tl?'Timeless':t.n)||'Sutras';try{g.letterSpacing='3px'}catch(e){}g.font=`800 30px ${ff}`;g.fillText(String(lab).toUpperCase(),96,184);try{g.letterSpacing='0px'}catch(e){}
 let y=270;g.fillStyle='#e7e9ea';g.font=isL?`700 66px ${FR}`:`800 68px ${ff}`;for(const l of wrapTxt(g,unmk(p.t||''),888,5)){g.fillText(l,96,y);y+=84}
 if(p.tp=='veda'&&p.vr&&(p.vr.dv||[]).length){y+=20;g.fillStyle='#ffd9a3';g.font=`500 44px ${DV}`;for(const l of p.vr.dv.slice(0,4))for(const w of wrapTxt(g,l,888,2)){g.fillText(w,96,y);y+=66}y+=6}
 y+=30;g.fillStyle='#c4c8cc';g.font=`400 42px ${ff}`;
 const body=p.lines&&p.lines.length?p.lines.join(' / '):sents(unmk(bOf(p))).slice(0,2).join(' ');for(const l of wrapTxt(g,body,888,Math.max(3,Math.floor((1010-y)/60)))){g.fillText(l,96,y);y+=60}
 const tk=p.take||p.why?unmk(p.take||p.why):'';if(tk&&y<1000){y+=36;g.fillStyle=ac;g.fillRect(96,y-34,6,Math.min(3,Math.floor((1150-y)/52))*52+4);g.fillStyle='#e7e9ea';g.font=`italic 500 38px ${ff}`;for(const l of wrapTxt(g,tk,850,Math.min(3,Math.floor((1150-y)/52)))){g.fillText(l,126,y);y+=52}}
 g.fillStyle='#2f3336';g.fillRect(96,1214,888,2);
 const host=(location.host+location.pathname).replace(/\/$/,'');g.font=`500 28px ${ff}`;const hw=g.measureText(host).width+44;
 g.strokeStyle='#3a3f44';g.lineWidth=2;g.beginPath();if(g.roundRect)g.roundRect(96,1236,hw,52,26);else g.rect(96,1236,hw,52);g.stroke();g.fillStyle='#aab4be';g.fillText(host,118,1271);
 g.fillStyle=ac;g.font=`600 64px ${DV}`;g.textAlign='right';g.fillText('सू',984,1282);g.textAlign='left';
 const blob=await new Promise(r=>C.toBlob(r,'image/png'));if(!blob){toast('Couldn’t draw the picture');return}
 const file=new File([blob],'sutras-'+(p.key||'card')+'.png',{type:'image/png'}),url=location.origin+location.pathname+'#p='+encodeURIComponent(p.id);
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:unmk(p.t||''),text:url});return}}catch(e){if(e&&e.name=='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Picture saved to your downloads')}
{const _o=mshOpen;mshOpen=function(p,from){_o(p,from);const s=msh.querySelector('[data-mo="share"]');if(s&&!msh.querySelector('[data-mo="pic"]'))s.insertAdjacentHTML('afterend',mshRow('pic','image','Share as a picture','A clean image of this card, with a link back'))}}
msh.addEventListener('click',e=>{const b=e.target.closest('[data-mo="pic"]');if(!b)return;e.stopImmediatePropagation();const p=mshP;mshClose();if(p)setTimeout(()=>sharePic(p),60)},true);
