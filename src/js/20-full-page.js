
/* ---------- full page ---------- */
let pushed=false,secIO=null;
function open(p,how){if(!p)return;prep(p);const was=state.det;if(!was||how!='wander'&&how!='trail')WT=[];state.det=p;if(!state.posts.includes(p))state.posts.push(p);
 lay();dp.style.cssText=vars(TOP[p._k]||TOP.news)+';'+fontVars(p);dp.dataset.id=p.id;dp.innerHTML=page(p);MUP.p=false;dp.classList.add('open');dp.querySelectorAll('.dsec').forEach(x=>smil(x,0));
 /* the feed behind is told it is covered two frames later, once the page is already moving, so the tap's frame only draws the page */
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(state.det!==p)return;setCur(null);colEl.classList.add('dim');document.body.classList.add('pg')}));/* the page behind is held still by the story itself (it contains its own scrolling); only the laptop, with a mouse wheel over the side columns, also locks the page, since switching the page's overflow re-lays out the whole feed */if(dev.dataset.v=='lp')document.documentElement.classList.add('lock');mood(p);
 if(!was){try{history.pushState({dr:1},'', '#p='+encodeURIComponent(p.id));pushed=true}catch(e){pushed=false}}else{try{history.replaceState({dr:1},'','#p='+encodeURIComponent(p.id))}catch(e){}}
 /* the bookkeeping waits until the page has started to move, so the tap is answered first */
 setTimeout(()=>{tstat(p.tp).dp++;prof.deep[p.id]=brief(p);markSeen(p);persist()},60);
 const body=dp.querySelector('.dbody'),chips=[...dp.querySelectorAll('.prog button')];secIO&&secIO.disconnect();
 secIO=new IntersectionObserver(es=>{for(const e of es){const s=e.target;if(e.isIntersecting&&(s.classList.contains('st')||dscr&&MUP.p))still(s);else if(e.isIntersecting&&dscr)s.classList.add('kz');s.classList.toggle('on',e.isIntersecting);if(e.isIntersecting&&!dscr)markPl(s,'on');smil(s,e.isIntersecting);if(e.isIntersecting){s.classList.add('in');if(!s.dataset.cd){s.dataset.cd=1;count(s,s.classList.contains('st'))}const i=+s.dataset.s;chips.forEach((c,k)=>c.classList.toggle('on',k==i));const c=chips[i];if(c){const n=c.parentNode;n.scrollTo({left:c.offsetLeft-40,behavior:beh()})}}}},{root:body,threshold:.25});
 dp.querySelectorAll('.dsec').forEach(s=>secIO.observe(s));
 if(how=='quiz')setTimeout(()=>jumpTo(dp.querySelector('#qz')),380);if(how=='num')setTimeout(()=>{const n=[...dp.querySelectorAll('.dsec')].find(s=>/numbers|example|picture|words/i.test(s.querySelector('h4').textContent));jumpTo(n)},380)}
function jumpTo(el){if(!el)return;const b=dp.querySelector('.dbody'),pr=dp.querySelector('.prog'),at=()=>el.getBoundingClientRect().top-b.getBoundingClientRect().top+b.scrollTop-(pr&&!pr.classList.contains('tall')?pr.offsetHeight:0)-8;b.scrollTo({top:at(),behavior:beh()});
 /* parts further down are laid out only as they come near, so their true place is known once the scroll arrives: settle there */
 clearTimeout(jumpTo.t);jumpTo.t=setTimeout(()=>{if(!el.isConnected)return;const y=at();if(Math.abs(y-b.scrollTop)>6)b.scrollTo({top:y,behavior:beh()})},beh()=='smooth'?520:60)}
function closeP(silent){if(!state.det)return;dp.classList.remove('open');colEl.classList.remove('dim');document.body.classList.remove('pg');document.documentElement.classList.remove('lock');state.det=null;secIO&&secIO.disconnect();
 const wn=WT.length;WT=[];if(pushed&&!silent){pushed=false;try{wn?history.go(-(wn+1)):history.back()}catch(e){}}else if(pushed){pushed=false;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
 /* the feed picks its current post once the page has started to slide away, so the tap is answered first */
 curP=null;setTimeout(()=>{if(state.det)return;const el=[...vis.keys()][0];setCur(null);if(el)focusOn(el)},80);setTimeout(()=>{if(!state.det)dp.innerHTML=''},450)}
addEventListener('popstate',()=>{if(lbPop())return;if(wBack())return;if(state.det){pushed=false;closeP(true)}});
function count(el,now){el.querySelectorAll('[data-c]').forEach(t=>{const v=+t.dataset.c,dec=+t.dataset.dec||0,pre=t.dataset.pre||'',suf=t.dataset.suf||'';if(!isFinite(v)||!v)return;const s0=performance.now()+120;if(RM.matches||now){t.textContent=pre+(v<0?'−':'')+num(Math.abs(v),dec)+suf;return}
 const step=n=>{const k=Math.max(0,Math.min(1,(n-s0)/1300)),e=1-(1-k)**4;t.textContent=pre+(v<0?'−':'')+num(Math.abs(v)*e,dec)+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}

/* while a full story scrolls, sections that slide in arrive finished and looping motion holds its pose; when the story stops, the sections in view draw themselves in */
let dscr=false,dscT=0;
dp.addEventListener('scroll',e=>{const b=e.target;if(!b.classList||!b.classList.contains('dbody'))return;{const y=b.scrollTop,d=y-(b._ly||0);b._ly=y;if(d)MUP.p=d<0}if(!dscr){dscr=true;dp.classList.add('scr');dp.querySelectorAll('.dsec.on').forEach(x=>x.classList.add('scp'))}clearTimeout(dscT);dscT=setTimeout(()=>{dscr=false;dp.classList.remove('scr');dp.querySelectorAll('.dsec.scp').forEach(x=>x.classList.remove('scp'));dp.querySelectorAll('.dsec.on.kz').forEach(replay)},140)},{capture:true,passive:true});
