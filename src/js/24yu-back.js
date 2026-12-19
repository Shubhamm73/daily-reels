/* ---------- Back works like a phone app (Shubham, 19 Dec: "swiping is making the whole app come out ... rather than
   going to the back screen") ----------
   Stories, the ⋯ menu, the idea peek, pictures and search already take a step in history (20-full-page, 24yc, 24s).
   This adds the rest, so Android's back gesture, the browser's Back and iOS Safari's edge swipe close the top layer:
   - the briefing player, story mode and the install guide are layers like the ⋯ menu;
   - a tab other than For you (Explore, You, a shelf) is a step: Back from a tab returns to For you, Back from a shelf
     opened in Explore returns to Explore. Only on For you, with nothing open, does Back leave the app.
   Each tab step records its tab and its depth (lvl), so tapping For you takes back exactly the steps it added and a
   Back never lands on a step that shows nothing. */
OVX.push({k:'lx',on:()=>{const s=$('.lsh');return !!(s&&!s.hidden&&s.classList.contains('open'))},close:()=>closeListen()},
 {k:'cine',on:()=>!cine.hidden&&cine.classList.contains('on'),close:()=>cineClose()},
 {k:'ish',on:()=>!isheet.hidden&&isheet.classList.contains('on'),close:()=>closeSheet()});
{const _o=openListen;openListen=function(play){_o(play);const s=$('.lsh');if(s&&!s.hidden)ovPush('lx')}}
{const _c=closeListen;closeListen=function(){_c();if(ovOn=='lx'){ovOn=null;ovNext()}}}
{const _o=cineOpen;cineOpen=function(p){_o(p);if(!cine.hidden)ovPush('cine')}}
{const _c=cineClose;cineClose=function(){_c();if(ovOn=='cine'){ovOn=null;ovNext()}}}
{const _o=install;install=function(){_o();if(!isheet.hidden)ovPush('ish')}}
{const _c=closeSheet;closeSheet=function(){_c();if(ovOn=='ish'){ovOn=null;ovNext()}}}
/* a tab step is never a dead layer to skip */
{const _d=ovDead;ovDead=function(){const h=history.state;if(h&&h.tab)return false;return _d()}}

const TB={pop:false,skip:0};
const isShelf=f=>f!='explore'&&XF.has(f);
{const _f=setF;setF=function(f,lib){
 const from=state.f,h=history.state,storyTop=!!(state.det&&h&&h.dr&&!h.tab&&!h.ov&&!h.lb);
 if(TB.pop||(f==from&&!lib&&f!='archive'))return _f(f,lib);
 _f(f,lib);
 try{
  const cur=history.state,lvl=cur&&cur.tab?cur.lvl||1:0;
  if(f=='all'){if(lvl){TB.skip++;history.go(-lvl)}return}
  const deeper=isShelf(f)&&(from=='explore'||(cur&&cur.tab=='explore'));
  const st=n=>({dr:1,tab:f,lib:lib||undefined,lvl:n});
  if(storyTop&&!cur)history.replaceState(st(Math.max(1,lvl)),'',location.pathname+location.search);  /* the story's own step becomes this tab */
  else if(!lvl)history.pushState(st(1),'',location.pathname+location.search);
  else if(deeper&&lvl<2)history.pushState(st(2),'',location.pathname+location.search);
  else history.replaceState(st(lvl),'',location.pathname+location.search);
 }catch(e){}}}
addEventListener('popstate',()=>{
 if(TB.skip){TB.skip--;return}
 if(state.det||SX.open)return;
 const h=history.state;
 if(h&&(h.ov||h.lb||(h.dr&&!h.tab&&!h.root)))return;   /* a layer's own step: its owner handles it */
 const want=h&&h.tab?h.tab:'all';
 if(want===state.f&&!(want=='archive'&&h&&h.lib&&h.lib!==state.lib))return;
 TB.pop=true;try{setF(want,h&&h.lib)}finally{TB.pop=false}});

/* iOS, installed: there is no system back gesture, so a swipe in from the left edge goes back a step (Safari's own
   edge swipe already does this in the browser). A story has its own edge swipe (24p-feel), so this one is for tabs
   and layers only. Nothing moves while the finger moves: the swipe only decides, then Back runs. */
if(navigator.standalone===true){let s=null;
 document.addEventListener('touchstart',e=>{s=null;if(state.det||e.touches.length>1)return;const t=e.touches[0];if(t.clientX>22)return;s={x:t.clientX,y:t.clientY}},{passive:true});
 document.addEventListener('touchend',e=>{if(!s)return;const t=e.changedTouches[0],dx=t.clientX-s.x,dy=Math.abs(t.clientY-s.y);s=null;
  if(dx>70&&dy<50&&(state.f!='all'||ovOpen()||SX.open||(history.state&&history.state.tab)))try{history.back()}catch(e){}},{passive:true})}
