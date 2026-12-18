/* ---------- item 107: commute mode, "Play my feed" ----------
   Reads the unread posts of For you aloud in English, one after another, hands-free: news, markets, world and
   lessons (poems and Shastras stay on the page). Each card's voice is an MP3 made on GitHub by Chatterbox Turbo
   (.github/workflows/commute.yml); data/audio/commute-DATE.json says which cards have one and where it is (DATA-SPEC
   3.7). A card with no file, or a file that won't load, is read by the phone's own voice. Stops at the chosen time
   (2, 10, 20 minutes or no limit, dr_cmt), finishing the card it is on. A card heard to its end counts as read.
   Opened from Listen (when there is no briefing), from the briefing player, or by itself after the briefing ends
   (dr_cmaft). */
const CMT=[[2,'2 min'],[10,'10 min'],[20,'20 min'],[0,'No limit']];
const CM={a:null,q:[],i:-1,on:false,spent:0,lim:0,man:{},utt:null,tts:false,t0:0,last:0,tick:0};
const cmLim=()=>{const v=+ls.get('dr_cmt',10);return CMT.some(x=>x[0]===v)?v:10};
const cmAft=()=>ls.get('dr_cmaft',true)!==false;
const cmClean=s=>String(s||'').replace(/\*([^*]+)\*/g,'$1').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/https?:\/\/\S+/g,'').replace(/[\u0900-\u097F]+/g,'').replace(/\s+/g,' ').trim();
const cmEnd=s=>s&&!/[.!?]$/.test(s)?s+'.':s;
/* the same words the GitHub voice reads (scripts/make_commute.py words_of) */
function cmWords(p){const x=cmClean(p.why||p.take);let t=[cmEnd(cmClean(p.t)),cmClean(p.b),x?(p.why?'Why it matters: ':'')+cmEnd(x):''].filter(Boolean).join(' ');
 if(t.length>900){const c=t.slice(0,900),i=Math.max(c.lastIndexOf('. '),c.lastIndexOf('? '),c.lastIndexOf('! '));t=i>200?c.slice(0,i+1):c.replace(/\s+\S*$/,'')+'.'}return t}
const cmFits=p=>p&&p.id&&!rd[p.id]&&!(typeof hid!='undefined'&&hid[p.id])&&p._k!='poems'&&p.tp!='poem'&&p.tp!='veda'&&cmWords(p).length>=40;
function cmQueue(){const sf=state.f;let L=[];try{state.f='all';L=compose().list||[]}catch(e){L=[]}finally{state.f=sf}return L.filter(cmFits)}
const cmSecs=p=>{const m=CM.man[p.d],c=m&&m!=='none'&&m.cards&&m.cards[p.key];return c?c.dur:cmWords(p).length/14};
function cmMan(d){if(!d)return Promise.resolve(null);const m=CM.man[d];if(m)return Promise.resolve(m==='none'?null:m);
 return fetch(`data/audio/commute-${d}.json`).then(r=>r.ok?r.json():null).catch(()=>null).then(j=>{
  const keep=j&&j.keep_days||14,old=Date.parse(today()+'T12:00:00')-Date.parse(d+'T12:00:00')>keep*864e5;
  CM.man[d]=j&&j.base&&j.cards&&!old?j:'none';return CM.man[d]==='none'?null:CM.man[d]})}
function cmAudio(){if(CM.a)return CM.a;const a=new Audio();a.preload='auto';CM.a=a;
 a.addEventListener('timeupdate',()=>{const t=a.currentTime;if(t>CM.last)CM.spent+=Math.min(t-CM.last,1.5);CM.last=t;cmBar(a.duration?t/a.duration:0)});
 a.addEventListener('ended',()=>cmDone());a.addEventListener('play',cmState);a.addEventListener('pause',cmState);
 a.addEventListener('error',()=>{if(CM.on&&!CM.tts&&a.getAttribute('src')){a.removeAttribute('src');cmSpeak(CM.q[CM.i])}});
 return a}
function cmMS(){if(!('mediaSession' in navigator))return;const ms=navigator.mediaSession,h=(k,f)=>{try{ms.setActionHandler(k,f)}catch(e){}},p=CM.q[CM.i];
 try{if(p&&window.MediaMetadata)ms.metadata=new MediaMetadata({title:cmClean(p.t),artist:'Sutras · Play my feed',album:(TOP[p._k]||TOP.news).n||''})}catch(e){}
 h('play',()=>cmResume());h('pause',()=>cmPause());h('nexttrack',()=>cmSkip(1));h('previoustrack',()=>cmSkip(-1));h('stop',()=>cmStop());
 ['seekbackward','seekforward','seekto'].forEach(k=>h(k,null))}
