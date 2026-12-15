/* ===== The app moved from /daily-reels/ to /sutras/ (15 Dec 2026).
   An icon installed from the old address keeps opening the saved copy of the app. When the old address
   no longer answers, this shows one button that opens Sutras at its new address. ===== */
(function(){
 const NEW='https://shubhamm73.github.io/sutras/';
 if(!/^\/daily-reels(\/|$)/.test(location.pathname))return;
 const show=()=>{if(document.getElementById('moved'))return;
  const d=document.createElement('div');d.id='moved';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','mvh');
  d.style.cssText='position:fixed;inset:0;z-index:9999;background:#000;color:#e7e9ea;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.5 Inter,system-ui,sans-serif';
  d.innerHTML='<div style="max-width:420px;text-align:center"><h1 id="mvh" style="font-size:28px;margin:0 0 12px">Sutras has moved</h1>'
   +'<p style="margin:0 0 24px;color:#8b9096">Daily reels is now Sutras, at a new address. Tap the button to open it, then tap Install there. You can remove this old icon afterwards.</p>'
   +'<a href="'+NEW+'" style="display:inline-block;background:#e7e9ea;color:#0f1419;font-weight:700;padding:14px 28px;border-radius:999px;text-decoration:none">Move to Sutras</a></div>';
  document.body.appendChild(d)};
 /* ask the old address for a file it used to serve; a 404 means the site has moved */
 const probe=()=>fetch('manifest.webmanifest?moved='+Date.now(),{cache:'no-store'}).then(r=>{if(r.status===404)show()}).catch(()=>{});
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',probe);else probe();
})();
