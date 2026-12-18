
/* ---------- install as an app: one tap where the browser offers it, a short guide where it doesn't, gone for good once installed on this device ---------- */
const standalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: minimal-ui)').matches||navigator.standalone===true;
let bip=null;
function guideFor(){const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),saf=/Safari/.test(ua)&&!/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg\//.test(ua);
 if(ios)return {t:'Add it to your Home Screen and it opens full screen, like any other app.',s:[['share2','Tap the <b>Share</b> button in the browser bar.'],['upa','Scroll down and tap <b>Add to Home Screen</b>.'],['chk','Tap <b>Add</b>. Sutras is now on your Home Screen.']]};
 if(/Macintosh/.test(ua)&&saf)return {t:'Add it to your Dock and it opens in its own window, with no browser around it.',s:[['dots','In the menu bar, open <b>File</b>.'],['dl','Choose <b>Add to Dock</b>.'],['chk','Click <b>Add</b>. Sutras is now in your Dock and Launchpad.']]};
 if(/Firefox/.test(ua)&&!/Android/.test(ua))return null;
 return {t:'Install it and it opens full screen, on its own, from your apps.',s:[['dots','Open the browser menu <b>⋮</b>.'],['dl','Tap <b>Install app</b> or <b>Add to Home screen</b>.'],['chk','Confirm. Sutras now opens from your apps.']]}}
function instOn(){if(standalone()){ls.set('dr_inst',1);return false}if(bip)return true;if(ls.get('dr_inst',0))return false;if(+ls.get('dr_inst_later',0)>Date.now())return false;return !!guideFor()}
function instRefresh(){const on=instOn();dev.querySelectorAll('.inst').forEach(b=>b.hidden=!on)}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;ls.set('dr_inst',0);instRefresh()});
addEventListener('appinstalled',()=>{bip=null;ls.set('dr_inst',1);instRefresh();isheet.hidden=true;toast('Installed. Open Sutras from your apps.')});
const isheet=$('.isheet');
function install(){if(bip){const e=bip;bip=null;e.prompt();e.userChoice.then(c=>{if(c&&c.outcome==='accepted')ls.set('dr_inst',1);instRefresh()}).catch(()=>instRefresh());return}
 const g=guideFor();if(!g)return;isheet.querySelector('.ist').textContent=g.t;isheet.querySelector('.iss').innerHTML=g.s.map(([i,s])=>`<li><span>${ic(i)}</span><p>${s}</p></li>`).join('');isheet.hidden=false;requestAnimationFrame(()=>isheet.classList.add('on'))}
function closeSheet(){isheet.classList.remove('on');setTimeout(()=>isheet.hidden=true,260)}
isheet.addEventListener('click',e=>{if(e.target.closest('.isd')){ls.set('dr_inst',1);closeSheet();instRefresh();return}if(e.target.closest('.isl')||e.target===isheet){ls.set('dr_inst_later',Date.now()+30*864e5);closeSheet();instRefresh()}});
try{matchMedia('(display-mode: standalone)').addEventListener('change',instRefresh)}catch(e){}
instRefresh();
if('serviceWorker' in navigator&&location.protocol==='https:'){const reg=()=>setTimeout(()=>navigator.serviceWorker.register('sw.js').catch(()=>{}),2500);document.readyState==='complete'?reg():addEventListener('load',reg)}

/* ---- the You page: install, and a fresh install that keeps everything you made ----
   A fresh install drops the saved copy of the app (its service worker and saved files) and loads the newest version.
   Your likes, saves, notes, reading history and briefing audio stay: they live apart from the app's files.
   A web app can't remove itself from a device; the row says how to remove it by hand. */
function appRows(){const sa=standalone(),r=(k,l,s)=>`<button class="setr sapp" data-app="${k}"><span><b>${l}</b><small>${s}</small></span><i class="sai">${ic(k=='inst'?'dl':'refresh')}</i></button>`;
 return `<div class="sets">${sa?'':r('inst','Install Sutras','Opens full screen from your home screen, like any other app.')}${r('fresh','Fresh install','Loads the newest version from scratch. Your likes, saves, notes and reading history stay.')}<p class="snote">${sa?'Sutras is installed on this device. ':''}A web app can’t remove itself: to uninstall, press and hold the Sutras icon on your home screen and choose Uninstall or Remove App.</p></div>`}
let freshArm=0;
async function freshInstall(b){const sm=b&&b.querySelector('small');if(Date.now()>freshArm){freshArm=Date.now()+4000;if(sm){sm.dataset.t=sm.dataset.t||sm.textContent;sm.textContent='Tap again to start. Your likes, saves, notes and history stay.'}setTimeout(()=>{if(sm&&Date.now()>freshArm&&sm.dataset.t)sm.textContent=sm.dataset.t},4100);return}
 freshArm=0;if(b)b.classList.add('wb');try{ls.set('dr_fresh',Date.now());ls.set('dr_inst',0);ls.set('dr_inst_later',0)}catch(e){}
 try{if('serviceWorker' in navigator){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()))}}catch(e){}
 try{if(self.caches){const ks=await caches.keys();await Promise.all(ks.filter(k=>!k.startsWith('sutras-audio')).map(k=>caches.delete(k)))}}catch(e){}
 location.replace(location.pathname+'?fresh='+Date.now())}
dev.addEventListener('click',e=>{const b=e.target.closest('[data-app]');if(!b)return;e.stopPropagation();buzz(8);
 if(b.dataset.app=='fresh'){freshInstall(b);return}
 if(bip||guideFor())install();else toast('This browser can’t install apps. Open Sutras in Chrome, Edge or Safari to install it.')},true);
/* after a fresh install: say so, tidy the address, and offer to install again where the app isn't installed */
(()=>{const t=+ls.get('dr_fresh',0);if(!t)return;ls.set('dr_fresh',0);if(Date.now()-t>120e3)return;
 try{history.replaceState(history.state,'',location.pathname+location.hash)}catch(e){}
 setTimeout(()=>{toast('Fresh copy loaded. Everything you saved is still here.');instRefresh();if(!standalone()&&(bip||guideFor()))setTimeout(()=>{if(!standalone())install()},1800)},900)})();