/* the briefing gets its own lock-screen buttons back once it plays again */
function cmBriefMS(){if(LX.a){const a=LX.a;LX.a=null;try{const ms=navigator.mediaSession,h=(k,f)=>{try{ms.setActionHandler(k,f)}catch(e){}};
 h('play',()=>playListen());h('pause',()=>a.pause());h('previoustrack',()=>jumpCh(-1));h('nexttrack',()=>jumpCh(1));h('stop',null);
 h('seekbackward',d=>seekBy(-(d&&d.seekOffset||15)));h('seekforward',d=>seekBy(d&&d.seekOffset||15));h('seekto',d=>{if(d&&isFinite(d.seekTime))a.currentTime=d.seekTime;onTime()})}catch(e){}LX.a=a}}
function cmStart(auto){const q=cmQueue();if(!q.length){if(!auto)toast('Nothing unread to play right now');return}
 if(LX.a&&!LX.a.paused)LX.a.pause();CM.q=q;CM.i=-1;CM.on=true;CM.spent=0;CM.lim=cmLim();
 [...new Set(q.slice(0,40).map(p=>p.d))].forEach(cmMan);cmPlay(0);if(auto)toast('Now playing your feed')}
async function cmPlay(i){if(!CM.on)return;if(i>=CM.q.length){cmStop('That’s everything unread. Well done.');return}
 if(i>CM.i&&CM.lim&&CM.spent>=CM.lim*60){cmStop(`That’s your ${CM.lim} minutes`);return}
 CM.i=Math.max(0,i);const p=CM.q[CM.i],n=++CM.tick;cmHalt();CM.last=0;cmBar(0);cmUI();cmMS();cmMark(p);
 const m=await cmMan(p.d);if(n!==CM.tick||!CM.on)return;const c=m&&m.cards&&m.cards[p.key];
 if(c){const a=cmAudio();CM.tts=false;a.src=m.base+c.f;a.playbackRate=LX.sp||1;try{await a.play();return}catch(e){if(n!==CM.tick)return;if(e&&e.name==='NotAllowedError'){CM.on=false;cmState();return}}}
 cmSpeak(p)}
function cmSpeak(p){if(!p)return;const S=window.speechSynthesis;if(!S||!window.SpeechSynthesisUtterance){cmDone();return}CM.tts=true;
 const u=new SpeechSynthesisUtterance(cmWords(p)),V=S.getVoices(),v=V.find(v=>/^en-IN/i.test(v.lang))||V.find(v=>/^en-GB/i.test(v.lang))||V.find(v=>/^en/i.test(v.lang));
 if(v)u.voice=v;u.lang=v?v.lang:'en-IN';u.rate=Math.min(1.4,LX.sp||1);const n=CM.tick,t0=Date.now(),len=u.text.length;
 u.onboundary=e=>{if(n===CM.tick)cmBar(e.charIndex/len)};u.onend=()=>{if(n!==CM.tick)return;CM.spent+=(Date.now()-t0)/1000;cmDone()};u.onerror=()=>{if(n===CM.tick&&CM.on)setTimeout(()=>{if(n===CM.tick)cmDone()},300)};
 CM.utt=u;S.cancel();S.speak(u);cmState()}
function cmHalt(){if(CM.a){CM.a.pause()}if(CM.utt){CM.utt=null;try{speechSynthesis.cancel()}catch(e){}}}
function cmDone(){const p=CM.q[CM.i];if(p)markRead(p);cmPlay(CM.i+1)}
function cmPause(){if(!CM.on)return;if(CM.tts){CM.paused=true;cmHalt();cmState()}else if(CM.a)CM.a.pause()}
function cmResume(){if(!CM.q.length)return;if(LX.a&&!LX.a.paused)LX.a.pause();CM.on=true;if(CM.tts||CM.paused||!CM.a||!CM.a.src){CM.paused=false;cmPlay(CM.i)}else CM.a.play().catch(()=>{})}
const cmPlaying=()=>CM.on&&(CM.tts?!CM.paused&&!!CM.utt:!!(CM.a&&!CM.a.paused));
function cmToggle(){if(cmPlaying())cmPause();else if(CM.on||CM.q.length)cmResume();else cmStart()}
function cmSkip(d){if(!CM.q.length)return;CM.on=true;CM.paused=false;cmPlay(Math.min(CM.q.length,Math.max(0,CM.i+d)))}
function cmStop(msg){CM.on=false;CM.tick++;cmHalt();CM.q=[];CM.i=-1;cmMark(null);cmUI();cmBriefMS();if(msg)toast(msg)}
/* the card being read is marked in the feed */
function cmMark(p){fin.querySelectorAll('.post.cmon').forEach(e=>e.classList.remove('cmon'));if(p){const el=cardEl(p);el&&el.classList.add('cmon')}}

