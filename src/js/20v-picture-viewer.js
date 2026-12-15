/* ---------- tap a picture: see it full screen, as on X ---------- */
let lbx=null,lbPushed=false,lbAfter=null;
const lbOpen=()=>!!(lbx&&lbx.classList.contains('open'));
function openLB(fig,p){if(!fig)return;
 if(!lbx){lbx=document.createElement('div');lbx.className='lbx';lbx.setAttribute('role','dialog');lbx.setAttribute('aria-modal','true');document.body.appendChild(lbx)}
 /* the copy gets its own ids, so its gradients still work if the feed lets go of the original */
 let h=fig.outerHTML;const ids=[...h.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
 for(const id of new Set(ids)){const e=id.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');h=h.replace(new RegExp(`(\\sid=")${e}(")`,'g'),`$1${id}_lb$2`).replace(new RegExp(`(url\\(#)${e}(\\))`,'g'),`$1${id}_lb$2`).replace(new RegExp(`(href="#)${e}(")`,'g'),`$1${id}_lb$2`)}
 const inStory=!!fig.closest('.dp'),t=p?(p.t||p.sh||''):'',sec=fig.closest('.dsec'),cap=sec&&sec.querySelector('h4')?sec.querySelector('h4').textContent.replace(/^\d+\s*/,''):'';
 lbx.innerHTML=`<button class="lbc" aria-label="Close picture">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'}</button><div class="lbin">${h}</div><div class="lbt">${t?`<p>${esc(t)}</p>`:''}${cap?`<small>${esc(cap)}</small>`:''}${p&&!inStory?`<button class="lbgo" data-lbgo="${esc(p.id)}">Read the story</button>`:''}</div>`;
 const host=fig.closest('[data-id],.dp');lbx.style.cssText=(host&&host.getAttribute('style')||'')+';'+(fig.getAttribute('style')||'');
 lbx.querySelectorAll('[data-r],[data-a]').forEach(x=>{x.removeAttribute('data-r');x.removeAttribute('data-a')});
 lbx.classList.add('open');document.documentElement.classList.add('lock');
 smil(lbx,1);
 try{history.pushState({dr:1,lb:1},'',location.href);lbPushed=true}catch(e){lbPushed=false}
 setTimeout(()=>{const c=lbx.querySelector('.lbc');c&&c.focus({preventScroll:true})},30)}
function closeLB(fromPop){if(!lbOpen())return;lbx.classList.remove('open');
 if(!state.det)document.documentElement.classList.remove('lock');
 if(lbPushed&&!fromPop){lbPushed=false;try{history.back()}catch(e){}}else lbPushed=false;
 setTimeout(()=>{if(!lbOpen())lbx.innerHTML=''},260)}
document.addEventListener('click',e=>{const T=e.target;if(!lbOpen()||!T.closest('.lbx'))return;
 const go=T.closest('[data-lbgo]');if(go){const q=byId(go.dataset.lbgo);if(q&&lbPushed){lbAfter=q;closeLB()}else{closeLB();if(q)open(q)}return}
 if(T.closest('.lbc')||!T.closest('.lbin figure,.lbt p,.lbt small'))closeLB()});
/* Back closes the picture first; a waiting story opens once the picture's own step is gone */
function lbPop(){if(lbAfter){const q=lbAfter;lbAfter=null;closeLB(true);open(q);return true}if(lbOpen()){closeLB(true);return true}return false}
