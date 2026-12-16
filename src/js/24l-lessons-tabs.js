
/* ---------- Lessons: tabs at the top, as For you and Following are on X: Lessons, Economics, Finance, Wisdom,
   and Shastras and Vedas (LTABS in 14). Tap a tab, or swipe the list sideways to the next one: the list follows the
   finger and the line under the tabs moves with it. On a phone the row of tabs scrolls sideways, as X's does. */
state.lt=0;
const htabs=$('.htabs'),hln=htabs.querySelector('.hln'),ltB=[...htabs.querySelectorAll('button')],LTN=ltB.length;
function ltShow(){const on=state.f=='lessons';htabs.hidden=!on;hdr.classList.toggle('tabs',on);ltMark();if(on){requestAnimationFrame(()=>{ltLine(state.lt,false);lay()});setTimeout(()=>idle(ltPrep),900)}else ltUnstage()}
/* the chosen tab is kept in view when the row is wider than the screen */
function ltMark(n=state.lt,smooth){ltB.forEach((b,i)=>{b.classList.toggle('on',i==n);b.setAttribute('aria-selected',i==n)});
 const b=ltB[n];if(b&&htabs.scrollWidth>htabs.clientWidth+2){const x=Math.max(0,b.offsetLeft-(htabs.clientWidth-b.offsetWidth)/2);if(Math.abs(htabs.scrollLeft-x)>2)htabs.scrollTo({left:x,behavior:smooth&&!RM.matches?'smooth':'auto'})}}
/* f runs from 0 (the first tab) to the last; in between while a finger drags */
function ltLine(f,anim){const i=Math.max(0,Math.min(LTN-1,Math.floor(f))),j=Math.min(LTN-1,i+1),k=f-i;
 const a=ltB[i].querySelector('span'),b=ltB[j].querySelector('span');if(!a.offsetWidth)return;f=k;
 const ax=ltB[i].offsetLeft+a.offsetLeft,bx=ltB[j].offsetLeft+b.offsetLeft,x=ax+(bx-ax)*f,w=a.offsetWidth+(b.offsetWidth-a.offsetWidth)*f;
 hln.style.transition=anim?'':'none';hln.style.transform=`translateX(${x.toFixed(1)}px)`;hln.style.width=w.toFixed(1)+'px'}
/* Both lists are built once and kept: switching slides the other list in beside this one, as X does,
   with no rebuild, no fade and no reload. The list you leave is kept whole, with its place, for when you come back. */
let ltBusy=false,ltOwn=false;const LTC=Array(LTN).fill(null);
{const _r=render;render=function(k){if(!ltOwn)LTC.fill(null);_r(k)}}
const feedEl=fin.parentNode,ltp=document.createElement('div');ltp.className='feedin ltpane';ltp.hidden=true;ltp.setAttribute('aria-hidden','true');feedEl.appendChild(ltp);
/* the other tab's list, from what was kept, or built now */
function ltGet(n){if(LTC[n])return LTC[n];const o=state.lt;state.lt=n;let c;try{c=compose()}finally{state.lt=o}
 let h=c.head+c.list.map(post).join('');if(!c.list.length)h+=empty(...LTEMPTY(n));
 const t=document.createElement('template');t.innerHTML=h;t.content.querySelectorAll('.post').forEach(el=>el.classList.add('in','kq'));
 return LTC[n]={frag:t.content,list:c.list,posts:[...c.list,...c.seenL],y:null}}
/* keep the other tab ready while the phone is idle, so the first switch is as quick as the rest */
function ltPrep(){if(state.f!='lessons')return;const at=state.lt,nb=[at+1,at-1].filter(n=>n>=0&&n<LTN);
 const one=()=>{const n=nb.shift();if(n==null||state.f!='lessons'||state.lt!==at)return;try{const c=ltGet(n);if(c.frag&&!PLACE[state.f+'|lt'+n])[...c.frag.querySelectorAll('.post')].slice(0,5).forEach(fillArt)}catch(e){}if(nb.length)idle(one)};one()}