/* the sheet and the small player */
const cms=document.createElement('div');cms.className='msh cms';cms.hidden=true;cms.setAttribute('role','dialog');cms.setAttribute('aria-modal','true');cms.setAttribute('aria-label','Play my feed');document.body.appendChild(cms);
const cmm=document.createElement('div');cmm.className='lmini cmm';cmm.hidden=true;cmm.innerHTML=`<i class="cmb2"></i><button class="cmpb" aria-label="Pause">${aic('pause')}</button><div class="cmt"></div><button class="cmxb" aria-label="Stop playing my feed">${aic('x')}</button>`;
colEl.appendChild(cmm);
function cmNowHTML(){const p=CM.q[CM.i];if(!p)return '';const t=TOP[p._k]||TOP.news;return `<small style="color:${t.ac}">${esc(t.n||'')}<i>${CM.i+1} of ${CM.q.length}</i></small><b>${esc(cmClean(p.t))}</b>`}
function cmSheet(){const lim=cmLim(),q=CM.on?CM.q:cmQueue(),mins=Math.round(q.slice(CM.on?CM.i:0).reduce((s,p)=>s+cmSecs(p),0)/60),on=cmPlaying();
 return `<div class="msc"><i class="mgr" aria-hidden="true"></i><div class="mhd"><span class="av">${ic('headph')}</span><b>Play my feed</b></div>
 <p class="cmi">${q.length?`${q.length} unread ${q.length==1?'post':'posts'} from For you, about ${Math.max(1,mins)} min, read aloud in English one after another. Poems and verses stay on the page. A post you hear to the end counts as read.`:'Nothing unread in For you right now. New posts arrive each morning.'}</p>
 ${CM.on?`<div class="cmnow">${cmNowHTML()}<span class="cmpg"><i class="cmb2"></i></span></div>
 <div class="cmctl"><button class="cmprv" aria-label="Previous post">${aic('prev')}</button><button class="cmbig" aria-label="${on?'Pause':'Play'}">${aic(on?'pause':'play')}</button><button class="cmnx" aria-label="Next post">${aic('next')}</button></div>
 <button class="mrow cmop">${ic('book')}<span><b>Open this story</b></span></button>`
 :q.length?`<button class="cmgo">${aic('play')}<span>Play</span></button>`:''}
 <div class="mlv"><small>Play for</small><div class="lvb" role="radiogroup" aria-label="Play for">${CMT.map(([v,l])=>`<button type="button" role="radio" data-cmt="${v}" aria-checked="${lim==v}" class="${lim==v?'on':''}">${l}</button>`).join('')}</div></div>
 <button class="setr cmaf" role="switch" aria-checked="${cmAft()}"><span><b>Start after the briefing</b><small>When today’s briefing ends, your feed plays on by itself.</small></span><i class="tg2${cmAft()?' on':''}"><i></i></i></button>
 <button class="mcl" data-cmc="1">${CM.on?'Close':'Cancel'}</button></div>`}
function cmOpen(){cms.innerHTML=cmSheet();cms.hidden=false;document.documentElement.classList.add('lock');buzz(8);cmUI();ovPush('cm');
 requestAnimationFrame(()=>{cms.classList.add('on');const f=cms.querySelector('.cmgo,.cmbig,.mcl');f&&f.focus({preventScroll:true})})}
function cmClose(){if(cms.hidden||!cms.classList.contains('on'))return;cms.classList.remove('on');if(!state.det)document.documentElement.classList.remove('lock');
 setTimeout(()=>{if(!cms.classList.contains('on')){cms.hidden=true;cms.innerHTML=''}},RM.matches?0:260);if(ovOn=='cm'){ovOn=null;ovNext()}cmUI()}
