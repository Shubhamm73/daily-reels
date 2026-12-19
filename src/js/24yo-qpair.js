/* ---- Never two question cards in a row on For you, whatever put them there (the mockup's rule; DATA-SPEC 3.4) ----
   24ym-mockup.js keeps two questions apart in the list it is given, but cards can meet in the page another way (the
   cards carried from earlier days, a chunk drawn later). So after any change to For you, a question card that sits
   right after another question card leads with its hook instead; its question stays in the story. */
let qpRaf=0;
function qpFix(){qpRaf=0;if(state.f!='all')return;let prev=null;
  for(const a of fin.querySelectorAll(':scope > article.post')){const q=a.querySelector('.mkq');
    if(q&&prev&&prev.querySelector('.mkq')&&a.previousElementSibling===prev){const p=byId(a.dataset.id)||(typeof KN!='undefined'&&KN.get&&KN.get(a.dataset.id));
      const t=p&&(p.hook||sents(bOf(p))[0]);if(t){q.outerHTML=`<p class="pl mkh">${hl(t)}</p>`;}}
    prev=a}}
if(typeof MutationObserver!='undefined')new MutationObserver(()=>{if(!qpRaf)qpRaf=requestAnimationFrame(qpFix)}).observe(fin,{childList:true});
