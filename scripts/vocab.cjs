// Writes scripts/vocab.json: every name the built app can draw. Run after `node tools/build.mjs`.
// Needs jsdom (npm i --no-save jsdom). Usage: node scripts/vocab.cjs [--check]   (--check fails if vocab.json is out of date)
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const dom=new JSDOM(html,{url:'https://x.test/daily-reels/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),
 beforeParse(w){w.fetch=async()=>({ok:false,status:404,json:async()=>null});
  w.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}};w.ResizeObserver=w.IntersectionObserver;
  w.matchMedia=q=>({matches:false,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});
  w.PerformanceObserver=class{observe(){}};w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};}});
if(typeof dom.window.DR_VOCAB!=='function'){console.error('index.html has no DR_VOCAB; rebuild it');process.exit(1)}
const v=dom.window.DR_VOCAB();
// Flags are drawn by a switch in aFlag(): read the codes from the source.
const src=fs.readdirSync(path.join(root,'src/js')).map(f=>fs.readFileSync(path.join(root,'src/js',f),'utf8')).join('\n');
const fi=src.indexOf('function aFlag(');const fe=src.indexOf('\n}',fi);
v.flags=[...new Set([...src.slice(fi,fe).matchAll(/case '([a-z]{2})'/g)].map(m=>m[1]))];
for(const k of Object.keys(v))v[k]=[...new Set(v[k])].sort();
const out=JSON.stringify(v,null,1)+'\n',f=path.join(__dirname,'vocab.json');
if(process.argv.includes('--check')){const old=fs.existsSync(f)?fs.readFileSync(f,'utf8'):'';
 if(old!==out){console.error('scripts/vocab.json is out of date: run node scripts/vocab.cjs and commit it');process.exit(1)}console.log('vocab.json up to date');}
else{fs.writeFileSync(f,out);console.log('wrote scripts/vocab.json',Object.entries(v).map(([k,a])=>k+':'+a.length).join(' '))}
setTimeout(()=>process.exit(0),10);