OVX.push({k:'cm',on:()=>cms.classList.contains('on'),close:cmClose});
function cmBar(f){const s=`scaleX(${Math.max(0,Math.min(1,f)).toFixed(4)})`;cmm.querySelector('.cmb2').style.transform=s;const b=cms.querySelector('.cmpg .cmb2');if(b)b.style.transform=s}
function cmState(){const on=cmPlaying();cmm.querySelector('.cmpb').innerHTML=aic(on?'pause':'play');cmm.querySelector('.cmpb').setAttribute('aria-label',on?'Pause':'Play');
 const b=cms.querySelector('.cmbig');if(b){b.innerHTML=aic(on?'pause':'play');b.setAttribute('aria-label',on?'Pause':'Play')}
 if('mediaSession' in navigator&&CM.q.length)try{navigator.mediaSession.playbackState=on?'playing':'paused'}catch(e){}}
function cmUI(){const open=cms.classList.contains('on');cmm.hidden=!(CM.q.length&&CM.i>=0)||open;cmm.querySelector('.cmt').innerHTML=cmNowHTML();
 if(open){const n=cms.querySelector('.cmnow');
  if(CM.on&&n){const pg=n.querySelector('.cmpg');n.innerHTML=cmNowHTML();if(pg)n.appendChild(pg)}
  else if(CM.on!==!!n){const sc=cms.querySelector('.msc'),y=sc?sc.scrollTop:0;cms.innerHTML=cmSheet();const c=cms.querySelector('.msc');c.style.transition='none';c.scrollTop=y}}
 const lm=$('.lmini:not(.cmm)');if(lm&&CM.q.length&&!(LX.a&&!LX.a.paused))lm.hidden=true;cmState()}
cms.addEventListener('click',e=>{const T=e.target;if(T===cms){cmClose();return}e.stopPropagation();
 if(T.closest('[data-cmc]')){cmClose();return}
 if(T.closest('.cmgo')){buzz(8);cmStart();cmUI();return}
 if(T.closest('.cmbig')){cmToggle();return}if(T.closest('.cmprv')){cmSkip(-1);return}if(T.closest('.cmnx')){cmSkip(1);return}
 if(T.closest('.cmop')){const p=CM.q[CM.i];cmClose();if(p)setTimeout(()=>open(p),RM.matches?0:200);return}
 const t=T.closest('[data-cmt]');if(t){ls.set('dr_cmt',+t.dataset.cmt);CM.lim=cmLim();t.parentNode.querySelectorAll('button').forEach(x=>{const on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});buzz(6);return}
 const af=T.closest('.cmaf');if(af){const v=!cmAft();ls.set('dr_cmaft',v);af.setAttribute('aria-checked',v);af.querySelector('.tg2').classList.toggle('on',v);buzz(6)}});
cmm.addEventListener('click',e=>{e.stopPropagation();const T=e.target;if(T.closest('.cmpb')){cmToggle();return}if(T.closest('.cmxb')){cmStop();return}cmOpen()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&cms.classList.contains('on')){e.stopImmediatePropagation();cmClose()}},true);
/* Listen: the briefing when there is one, else Play my feed; the briefing player offers it too */
{const _w=wTap;wTap=function(T){if(T.closest('[data-f="listen"]')&&!(LX&&LX.j)){cmOpen();return true}return _w(T)}}
{const _s=sheetHTML;sheetHTML=function(){return _s().replace(/<\/div><\/div>$/,`<button class="mrow lcm">${ic('headph')}<span><b>Play my feed</b><small>Your unread posts, read aloud in English</small></span></button></div></div>`)}}
dev.addEventListener('click',e=>{if(!e.target.closest('.lsh .lcm'))return;e.stopPropagation();closeListen();setTimeout(cmOpen,RM.matches?0:240)},true);
/* the briefing and the feed never talk over each other; the feed can follow the briefing */
{const _p=playListen;playListen=function(){if(CM.on)cmPause();return _p()}}
{const _e=ensureAudio;ensureAudio=function(){const a=_e();if(!a._cm){a._cm=1;a.addEventListener('ended',()=>{if(cmAft()&&!CM.on)setTimeout(()=>{if(!(LX.a&&!LX.a.paused))cmStart(true)},1200)})}return a}}
/* Back closes the briefing player like any other layer */
OVX.push({k:'lsh',on:()=>{const s=$('.lsh');return !!s&&!s.hidden&&s.classList.contains('open')},close:()=>closeListen()});
{const _o=openListen;openListen=function(play){_o(play);if(LX.j)ovPush('lsh')}}
{const _c=closeListen;closeListen=function(){_c();if(ovOn=='lsh'){ovOn=null;ovNext()}}}
/* keep the marked card after the feed redraws */
{const _r=render;render=function(k){const r=_r(k);if(CM.on)cmMark(CM.q[CM.i]);return r}}
