// Draws every card's timeline picture for one day, without a browser, so any AI or person can see what a reader will see.
// Needs jsdom (npm i --no-save jsdom). PNG output also needs @resvg/resvg-js (npm i --no-save @resvg/resvg-js); without it
// only SVG and an HTML page are written. Run node tools/build.mjs first if src/ changed.
// Usage: node scripts/picture_sheet.cjs DAY_OR_FILE [OUT_DIR]
//   DAY_OR_FILE: 2026-12-18 (reads data/day-2026-12-18.json) or a path to a day file (for example /tmp/day.json)
//   OUT_DIR: default /tmp/sutras-pictures-DATE. Writes one SVG per card, index.html (all of them on one page) and, with
//   @resvg/resvg-js, sheet-1.png, sheet-2.png ... (8 cards each) to look at, or to attach for a person to check.
// What to look for (QUALITY-RULES 4a): each picture's point (see) is a real insight that the chart or diagram beside it
// proves; nothing is cut off or on top of something else; no picture is only an icon and a name.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');const arg=process.argv[2];
if(!arg){console.error('usage: node scripts/picture_sheet.cjs DAY_OR_FILE [OUT_DIR]');process.exit(2)}
const file=/^\d{4}-\d\d-\d\d$/.test(arg)?path.join(root,'data','day-'+arg+'.json'):arg;
const day=JSON.parse(fs.readFileSync(file,'utf8'));const out=process.argv[3]||'/tmp/sutras-pictures-'+(day.date||'day');
fs.mkdirSync(out,{recursive:true});
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const vc=new VirtualConsole();
const dom=new JSDOM(html,{url:'https://x.test/sutras/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,
 beforeParse(w){w.fetch=async()=>({ok:false,status:404,json:async()=>null});
  w.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}};w.ResizeObserver=w.IntersectionObserver;
  w.matchMedia=q=>({matches:false,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});
  w.PerformanceObserver=class{observe(){}};w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};}});
const W=dom.window;
if(typeof W.DR_PICTURE!=='function'){console.error('index.html has no DR_PICTURE; run node tools/build.mjs');process.exit(1)}
// the app's colours for each section (dark mode), so the sheet looks like the phone
const AC={news:'#7c9cff',markets:'#3ddc97',world:'#4fd1e8',lessons:'#ffc857',poems:'#ff7aa8'};  // TOP in src/js/14-shell-icons-topics-colours.js
let Resvg=null;try{Resvg=require('@resvg/resvg-js').Resvg}catch(e){}
const shots=[];let bad=0;
for(const g of ['news','markets','world','lessons','poems'])(day[g]||[]).forEach((p0,i)=>{
 const p=JSON.parse(JSON.stringify(p0));p._k=g;p.id=p.key||g+i;p.d=day.date;
 let s='';try{s=W.DR_PICTURE(p)||''}catch(e){s='';console.log(`${g} ${p.key}: the app could not draw it (${e.message})`);bad++}
 const m=s.match(/<svg[\s\S]*<\/svg>/);if(!m){if(s)console.log(`${g} ${p.key}: no picture`);return}
 let svg=m[0].replace(/var\(--fg\)/g,'#e7e9ea').replace(/var\(--ac\)/g,AC[g]).replace(/var\(--[a-z0-9-]+\)/g,'#8b98a5');
 if(!/xmlns=/.test(svg))svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
 // the drawing animates in the app; here every line is shown finished
 svg=svg.replace('<svg ','<svg ').replace(/class="lnd"/g,'').replace(/class="lnf"/g,'');
 const name=`${g}-${String(i+1).padStart(2,'0')}-${p.key||i}`;fs.writeFileSync(path.join(out,name+'.svg'),svg);
 const vb=(svg.match(/viewBox="([-\d. ]+)"/)||[])[1]||'0 0 360 200';shots.push({name,svg,vb:vb.split(/\s+/).map(Number),see:p.see||'',t:p.t||''})});
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
fs.writeFileSync(path.join(out,'index.html'),`<!doctype html><meta charset="utf-8"><title>Pictures ${esc(day.date||'')}</title><body style="background:#000;color:#e7e9ea;font:14px system-ui;max-width:640px;margin:auto">`+
 shots.map(x=>`<h4 style="margin:24px 0 4px">${esc(x.name)}</h4><p style="margin:0 0 6px;color:#8b98a5">${esc(x.t)}</p>${x.svg.replace('<svg ','<svg width="100%" ')}`).join('')+'</body>');
if(Resvg){const per=8,Wd=360,lab=18;for(let k=0;k*per<shots.length;k++){const part=shots.slice(k*per,k*per+per);let y=0,body='';
 for(const x of part){const [vx,vy,vw,vh]=x.vb,h=Wd*vh/vw;body+=`<text x="4" y="${y+13}" font-size="11" fill="#8b98a5" font-family="sans-serif">${esc(x.name)}</text>`;
  body+=x.svg.replace(/^<svg[^>]*>/,`<svg x="0" y="${y+lab}" width="${Wd}" height="${h}" viewBox="${vx} ${vy} ${vw} ${vh}">`);y+=lab+h+6}
 const sheet=`<svg xmlns="http://www.w3.org/2000/svg" width="${Wd}" height="${y}" viewBox="0 0 ${Wd} ${y}"><rect width="100%" height="100%" fill="#000"/>${body}</svg>`;
 const png=new Resvg(sheet,{fitTo:{mode:'width',value:720},font:{loadSystemFonts:true}}).render().asPng();fs.writeFileSync(path.join(out,`sheet-${k+1}.png`),png)}}
console.log(`${shots.length} pictures in ${out}`+(Resvg?' (SVG, index.html and sheet-N.png)':' (SVG and index.html; npm i --no-save @resvg/resvg-js for PNG sheets)'));
setTimeout(()=>process.exit(bad?1:0),10);
