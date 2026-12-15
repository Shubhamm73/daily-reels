
/* ---------- Lessons: two tabs at the top, Lessons and Shastras and Vedas, as For you and Following are on X ----------
   Tap a tab, or swipe the list sideways: the list follows the finger and the line under the tabs moves with it. */
state.lt=0;
const htabs=$('.htabs'),hln=htabs.querySelector('.hln'),ltB=[...htabs.querySelectorAll('button')];
function ltShow(){const on=state.f=='lessons';htabs.hidden=!on;hdr.classList.toggle('tabs',on);ltMark();if(on)requestAnimationFrame(()=>{ltLine(state.lt,false);lay()})}
function ltMark(){ltB.forEach((b,i)=>{b.classList.toggle('on',i==state.lt);b.setAttribute('aria-selected',i==state.lt)})}
/* f runs from 0 (Lessons) to 1 (Shastras and Vedas); in between while a finger drags */
function ltLine(f,anim){const a=ltB[0].querySelector('span'),b=ltB[1].querySelector('span');if(!a.offsetWidth)return;
 const ax=ltB[0].offsetLeft+a.offsetLeft,bx=ltB[1].offsetLeft+b.offsetLeft,x=ax+(bx-ax)*f,w=a.offsetWidth+(b.offsetWidth-a.offsetWidth)*f;
 hln.style.transition=anim?'':'none';hln.style.transform=`translateX(${x.toFixed(1)}px)`;hln.style.width=w.toFixed(1)+'px'}
let ltBusy=false;
function ltGo(n,from){if(n===state.lt||ltBusy)return;ltBusy=true;buzz(8);const dir=n>state.lt?-1:1,w=fin.offsetWidth||innerWidth,x0=from||0;
 PLACE[placeKey()]=PG.scrollTop;state.lt=n;ltMark();ltLine(n,true);
 const done=()=>{render();const y=PLACE[placeKey()];if(y)PG.scrollTop=y;
  if(RM.matches){fin.style.transform='';ltBusy=false;return}
  const a=fin.animate([{transform:`translate3d(${-dir*w*.22}px,0,0)`,opacity:.2},{transform:'none',opacity:1}],{duration:380,easing:SPRING});a.onfinish=a.oncancel=()=>{fin.style.transform='';ltBusy=false}};
 if(RM.matches){done();return}
 const a=fin.animate([{transform:`translate3d(${x0}px,0,0)`,opacity:1},{transform:`translate3d(${dir*w*.6}px,0,0)`,opacity:0}],{duration:150,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
 a.onfinish=()=>{a.cancel();fin.style.transform=`translate3d(${-dir*w*.22}px,0,0)`;done()}}
htabs.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-lt]');if(!b)return;const n=+b.dataset.lt;
 if(n===state.lt){scrollTo({top:0,behavior:beh()});return}ltGo(n)});
/* the sideways swipe */
(()=>{let s=null;const W=()=>fin.offsetWidth||innerWidth;
 const hscroll=el=>{for(let n=el;n&&n!==fin;n=n.parentElement){if(n.scrollWidth>n.clientWidth+2){const o=getComputedStyle(n).overflowX;if(o=='auto'||o=='scroll')return true}}return false};
 fin.addEventListener('touchstart',e=>{s=null;if(state.f!='lessons'||state.det||SX.open||ltBusy||e.touches.length>1)return;const t=e.touches[0];
  if(t.clientX<24||e.target.closest('input,textarea,.lbx')||hscroll(e.target))return;s={x:t.clientX,y:t.clientY,t:performance.now(),on:false,dx:0,lx:t.clientX,lt:performance.now(),v:0}},{passive:true});
 fin.addEventListener('touchmove',e=>{if(!s)return;const t=e.touches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;
  if(!s.on){if(Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)){s=null;return}if(Math.abs(dx)<12||Math.abs(dx)<Math.abs(dy)*1.3)return;s.on=true;s.x=t.clientX;fin.classList.add('ltdrag');cancelPress&&cancelPress()}
  const now=performance.now(),d0=t.clientX-s.x;s.v=(t.clientX-s.lx)/Math.max(1,now-s.lt);s.lx=t.clientX;s.lt=now;
  /* at the first or last tab the list only gives a little, like a rubber band */
  const edge=(state.lt==0&&d0>0)||(state.lt==1&&d0<0),d=edge?d0*.22:d0;s.dx=d;
  fin.style.transform=`translate3d(${d.toFixed(1)}px,0,0)`;if(!edge)ltLine(Math.max(0,Math.min(1,state.lt-d/W())),false)},{passive:true});
 const end=()=>{if(!s||!s.on){s=null;return}const d=s.dx,v=s.v,w=W();fin.classList.remove('ltdrag');const go=(d<-w*.22||(v<-.45&&d<-20))&&state.lt==0?1:(d>w*.22||(v>.45&&d>20))&&state.lt==1?0:-1;s=null;
  if(go>=0){ltGo(go,d);return}
  ltLine(state.lt,true);if(RM.matches){fin.style.transform='';return}const a=fin.animate([{transform:`translate3d(${d}px,0,0)`},{transform:'none'}],{duration:360,easing:SPRING});fin.style.transform='';a.onfinish=()=>{}};
 fin.addEventListener('touchend',end,{passive:true});fin.addEventListener('touchcancel',end,{passive:true})})();
addEventListener('resize',()=>{if(state.f=='lessons')ltLine(state.lt,false)},{passive:true});