/* put the other list beside this one, lined up so it shows from its own remembered place */
let ltTo=-1,ltY=0;
function ltStage(n){if(ltTo===n&&!ltp.hidden)return;ltUnstage();const c=ltGet(n);ltTo=n;
 ltp.appendChild(c.frag);c.frag=null;smil(ltp,0);ltp.hidden=false;feedEl.classList.add('ltsl');
 const cur=PG.scrollTop,below=Math.max(0,PG.scrollHeight-(fin.offsetTop+fin.offsetHeight));
 const want=PLACE[state.f+'|lt'+n]||0,max=Math.max(0,fin.offsetTop+ltp.offsetHeight+below-innerHeight);ltY=Math.min(want,max);
 ltp.style.cssText=`top:${(fin.offsetTop+cur-ltY).toFixed(0)}px;left:${fin.offsetLeft}px;width:${fin.offsetWidth}px`
 ltp.querySelectorAll('.post').forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>-100&&r.top<innerHeight+100)fillArt(el)})}
function ltUnstage(){if(ltTo<0)return;const n=ltTo;ltTo=-1;const f=document.createDocumentFragment();while(ltp.firstChild)f.appendChild(ltp.firstChild);if(LTC[n])LTC[n].frag=f;ltp.hidden=true;feedEl.classList.remove('ltsl');ltp.style.transform=''}
/* the slide is done: the other list becomes the list, in place, without moving on screen */
function ltSwap(n){const old=state.lt,keep=document.createDocumentFragment();PLACE[state.f+'|lt'+old]=PG.scrollTop;
 visIO.disconnect();nearIO.disconnect();farIO.disconnect();vis.clear();smil(fin,0);
 while(fin.firstChild)keep.appendChild(fin.firstChild);LTC[old]={frag:keep,list:LIST,posts:state.posts,y:null};
 const c=LTC[n];while(ltp.firstChild)fin.appendChild(ltp.firstChild);c.frag=null;ltTo=-1;ltp.hidden=true;ltp.style.transform='';
 state.lt=n;LIST=c.list;state.posts=c.posts;fin.style.transform='';PG.scrollTop=ltY;feedEl.classList.remove('ltsl');
 fin.querySelectorAll('.post,.brief').forEach(el=>{visIO.observe(el);if(el.classList.contains('post')){nearIO.observe(el);farIO.observe(el)}});
 curEl=null;curP=null;hdrStats();try{r6after()}catch(e){}idle(()=>{try{freshMarks()}catch(e){}ltPrep()})}
const LTE='cubic-bezier(.25,.8,.25,1)';
function ltGo(n,from){if(n===state.lt||ltBusy||n<0||n>=LTN)return;ltBusy=true;buzz(8);ltMark(n,true);ltLine(n,true);
 const w=fin.offsetWidth||innerWidth,dir=n>state.lt?-1:1,x0=from||0;ltOwn=true;
 try{ltStage(n)}catch(e){ltOwn=false;ltBusy=false;state.lt=n;ltMark();render();return}
 const fin1=()=>{ltSwap(n);ltOwn=false;ltBusy=false};
 if(RM.matches){fin1();return}
 const d=Math.round(Math.min(300,180+Math.abs(dir*w-x0)/w*140));
 fin.style.willChange=ltp.style.willChange='transform';
 const a=fin.animate([{transform:`translate3d(${x0}px,0,0)`},{transform:`translate3d(${dir*w}px,0,0)`}],{duration:d,easing:LTE,fill:'forwards'});
 const b=ltp.animate([{transform:`translate3d(${x0-dir*w}px,0,0)`},{transform:'translate3d(0,0,0)'}],{duration:d,easing:LTE,fill:'forwards'});
 let k=0;const both=()=>{if(++k!==2)return;a.onfinish=a.oncancel=b.onfinish=b.oncancel=null;fin1();a.cancel();b.cancel();fin.style.willChange=ltp.style.willChange=''};a.onfinish=a.oncancel=both;b.onfinish=b.oncancel=both}
