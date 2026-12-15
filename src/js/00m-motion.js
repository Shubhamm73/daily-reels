// item 5: motion follows the phone's reduce-motion setting, and the looping parts play only on the card in focus
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const beh=()=>RM.matches?'auto':'smooth';
// SVG animations inside a picture start again when its card comes into focus and rest when it leaves
function smil(root,on){if(!root)return;root.querySelectorAll('svg').forEach(s=>{try{if(on&&!RM.matches){s.setCurrentTime(0);s.unpauseAnimations()}else s.pauseAnimations()}catch(e){}})}
let curEl=null;
function setCur(el){if(curEl===el)return;if(curEl){curEl.classList.remove('cur');smil(curEl,0)}curEl=el||null;if(curEl){curEl.classList.add('cur');smil(curEl,1)}}
try{RM.addEventListener('change',()=>{if(RM.matches)smil(document,0);else if(curEl)smil(curEl,1)})}catch(e){}
