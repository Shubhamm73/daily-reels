/* ---------- highlights: select words in a story and tap Highlight. Kept on this device only, painted back each time the
   story opens, listed under You > Highlights and found by search. A tap on a highlight offers to remove it. ---------- */
const hlNorm=s=>String(s||'').replace(/\s+/g,' ').trim();
function hlSave(p,list){if(list.length){const {_rev,_k,_id,_tn,...keep}=p;hls[p.id]={...keep,_hl:list.slice(-24),_at:Date.now()}}else delete hls[p.id];
 ls.set('dr_hl',hls);try{SX.idx=null}catch(e){}}
/* wrap each kept line in <mark>, inside one paragraph, list item or quote at a time (a line may cross a key word in bold) */
function hlPaint(){const p=state.det,b=dp.querySelector('.dbody');if(!p||!b)return;
 b.querySelectorAll('mark.hl').forEach(m=>{const t=document.createTextNode(m.textContent);m.replaceWith(t)});b.normalize();
 const L=hlOf(p.id);if(!L.length)return;
 for(const el of b.querySelectorAll('p,li,blockquote,h2,h3,h4,figcaption,.take,.try,.why')){if(el.closest('svg,button,.acts,.dnote')||el.querySelector('p,li'))continue;
  for(const h0 of L){const nodes=[],tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let txt='';for(let n;(n=tw.nextNode());){nodes.push([n,txt.length]);txt+=n.textContent}
   const flat=txt.replace(/\s/g,' ');let at=flat.indexOf(h0),len=h0.length;
   if(at<0){const re=new RegExp(h0.split(' ').map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s+'));const m=re.exec(flat);if(!m)continue;at=m.index;len=m[0].length}
   const end=at+len;
   for(const [n,o] of nodes){const L0=n.textContent.length,s=Math.max(at,o)-o,e=Math.min(end,o+L0)-o;if(s>=e)continue;
    let mid=n;if(e<L0)mid.splitText(e);if(s>0)mid=mid.splitText(s);
    const mk=document.createElement('mark');mk.className='hl';mid.parentNode.insertBefore(mk,mid);mk.appendChild(mid)}}}}
{const _o=open;open=function(p,how){_o(p,how);if(p&&hlOf(p.id).length){const id=p.id;setTimeout(()=>{if(state.det&&state.det.id==id)try{hlPaint()}catch(e){}},380)}}}
/* the small button under a selection, and the one over a tapped highlight */
const hlb=document.createElement('button');hlb.className='hlb';hlb.hidden=true;document.body.appendChild(hlb);
let hlSel=null,hlT=0;
function hlShow(r,label,kind){hlb.textContent=label;hlb.dataset.k=kind;hlb.hidden=false;const w=hlb.offsetWidth||120,x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)),
  below=r.bottom+10+40<innerHeight;hlb.style.left=x+'px';hlb.style.top=(below?r.bottom+10:Math.max(8,r.top-46))+'px';requestAnimationFrame(()=>hlb.classList.add('on'))}
function hlHide(){hlb.classList.remove('on');hlb.hidden=true;hlSel=null}
document.addEventListener('selectionchange',()=>{clearTimeout(hlT);hlT=setTimeout(()=>{const s=getSelection(),b=dp.querySelector('.dbody');
 if(!state.det||!b||!s||s.isCollapsed||!s.rangeCount){if(hlb.dataset.k=='add')hlHide();return}
 const rg=s.getRangeAt(0);if(!b.contains(rg.commonAncestorContainer)||(rg.commonAncestorContainer.parentElement||rg.commonAncestorContainer).closest('svg,button,input,.acts'))return;
 const t=hlNorm(s.toString());if(t.length<3||t.length>320)return hlHide();hlSel=t;hlShow(rg.getBoundingClientRect(),'Highlight','add')},220)});
hlb.addEventListener('pointerdown',e=>e.preventDefault());
hlb.addEventListener('click',e=>{e.stopPropagation();const p=state.det;if(!p)return hlHide();
 if(hlb.dataset.k=='add'&&hlSel){const L=hlOf(p.id).filter(x=>x!==hlSel&&!hlSel.includes(x));L.push(hlSel);hlSave(p,L);getSelection().removeAllRanges();hlPaint();buzz(8);toast('Highlighted · find it under You')}
 else if(hlb.dataset.k=='del'&&hlb._t){const L=hlOf(p.id).filter(x=>x!==hlb._t);hlSave(p,L);hlPaint();toast('Highlight removed')}
 hlHide()});
dp.addEventListener('click',e=>{const m=e.target.closest('mark.hl');if(!m){if(hlb.dataset.k=='del')hlHide();return}
 const p=state.det,t=hlNorm(m.textContent),L=p?hlOf(p.id):[];hlb._t=L.find(x=>x.includes(t)||t.includes(x))||t;hlShow(m.getBoundingClientRect(),'Remove highlight','del')});
dp.addEventListener('scroll',()=>{if(!hlb.hidden)hlHide()},true);
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!hlb.hidden){hlHide();e.stopImmediatePropagation()}},true);
/* a post's highlights show under it in the You > Highlights list */
const hlLine=p=>{const L=hlOf(p.id);return L.length?`<p class="uhl">${L.slice(-3).map(x=>`<mark>${esc(x)}</mark>`).join('')}</p>`:''};
