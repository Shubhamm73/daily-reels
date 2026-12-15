// item 5: motion follows the phone's reduce-motion setting, and the looping parts play only on the card in focus
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const beh=()=>RM.matches?'auto':'smooth';
// SVG animations inside a picture start again when its card comes into focus and rest when it leaves
function smil(root,on){if(!root)return;root.querySelectorAll('svg').forEach(s=>{try{if(on&&!RM.matches){s.setCurrentTime(0);s.unpauseAnimations()}else s.pauseAnimations()}catch(e){}})}
let curEl=null;
// a picture or chart that slid in while the page was moving arrived finished (class kz, so scrolling stays light); once you stop on it, it draws itself in as usual
const ENTRY=/^(ln-draw|ln-fade|draw|pop|grow|fade|tilt|needle|a-dr|a-grow|a-growy|a-pop|cmp-in|cmp-bar)$/;
/* a picture draws in once: after it has had time to play on screen it is marked played (pl) and stays still from then on */
/* direction rule: a picture plays only the first time you reach it scrolling down; scrolling back up shows it finished and still (class st, kept for good) */
const MUP={f:false,p:false};
function upOf(el){return !!el&&el.classList.contains('dsec')?MUP.p:MUP.f}
function still(el){if(el)el.classList.add('st','kz','pl')}
function markPl(el,c){if(!el||el.classList.contains('st'))return;clearTimeout(el._pt);el._pt=setTimeout(()=>{if(el.classList.contains(c)&&!el.classList.contains('kz'))el.classList.add('pl','st')},3000)}
function replay(el){if(!el||!el.classList.contains('kz')||el.classList.contains('st'))return;if(upOf(el)){still(el);return}el.classList.remove('kz');if(el.classList.contains('dsec'))markPl(el,'on');if(RM.matches)return;try{for(const a of el.getAnimations({subtree:true}))if(ENTRY.test(a.animationName))a.currentTime=0}catch(e){}}
function setCur(el){if(curEl===el)return;if(curEl){curEl.classList.remove('cur');smil(curEl,0)}curEl=el||null;if(curEl){replay(curEl);curEl.classList.add('cur');smil(curEl,1);markPl(curEl,'cur')}}
try{RM.addEventListener('change',()=>{if(RM.matches)smil(document,0);else if(curEl)smil(curEl,1)})}catch(e){}
