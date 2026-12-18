/* ---------- item 108: the back button closes what is on top first, and a text size ----------
   The ⋯ sheet and the idea peek each take a step in the browser's history, so Back (Android's back gesture, the
   browser's back) closes them before the story under them. Closed by a tap, their step is taken back at once (or,
   when a story opened over it in the same moment, skipped the next time Back lands on it), as is a story's step
   once the story is already closed. */
let ovOn=null;
function ovPush(k){if(ovOn)return;try{history.pushState({dr:1,ov:k,srch:SX.open?1:undefined},'',location.href);ovOn=k}catch(e){ovOn=null}}
/* other layers register here: {k, on: is it showing, close} (the commute sheet and the briefing player, 24yd) */
const OVX=[];
const ovOpen=()=>msh.classList.contains('on')||ipk.classList.contains('on')||OVX.some(o=>o.on());
let ovSkip=false;
/* a story opened from search keeps search under it when Back skips a step */
{const _o=open;open=function(p,how){_o(p,how);if(SX.open&&state.det)try{const h=history.state;if(h&&h.dr&&!h.srch)history.replaceState({...h,srch:1},'',location.href)}catch(e){}}}
{const _o=mshOpen;mshOpen=function(p,from){_o(p,from);if(!msh.hidden)ovPush('msh')}}
{const _s=ipkShow;ipkShow=function(s){_s(s);if(!ipk.hidden)ovPush('ipk')}}
function ovDead(){const h=history.state;if(!h||!h.dr||h.lb)return false;if(h.ov)return !ovOpen();return !state.det&&!lbOpen()}
const ovNext=()=>setTimeout(()=>{if(ovDead()){ovSkip=true;try{history.back()}catch(e){ovSkip=false}}},0);
/* closed by a tap, the overlay's step is taken back at once, so the next Back does what it shows */
{const _c=mshClose;mshClose=function(){_c();if(ovOn=='msh'){ovOn=null;ovNext()}}}
{const _h=ipkHide;ipkHide=function(){_h();if(ovOn=='ipk'){ovOn=null;ovNext()}}}
{const _l=lbPop;lbPop=function(){if(ovSkip){ovSkip=false;return true}
 if(ovOn&&ovOpen()){const k=ovOn;ovOn=null;if(k=='msh')mshClose();else if(k=='ipk')ipkHide();else{const o=OVX.find(o=>o.k==k);o&&o.close()}ovNext();return true}
 const r=_l();ovNext();return r}}

/* text size: Standard, Larger, Largest for the posts and the story page; kept on the device (dr_tsz) */
const TSZ={m:'Standard',l:'Larger',x:'Largest'};
const tszOf=()=>{const v=ls.get('dr_tsz','m');return TSZ[v]?v:'m'};
function tszApply(){const v=tszOf();document.documentElement.classList.toggle('tsl',v=='l');document.documentElement.classList.toggle('tsx',v=='x')}
tszApply();
{const _s=setRows;setRows=function(){const v=tszOf();
 return `<div class="sets lvset"><div class="setr lvrow"><span><b>Text size</b><small>For posts and stories. Pictures grow with the text.</small></span></div><div class="lvb lvdef" role="radiogroup" aria-label="Text size">${Object.keys(TSZ).map(k=>`<button type="button" role="radio" data-tsz="${k}" aria-checked="${v==k}" class="${v==k?'on':''}">${TSZ[k]}</button>`).join('')}</div></div>`+_s()}}
dev.addEventListener('click',e=>{const b=e.target.closest('[data-tsz]');if(!b)return;e.stopPropagation();const v=b.dataset.tsz,was=tszOf();if(v==was)return;ls.set('dr_tsz',v);buzz(6);tszApply();
 b.parentNode.querySelectorAll('button').forEach(x=>{const on=x.dataset.tsz==v;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});
 toast(`Text size: ${TSZ[v].toLowerCase()}`,()=>{ls.set('dr_tsz',was);tszApply();render(true)})},true);
