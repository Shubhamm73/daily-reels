
/* ---------- save, share, quiz ---------- */
function toggleSave(p,b){let add=false;if(saved[p.id])delete saved[p.id];else{const {_rev,_k,_id,_tn,...keep}=p;saved[p.id]={...keep,_sv:Date.now()};add=true}
 /* the heart changes first; saving to the phone waits until after the screen has updated */
 setTimeout(()=>{if(add){tstat(p.tp).s++;persist()}ls.set('dr_saved',saved)},0);
 dev.querySelectorAll('.act.sv').forEach(x=>{const host=x.closest('[data-id]');if(host&&host.dataset.id===p.id||x.closest('.dp')&&state.det===p){x.classList.toggle('on',!!saved[p.id]);x.setAttribute('aria-pressed',!!saved[p.id]);x.setAttribute('aria-label',saved[p.id]?'Remove from Saved':'Save');const s=x.querySelector('span');if(s)s.textContent=saved[p.id]?'Saved':'Save'}});
 b.classList.remove('bump','burst');void b.offsetWidth;b.classList.add('bump');if(saved[p.id]&&!RM.matches)b.classList.add('burst');toast(saved[p.id]?'Added to Saved':'Removed from Saved')}
function toggleLike(p,b){let add=false;if(liked[p.id])delete liked[p.id];else{const {_rev,_k,_id,_tn,...keep}=p;liked[p.id]={...keep,_at:Date.now()};add=true}
 setTimeout(()=>ls.set('dr_liked',liked),0);
 dev.querySelectorAll('.act.lv').forEach(x=>{const host=x.closest('[data-id]');if(host&&host.dataset.id===p.id||x.closest('.dp')&&state.det===p){x.classList.toggle('on',!!liked[p.id]);x.setAttribute('aria-pressed',!!liked[p.id]);x.setAttribute('aria-label',liked[p.id]?'Unlike':'Like');const s=x.querySelector('span');if(s)s.textContent=liked[p.id]?'Liked':'Like'}});
 b.classList.remove('bump','burst');void b.offsetWidth;b.classList.add('bump');if(add&&!RM.matches)b.classList.add('burst')}
async function share(p){const url=location.origin+location.pathname+'#p='+encodeURIComponent(p.id),text=p.t+(p.lines?'\n\n'+p.lines.join('\n')+'\n— '+(p.by||''):'')+(p.b&&!p.lines?'\n\n'+unmk(sents(p.b)[0]):'');
 try{if(navigator.share){await navigator.share({title:p.t,text,url});return}}catch(e){if(e&&e.name=='AbortError')return}
 try{await navigator.clipboard.writeText(text+'\n\n'+url);toast('Copied to share')}catch(e){toast('Sharing isn’t allowed here')}}
function answer(b){const qz=b.closest('.quiz'),p=state.det;if(!qz||!p||!p.q||qz.classList.contains('done'))return;qz.classList.add('done');const i=+b.dataset.i,r=i===p.q.a;
 b.classList.add(r?'ok':'no');if(!r)qz.querySelectorAll('button')[p.q.a].classList.add('ok');
 qz.querySelector('.ex').innerHTML=`<b>${r?'Right.':'Not quite.'}</b> ${esc(p.q.w||'')}${r?'':' <i>It will come back for review tomorrow.</i>'}`;
 const s=tstat(p.tp);
 if(r){s.r++;prof.mast[p.id]=brief(p);delete prof.miss[p.id];const d=ls.get('dr_done',{});d[today()]=(d[today()]||0)+1;ls.set('dr_done',d);
  if(rev[p.id]){const n=(rev[p.id].n||1)+1;if(n>3)delete rev[p.id];else rev[p.id]={n,due:addDays(today(),[0,1,3,7][n])}}
  if(d[today()]===GOAL)setTimeout(()=>toast('Daily goal reached: '+GOAL+' right today'),900)}
 else{s.w++;prof.miss[p.id]=brief(p);delete prof.mast[p.id];rev[p.id]={n:1,due:addDays(today(),1)}}
 persist();hdrStats()}