htabs.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-lt]');if(!b)return;const n=+b.dataset.lt;
 if(n===state.lt){scrollTo({top:0,behavior:beh()});return}ltGo(n)});
/* the sideways swipe */
(()=>{let s=null;const W=()=>fin.offsetWidth||innerWidth;
 const hscroll=el=>{for(let n=el;n&&n!==fin;n=n.parentElement){if(n.scrollWidth>n.clientWidth+2){const o=getComputedStyle(n).overflowX;if(o=='auto'||o=='scroll')return true}}return false};
 fin.addEventListener('touchstart',e=>{s=null;if(state.f!='lessons'||state.det||SX.open||ltBusy||e.touches.length>1)return;const t=e.touches[0];
  if(t.clientX<24||e.target.closest('input,textarea,.lbx')||hscroll(e.target))return;s={x:t.clientX,y:t.clientY,t:performance.now(),on:false,dx:0,lx:t.clientX,lt:performance.now(),v:0,tg:-1}},{passive:true});
 fin.addEventListener('touchmove',e=>{if(!s)return;const t=e.touches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;
  if(!s.on){if(Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)){s=null;return}if(Math.abs(dx)<12||Math.abs(dx)<Math.abs(dy)*1.3)return;s.on=true;s.x=t.clientX;fin.classList.add('ltdrag');cancelPress&&cancelPress();ltp.style.willChange='transform'}
  const now=performance.now(),d0=t.clientX-s.x;s.v=(t.clientX-s.lx)/Math.max(1,now-s.lt);s.lx=t.clientX;s.lt=now;
  /* dragging left brings the next tab in, dragging right the one before; past the first or last tab the list
     only gives a little, like a rubber band */
  const tg=d0<0?state.lt+1:state.lt-1,edge=tg<0||tg>=LTN,d=edge?d0*.22:d0;s.dx=d;s.tg=edge?-1:tg;
  if(!edge&&ltTo!==tg){try{ltStage(tg)}catch(e){}}
  fin.style.transform=`translate3d(${d.toFixed(1)}px,0,0)`;if(ltTo>=0)ltp.style.transform=`translate3d(${(d+(ltTo>state.lt?1:-1)*W()).toFixed(1)}px,0,0)`;if(!edge)ltLine(Math.max(0,Math.min(LTN-1,state.lt-d/W())),false)},{passive:true});
 const end=()=>{if(!s||!s.on){s=null;return}const d=s.dx,v=s.v,w=W(),tg=s.tg;fin.classList.remove('ltdrag');
  const go=tg>state.lt&&(d<-w*.22||(v<-.45&&d<-20))?tg:tg>=0&&tg<state.lt&&(d>w*.22||(v>.45&&d>20))?tg:-1;s=null;
  if(go>=0){ltGo(go,d);return}
  ltLine(state.lt,true);const side=(ltTo>state.lt?1:-1)*w;if(RM.matches||ltTo<0){fin.style.transform='';ltUnstage();return}
  const a=fin.animate([{transform:`translate3d(${d}px,0,0)`},{transform:'none'}],{duration:320,easing:SPRING});fin.style.transform='';
  const b=ltp.animate([{transform:`translate3d(${d+side}px,0,0)`},{transform:`translate3d(${side}px,0,0)`}],{duration:320,easing:SPRING});ltp.style.transform=`translate3d(${side}px,0,0)`;
  b.onfinish=b.oncancel=()=>{if(!ltBusy&&!fin.classList.contains('ltdrag')){ltp.style.willChange='';ltUnstage()}}};
 fin.addEventListener('touchend',end,{passive:true});fin.addEventListener('touchcancel',end,{passive:true})})();
addEventListener('resize',()=>{if(state.f=='lessons')ltLine(state.lt,false)},{passive:true});
