
/* ---------- install as an app: one tap where the browser offers it, a short guide where it doesn't, gone for good once installed on this device ---------- */
const standalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: minimal-ui)').matches||navigator.standalone===true;
let bip=null;
function guideFor(){const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),saf=/Safari/.test(ua)&&!/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg\//.test(ua);
 if(ios)return {t:'Add it to your Home Screen and it opens full screen, like any other app.',s:[['share2','Tap the <b>Share</b> button in the browser bar.'],['upa','Scroll down and tap <b>Add to Home Screen</b>.'],['chk','Tap <b>Add</b>. Daily reels is now on your Home Screen.']]};
 if(/Macintosh/.test(ua)&&saf)return {t:'Add it to your Dock and it opens in its own window, with no browser around it.',s:[['dots','In the menu bar, open <b>File</b>.'],['dl','Choose <b>Add to Dock</b>.'],['chk','Click <b>Add</b>. Daily reels is now in your Dock and Launchpad.']]};
 if(/Firefox/.test(ua)&&!/Android/.test(ua))return null;
 return {t:'Install it and it opens full screen, on its own, from your apps.',s:[['dots','Open the browser menu <b>⋮</b>.'],['dl','Tap <b>Install app</b> or <b>Add to Home screen</b>.'],['chk','Confirm. Daily reels now opens from your apps.']]}}
function instOn(){if(standalone()){ls.set('dr_inst',1);return false}if(bip)return true;if(ls.get('dr_inst',0))return false;if(+ls.get('dr_inst_later',0)>Date.now())return false;return !!guideFor()}
function instRefresh(){const on=instOn();dev.querySelectorAll('.inst').forEach(b=>b.hidden=!on)}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;ls.set('dr_inst',0);instRefresh()});
addEventListener('appinstalled',()=>{bip=null;ls.set('dr_inst',1);instRefresh();isheet.hidden=true;toast('Installed. Open Daily reels from your apps.')});
const isheet=$('.isheet');
function install(){if(bip){const e=bip;bip=null;e.prompt();e.userChoice.then(c=>{if(c&&c.outcome==='accepted')ls.set('dr_inst',1);instRefresh()}).catch(()=>instRefresh());return}
 const g=guideFor();if(!g)return;isheet.querySelector('.ist').textContent=g.t;isheet.querySelector('.iss').innerHTML=g.s.map(([i,s])=>`<li><span>${ic(i)}</span><p>${s}</p></li>`).join('');isheet.hidden=false;requestAnimationFrame(()=>isheet.classList.add('on'))}
function closeSheet(){isheet.classList.remove('on');setTimeout(()=>isheet.hidden=true,260)}
isheet.addEventListener('click',e=>{if(e.target.closest('.isd')){ls.set('dr_inst',1);closeSheet();instRefresh();return}if(e.target.closest('.isl')||e.target===isheet){ls.set('dr_inst_later',Date.now()+30*864e5);closeSheet();instRefresh()}});
try{matchMedia('(display-mode: standalone)').addEventListener('change',instRefresh)}catch(e){}
instRefresh();
if('serviceWorker' in navigator&&location.protocol==='https:'){const reg=()=>setTimeout(()=>navigator.serviceWorker.register('sw.js').catch(()=>{}),2500);document.readyState==='complete'?reg():addEventListener('load',reg)}
