/* ---------- the toon kit (round 2): 3D-style cartoon pictures, one look per section, each one showing its story's key fact ---------- */
/* Every solid gets a gradient made from its own colour, so it reads as a rounded object with light from the top left.
   The gradients are collected while one picture is drawn and written once into its <defs>; ART() gives their ids a unique suffix. */
let TGR=null;
const tHx=c=>{c=String(c||'#888888').replace('#','');if(c.length==3)c=c.replace(/./g,'$&$&');return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16)||0)};
const tMx=(c,d,k)=>{const a=tHx(c),b=tHx(d);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const tL=(c,k)=>tMx(c,'#ffffff',k),tDk=(c,k)=>tMx(c,'#000000',k);
/* TM is the finish: '' is glossy 3D (news), 'm' is matte clay (markets): the same shapes with softer light */
let TM='';
const TGK={
 b:(c,q)=>`<radialGradient cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${tL(c,.55*q)}"/><stop offset=".42" stop-color="${c}"/><stop offset="1" stop-color="${tDk(c,.45*q)}"/></radialGradient>`,
 c:(c,q)=>`<linearGradient x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${tDk(c,.32*q)}"/><stop offset=".3" stop-color="${tL(c,.3*q)}"/><stop offset=".58" stop-color="${c}"/><stop offset="1" stop-color="${tDk(c,.4*q)}"/></linearGradient>`,
 v:(c,q)=>`<linearGradient x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tL(c,.24*q)}"/><stop offset="1" stop-color="${tDk(c,.24*q)}"/></linearGradient>`,
 s:(c,q)=>`<linearGradient x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tDk(c,.1*q)}"/><stop offset="1" stop-color="${tDk(c,.5*q)}"/></linearGradient>`};
const tg=(k,c)=>{const h=tHx(c).map(v=>v.toString(16).padStart(2,'0')).join(''),id=`aKt${TM}${k}${h}`;if(TGR&&!TGR.has(id))TGR.set(id,TGK[k](c,TM?.5:1).replace(/^<(\w+)/,`<$1 id="${id}"`));return `url(#${id})`};
const tDefs=()=>TGR&&TGR.size?`<defs>${[...TGR.values()].join('')}</defs>`:'';
const f1=n=>(+n).toFixed(1).replace(/\.0$/,'');
/* soft contact shadow, a shaded ball, a shaded box (front face w x h on its base point, depth going up and right) and a cylinder */
const tSh=(x,y,rx,o)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx*.2)}" fill="#000" opacity="${o||.3}"/>`;
const tBall=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${tg('b',c)}"/>`;
const tBox=(x,y,w,h,d,c,front)=>{const x0=x-w/2,y0=y-h,dy=d*.6;return `<path d="M${f1(x0)} ${f1(y0)}l${f1(d)} ${f1(-dy)}h${f1(w)}l${f1(-d)} ${f1(dy)}z" fill="${tL(c,.3)}"/><path d="M${f1(x0+w)} ${f1(y0)}l${f1(d)} ${f1(-dy)}v${f1(h)}l${f1(-d)} ${f1(dy)}z" fill="${tDk(c,.32)}"/><rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(w)}" height="${f1(h)}" fill="${tg('v',c)}"/>${front||''}`};
const tCyl=(x,y,rx,h,c)=>{const ry=rx*.28;return `<path d="M${f1(x-rx)} ${f1(y-h)}V${f1(y)}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(x+rx)} ${f1(y)}V${f1(y-h)}z" fill="${tg('c',c)}"/><ellipse cx="${f1(x)}" cy="${f1(y-h)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${tL(c,.32)}"/>`};
const tGlint=(x,y,rx,ry,r)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#fff" opacity=".5"${r?` transform="rotate(${r} ${f1(x)} ${f1(y)})"`:''}/>`;
/* the story's tone picks the faces and the accent colour */
const TONEC={grim:'#e2665f',tense:'#ff8a3d',steady:'#4aa8ff',hopeful:'#ffb547',upbeat:'#37c98a'};
const tMood=()=>({grim:'sad',tense:'worry',steady:'calm',hopeful:'smile',upbeat:'joy'})[ATONE]||'calm';
const TSK=['#f6d3b3','#ebb892','#c98d62','#9c6643','#6f4429'];

/* ---- a cartoon person, feet at 0,0, about 110 tall at scale 1 ---- */
/* arms: for each pose, the elbow bend and the hand of the right arm (x>0) and the left arm (given as if it were the right, then mirrored) */
const TPOSE={stand:{r:[22,-46,20,-31],l:[22,-46,20,-31]},hold:{r:[20,-46,9,-38],l:[20,-46,9,-38]},shakeR:{r:[28,-54,34,-42],l:[22,-46,20,-31]},shakeL:{r:[22,-46,20,-31],l:[28,-54,34,-42]},
 wave:{r:[30,-64,28,-86],l:[22,-46,20,-31]},cheer:{r:[28,-66,25,-90],l:[28,-66,25,-90]},point:{r:[30,-58,42,-62],l:[22,-46,20,-31]},talk:{r:[28,-52,27,-64],l:[22,-46,20,-31]},sad:{r:[18,-44,15,-28],l:[18,-44,15,-28]}};
function tHead(o){const sk=TSK[Math.max(0,Math.min(4,o.sk??1))],hr=o.hr||'#2b2220',md=o.md||tMood(),w=!!o.w,hs=o.hs||(w?'long':'short'),gx=(o.gx||0)*1.5;
 let back='',hair='';
 if(hs=='long')back=`<path d="M-24 -86Q-27 -56 -16 -54L16 -54Q27 -56 24 -86z" fill="${tDk(hr,.15)}"/>`;
 const cap=`<path d="M-22.5 -84Q-25 -110 0 -109Q25 -110 22.5 -84Q20 -98 2 -99Q-14 -99 -22.5 -84z" fill="${tg('b',hr)}"/>`;
 if(hs=='short'||hs=='long')hair=cap;
 else if(hs=='swept')hair=`<path d="M-22.5 -82Q-27 -108 -2 -110Q24 -111 23 -86Q17 -100 2 -97Q-12 -95 -22.5 -82z" fill="${tg('b',hr)}"/><path d="M-6 -106Q8 -116 18 -104Q8 -108 -6 -106z" fill="${tL(hr,.12)}"/>`;
 else if(hs=='side')hair=`<path d="M-22.5 -84Q-24 -109 2 -109Q25 -108 22.5 -84Q21 -96 12 -100Q-4 -92 -22.5 -84z" fill="${tg('b',hr)}"/>`;
 else if(hs=='bun')hair=cap+tBall(0,-110,8,hr);
 else if(hs=='bald')hair=`<path d="M-22 -78Q-24 -92 -17 -97M22 -78Q24 -92 17 -97" stroke="${hr}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 else if(hs=='helmet')hair=`<path d="M-25 -88A25 23 0 0 1 25 -88z" fill="${tg('b',o.cap||'#f2c230')}"/><ellipse cx="0" cy="-88" rx="28" ry="4.4" fill="${tDk(o.cap||'#f2c230',.2)}"/><rect x="-3" y="-110" width="6" height="22" rx="3" fill="${tL(o.cap||'#f2c230',.3)}"/>`;
 else if(hs=='cap')hair=`<path d="M-22 -90A22 20 0 0 1 22 -90z" fill="${tg('b',o.cap||'#2f6fb0')}"/><path d="M14 -91Q30 -92 34 -88L18 -86z" fill="${tDk(o.cap||'#2f6fb0',.2)}"/>`;
 else hair=cap;
 const ey=-85,EY=[-8,8].map(ex=>`<ellipse cx="${ex}" cy="${ey}" rx="4.7" ry="${md=='worry'?4.8:5.7}" fill="#fff"/><ellipse cx="${f1(ex+gx)}" cy="${ey+.8}" rx="2.9" ry="3.4" fill="#1d1a26"/><circle cx="${f1(ex+gx+1.2)}" cy="${ey-.8}" r="1.1" fill="#fff"/>`).join('');
 const lash=w?`<path d="M-13 -89l-2.4 -2M13 -89l2.4 -2" stroke="#1d1a26" stroke-width="1.4" stroke-linecap="round"/>`:'';
 const bw=md=='sad'?`M-12.5 -92L-4 -95.5M4 -95.5L12.5 -92`:md=='worry'?`M-12.5 -93L-4 -95M4 -95L12.5 -93`:`M-12 -93Q-8 -96.5 -4 -94M4 -94Q8 -96.5 12 -93`;
 const mouth=md=='joy'?`<path d="M-7 -75Q0 -64 7 -75z" fill="#7a2630"/><path d="M-3.4 -70.4Q0 -68 3.4 -70.4L2 -68.4Q0 -67.6 -2 -68.4z" fill="#ff8b8b"/>`:
  md=='smile'?`<path d="M-6 -75Q0 -69 6 -75" stroke="#6a2a2a" stroke-width="2.1" fill="none" stroke-linecap="round"/>`:
  md=='sad'?`<path d="M-5 -71Q0 -76 5 -71" stroke="#6a2a2a" stroke-width="2.1" fill="none" stroke-linecap="round"/>`:
  md=='worry'?`<path d="M-4.5 -72.5Q-2 -74.5 0 -72.5Q2 -70.5 4.5 -72.5" stroke="#6a2a2a" stroke-width="2" fill="none" stroke-linecap="round"/>`:
  `<path d="M-4.5 -74Q0 -71.6 4.5 -74" stroke="#6a2a2a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 return back+`<rect x="-4.5" y="-67" width="9" height="8" rx="2" fill="${tDk(sk,.14)}"/>`+tBall(-21.5,-82,5,sk)+tBall(21.5,-82,5,sk)+tBall(0,-84,22.5,sk)+hair+EY+lash+
  `<path d="${bw}" stroke="${tDk(hr,.1)}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`+
  (md=='sad'?'':`<ellipse cx="-13.5" cy="-77" rx="3.8" ry="2.3" fill="#ff7a7a" opacity=".35"/><ellipse cx="13.5" cy="-77" rx="3.8" ry="2.3" fill="#ff7a7a" opacity=".35"/>`)+
  `<ellipse cx="0" cy="-79.5" rx="2.6" ry="1.9" fill="${tDk(sk,.16)}"/>`+mouth+tGlint(-9,-99,6,3,-20)}
function tPer(o){o=o||{};const sk=TSK[Math.max(0,Math.min(4,o.sk??1))],su=o.su||'#2f3d5c',md=o.md||tMood(),w=!!o.w,res=o.res;
 let p=o.p||'stand';if((md=='sad'||md=='worry')&&(p=='cheer'||p=='wave'))p='stand';if(md=='sad'&&p=='stand')p='sad';
 const P=TPOSE[p]||TPOSE.stand,arm=sd=>{const q=P[sd>0?'r':'l'],[cx,cy,hx,hy]=q.map((v,i)=>i%2?v:v*sd);
  return `<path d="M${sd*14} -57Q${cx} ${cy} ${hx} ${hy}" stroke="${tDk(su,.1)}" stroke-width="8.4" fill="none" stroke-linecap="round"/>`+tBall(hx,hy,4.7,sk)};
 const legs=w?`<rect x="-8" y="-22" width="6" height="21" rx="3" fill="${sk}"/><rect x="2" y="-22" width="6" height="21" rx="3" fill="${sk}"/>`:
  `<rect x="-10" y="-25" width="8.5" height="23" rx="3.6" fill="${tg('c',tDk(su,.2))}"/><rect x="1.5" y="-25" width="8.5" height="23" rx="3.6" fill="${tg('c',tDk(su,.2))}"/>`;
 const body=w?`<path d="M-22 -18Q-17 -46 -13 -58Q0 -64 13 -58Q17 -46 22 -18Q0 -13 -22 -18z" fill="${tg('c',su)}"/>`:
  `<path d="M-17 -21Q-20 -46 -14 -58Q0 -64 14 -58Q20 -46 17 -21Q0 -17 -17 -21z" fill="${tg('c',su)}"/>`;
 const front=res?`<path d="M-15 -42H15M-16 -32H16" stroke="#f6f0a0" stroke-width="3.2"/>`:
  w?`<path d="M-6 -60Q0 -52 6 -60" stroke="#fff" stroke-width="2" fill="none"/>`:
  `<path d="M-6.5 -60L0 -47L6.5 -60z" fill="#f4f4f4"/><path d="M-1.8 -57h3.6l1.7 13-3.5 4-3.5-4z" fill="${o.ti||'#c43d3d'}"/>`;
 const pin=o.f?`<g transform="translate(6.5 -54)">${aFlag(o.f,0,0,9)}</g>`:'';
 return tSh(0,0,21)+legs+`<ellipse cx="-6" cy="-2" rx="6.6" ry="3.3" fill="${tg('b','#2c2523')}"/><ellipse cx="6" cy="-2" rx="6.6" ry="3.3" fill="${tg('b','#2c2523')}"/>`+body+front+pin+arm(-1)+arm(1)+
  `<g${md=='sad'?' transform="rotate(7 0 -62)"':''}>${tHead({...o,md})}</g>`}
const tCrowd=(o,n)=>{const L=[[-30,.66,'#5f7fb0',2,'short',0],[-10,.72,'#a0583f',3,'long',1],[12,.68,'#4f8a62',1,'cap',0],[32,.64,'#9a6fa8',2,'bun',1],[-48,.6,'#c08a3e',3,'short',0]].slice(0,n||4);
 return L.sort((a,b)=>a[1]-b[1]).map(([x,s,c,sk,hs,w])=>`<g transform="translate(${x} 0) scale(${s})">${tPer({su:c,sk,hs,w,p:o.pose||'stand',gx:x<0?1:-1})}</g>`).join('')};

/* ---- props, each standing on 0,0 ---- */
const TP={
 flag:[78,o=>tSh(0,0,9)+`<rect x="-1.7" y="-74" width="3.4" height="74" rx="1.7" fill="${tg('c','#cfd4dc')}"/>`+tBall(0,-75,3.6,'#e8c25a')+`<g transform="translate(1.7 -72)">${aFlag(o.f||'un',0,0,36)}</g>`],
 crate:[28,o=>tSh(4,0,18)+tBox(0,0,26,24,9,o.c||'#bf8a55',`<path d="M-13 -24L13 0M13 -24L-13 0" stroke="${tDk(o.c||'#bf8a55',.38)}" stroke-width="2.2"/><rect x="-13" y="-24" width="26" height="24" fill="none" stroke="${tDk(o.c||'#bf8a55',.38)}" stroke-width="2.2"/>`)],
 ship:[64,o=>{const c=o.c||'#2c3b55',box=(x,y,cl)=>tBox(x,y,15,10,5,cl);return `<ellipse cx="0" cy="3" rx="64" ry="6" fill="#0b2740" opacity=".35"/>`+
  `<path d="M-64 -18H62L50 2H-52z" fill="${tg('v',c)}"/><path d="M-56 -6H56L50 2H-52z" fill="#c23b3b"/>`+
  [[-46,'#e0663a'],[-30,'#3a86c8'],[-14,'#f2b632'],[2,'#3fae7a'],[18,'#e0663a']].map(([x,cl])=>box(x+7.5,-18,cl)).join('')+[[-38,'#3a86c8'],[-22,'#e05a5a'],[-6,'#f2b632']].map(([x,cl])=>box(x+7.5,-28,cl)).join('')+
  tBox(46,-18,20,26,6,'#f3f1ea',`<path d="M38 -40h16M38 -33h16" stroke="#3a6ea8" stroke-width="2.6"/>`)+tCyl(52,-44,4,10,'#d8452f')}],
 screen:[74,o=>tSh(0,0,22)+tCyl(0,0,14,4,'#3a4150')+`<rect x="-3" y="-16" width="6" height="14" fill="#4a5262"/>`+tBox(0,-14,80,52,7,'#252b37',
  `<rect x="-36" y="-62" width="72" height="44" rx="3" fill="${tg('v','#3f78b8')}"/><g transform="translate(0 -6) scale(.42)">${tHead({sk:o.sk??0,hs:o.hs||'bald',md:'calm'})}<path d="M-30 -30Q-30 -54 0 -56Q30 -54 30 -30z" fill="${tg('c','#2e3442')}"/></g>`+
  (o.f?`<g transform="translate(-33 -59)">${aFlag(o.f,0,0,14)}</g>`:'')+`<circle cx="28" cy="-56" r="2.6" fill="#ff4d4d"/>`)],
 table:[34,o=>{const c=o.c||'#2f7a55';return tSh(0,2,48)+tCyl(0,0,6,26,'#5a3d27')+`<path d="M-48 -28v5a48 12 0 0 0 96 0v-5z" fill="${tDk(c,.35)}"/><ellipse cx="0" cy="-28" rx="48" ry="12" fill="${tg('v',c)}"/>`+
  `<path d="M-30 -30l10 -3 10 3-10 3z" fill="#f4f1e8"/><path d="M14 -29l10 -3 10 3-10 3z" fill="#f4f1e8"/>`}],
 chair:[48,o=>{const c=o.c||'#8a2f3c';return tSh(0,0,16)+`<path d="M-11 -14V0M11 -14V0" stroke="#3a2a1c" stroke-width="3.4" stroke-linecap="round"/>`+tBox(0,-14,30,7,8,c)+`<path d="M-15 -21Q-16 -46 0 -47Q16 -46 15 -21z" fill="${tg('c',c)}"/>`+tGlint(-6,-38,3,7)}],
 house:[58,o=>{const c=o.c||'#e8c08e',r='#b9533c';return tSh(8,0,34)+`<path d="M22 0V-30L36 -38V-8z" fill="${tDk(c,.3)}"/><rect x="-22" y="-30" width="44" height="30" fill="${tg('v',c)}"/>`+
  `<path d="M0 -51L14 -59L40 -37L26 -29z" fill="${tDk(r,.28)}"/><path d="M-27 -28L0 -51L27 -28z" fill="${tg('v',r)}"/>`+(o.sn?`<path d="M0 -51L14 -59L40 -37L34 -36L14 -54L2 -47z" fill="#fff"/><path d="M-27 -28L0 -51L27 -28L22 -28L0 -46L-22 -28z" fill="#fff"/>`:'')+
  `<rect x="-17" y="-24" width="10" height="9" rx="1.5" fill="#ffe29a"/><rect x="7" y="-24" width="10" height="9" rx="1.5" fill="#ffe29a"/><rect x="-5" y="-15" width="10" height="15" rx="2" fill="#6a4630"/>`}],
 ruin:[40,o=>{const c=o.c||'#c49a6c';return tSh(4,0,34)+`<path d="M-26 0V-24L-18 -32L-12 -22L-6 -28V0z" fill="${tg('v',c)}"/><path d="M-6 0V-28L2 -34V-6z" fill="${tDk(c,.3)}"/><path d="M8 0V-14L16 -20L22 -10L28 -15V0z" fill="${tg('v',c)}"/>`+
  [[-14,-4,6,'#9a7652'],[-2,-3,7,'#8a6a48'],[10,-4,5,'#a7825c'],[20,-3,6,'#8f6d4a'],[-22,-3,4,'#a7825c']].map(([x,y,r,cl])=>tBall(x,y,r,cl)).join('')+(o.sn?`<path d="M-25 -24L-18 -31L-13 -23z" fill="#fff"/>`:'')}],
 tent:[40,o=>{const c=o.c||'#2f7fc1';return tSh(6,0,32)+`<path d="M0 -36L28 0L40 -7L13 -42z" fill="${tDk(c,.3)}"/><path d="M-28 0L0 -36L28 0z" fill="${tg('v',c)}"/><path d="M-7 0L0 -15L7 0z" fill="${tDk(c,.55)}"/>`}],
 pine:[62,o=>{const c=o.c||'#2f7a4f';return tSh(0,0,15)+`<rect x="-3" y="-12" width="6" height="12" fill="#6b4a2e"/>`+[[-12,22,-30],[-28,18,-46],[-44,13,-62]].map(([b,w,t])=>`<path d="M0 ${t}L${w} ${b}H${-w}z" fill="${tg('c',c)}"/>`+(o.sn?`<path d="M0 ${t}L${w*.4} ${t+(b-t)*.4}L0 ${t+(b-t)*.3}L${-w*.4} ${t+(b-t)*.4}z" fill="#fff"/>`:'')).join('')}],
 tree:[60,o=>tSh(0,0,18)+`<path d="M-3 0L-2 -30H2L3 0z" fill="#6b4a2e"/>`+tBall(-12,-34,13,o.c||'#4f9a4a')+tBall(12,-36,13,o.c||'#4f9a4a')+tBall(0,-50,16,o.c||'#4f9a4a')],
 acacia:[56,o=>tSh(0,0,20)+`<path d="M0 0L-2 -30L-14 -42M-2 -30L10 -44" stroke="#6b4a2e" stroke-width="4.4" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-46" rx="38" ry="10" fill="${tg('b',o.c||'#7c8f3e')}"/>`],
 planet:[44,o=>{const r=o.rr||18,c=o.c||'#7fa6d8';return (o.ring?`<path d="M${-r*1.9} ${-r}A${r*1.9} ${r*.45} 0 0 1 ${r*1.9} ${-r}" stroke="#e6d3a3" stroke-width="3" fill="none" opacity=".8"/>`:'')+tBall(0,-r,r,c)+
  (o.ring?`<path d="M${-r*1.9} ${-r}A${r*1.9} ${r*.45} 0 0 0 ${r*1.9} ${-r}" stroke="#f0e0b4" stroke-width="3" fill="none"/>`:'')+(o.q?aT(0,-r+r*.36,'?',{fs:r*1.1,f:'#fff',fw:900}):'')}],
 cloud:[40,o=>[[-16,-16,12],[16,-16,12],[0,-24,16],[-4,-12,14],[8,-12,13]].map(([x,y,r])=>tBall(x,y,r,o.c||'#f2f5fa')).join('')],
 smoke:[64,o=>`<g opacity=".8">${[[0,-12,10],[8,-28,13],[-3,-46,15],[9,-62,17]].map(([x,y,r],i)=>tBall(x,y,r,['#80868f','#8f959e','#a2a7af','#b6bac1'][i])).join('')}</g>`],
 pin:[44,o=>{const c=o.c||'#e74c3c';return tSh(0,0,8)+`<path d="M0 0Q-15 -20 -15 -30A15 15 0 1 1 15 -30Q15 -20 0 0z" fill="${tg('b',c)}"/><circle cx="0" cy="-30" r="5.5" fill="#fff"/>`}],
 sign:[50,o=>tSh(0,0,10)+`<rect x="-2" y="-30" width="4" height="30" fill="${tg('c','#7a5537')}"/>`+tBox(0,-28,56,20,5,'#f4f1e6')],
 bowl:[18,o=>tSh(0,1,17)+`<ellipse cx="0" cy="-12" rx="17" ry="4.4" fill="#3a2a1c"/><path d="M-17 -12Q-15 2 0 2Q15 2 17 -12Q0 -7 -17 -12z" fill="${tg('b',o.c||'#cf8f4f')}"/>`],
 sack:[32,o=>tSh(0,0,16)+`<path d="M-15 0Q-20 -18 -9 -28H9Q20 -18 15 0z" fill="${tg('b','#efe5d0')}"/><path d="M-9 -28L-5 -33H5L9 -28" fill="#d9ceb5"/><path d="M-14 -13H14" stroke="#2f7fc1" stroke-width="3"/>`],
 bank:[92,o=>tCls(o,0)],parl:[100,o=>tCls(o,1)],hall:[66,o=>tCls({...o,lo:1},0)],
 factory:[72,o=>tSh(6,0,48)+tCyl(-26,-30,6,40,'#b64a3a')+tCyl(-8,-30,6,30,'#b64a3a')+tBox(0,0,84,32,12,'#9aa4b4',`<g fill="#ffe29a">${[-30,-14,2,18].map(x=>`<rect x="${x}" y="-22" width="10" height="9" rx="1.5"/>`).join('')}</g>`)+`<g opacity=".75">${tBall(-25,-78,7,'#c3c7ce')+tBall(-20,-90,9,'#d2d5db')}</g>`],
 datacenter:[58,o=>tSh(8,0,58)+tBox(0,0,104,42,14,'#3a4458',`<g>${Array.from({length:6},(_,i)=>`<rect x="${-46+i*16}" y="-36" width="12" height="30" rx="1.5" fill="#1b2232"/>${[0,1,2,3].map(k=>`<rect x="${-44+i*16}" y="${-32+k*6.5}" width="8" height="2" fill="${k%2?'#4fd18b':'#7fd3ff'}"/>`).join('')}`).join('')}</g>`)],
 rack:[64,o=>tSh(4,0,15)+tBox(0,0,26,60,8,'#273042',Array.from({length:7},(_,k)=>`<rect x="-9" y="${-54+k*7.6}" width="18" height="5" rx="1" fill="#1a2130"/><circle cx="6" cy="${-51.5+k*7.6}" r="1.2" fill="${k%3?'#4fd18b':'#7fd3ff'}"/>`).join(''))],
 ballot:[44,o=>tSh(4,0,24)+`<path d="M-5 -40l14 -6 4 4-14 6z" fill="#fff"/>`+tBox(0,0,40,34,12,'#3a6fc2',`<rect x="-10" y="-30" width="20" height="3" rx="1.5" fill="#132a4f"/><path d="M-8 -18l5 5 10 -10" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)],
 chip:[44,o=>tSh(4,0,34)+`<g stroke="#c9a14a" stroke-width="2.4">${[-18,-9,0,9,18].map(x=>`<path d="M${x} -3V2"/>`).join('')}</g>`+tBox(0,-3,52,10,16,'#2b3140')+`<path d="M-18 -16h36l8 -5h-36z" fill="#3b4256"/>`+aT(4,-15,o.l||'AI',{fs:8,f:'#9fe3ff',fw:900})],
 thermo:[70,o=>tSh(0,0,10)+`<rect x="-6" y="-66" width="12" height="54" rx="6" fill="${tg('c','#eef2f6')}"/><rect x="-3" y="-44" width="6" height="34" rx="3" fill="#e2483d"/>`+tBall(0,-10,10,'#e2483d')],
 rocket:[76,o=>tSh(0,0,14)+`<path d="M-10 -14L-20 -2L-10 -6zM10 -14L20 -2L10 -6z" fill="#d8452f"/><path d="M0 -76Q14 -56 10 -10H-10Q-14 -56 0 -76z" fill="${tg('c','#eef2f6')}"/><circle cx="0" cy="-48" r="5" fill="#4aa8ff" stroke="#9aa3b2" stroke-width="1.6"/><path d="M-6 -10Q0 6 6 -10z" fill="#ffb547"/>`],
 rescuer:[112,o=>tPer({...o,su:'#e8742c',hs:'helmet',cap:'#f2c230',res:1,p:o.pose||'point'})],
 leader:[112,o=>tPer({...o,su:o.c||'#343b4b',hs:o.hs||'swept',p:o.pose||'stand'})],
 person:[112,o=>tPer({...o,su:o.c||'#2f4f86',hs:o.hs||'short',p:o.pose||'stand'})],
 child:[74,o=>`<g transform="scale(.66)">${tPer({...o,su:o.c||'#5b8bd0',hs:o.hs||'short',w:o.w??1,p:o.pose||'stand'})}</g>`],
 crowd:[76,o=>tCrowd(o,4)],queue:[76,o=>tCrowd({...o,pose:'hold'},5)]};
/* a classical building: steps, five columns, a pediment, and a dome for a parliament */
function tCls(o,dome){const c=o.c||'#efe6d2',lo=o.lo;const H=lo?34:48;
 return tSh(8,0,56)+tBox(0,0,104,6,14,tDk(c,.06))+tBox(0,-6,94,5,12,c)+`<path d="M47 -11V${-11-H}L59 ${-18-H}V-18z" fill="${tDk(c,.3)}"/><rect x="-47" y="${-11-H}" width="94" height="${H}" fill="${tDk(c,.18)}"/>`+
  [-38,-19,0,19,38].map(x=>`<rect x="${x-5}" y="${-11-H}" width="10" height="${H}" fill="${tg('c',c)}"/>`).join('')+
  `<rect x="-50" y="${-17-H}" width="100" height="7" fill="${tg('v',c)}"/><path d="M-50 ${-17-H}L0 ${-37-H}L50 ${-17-H}z" fill="${tg('v',tL(c,.1))}"/><path d="M50 ${-17-H}L0 ${-37-H}L12 ${-44-H}L62 ${-24-H}z" fill="${tDk(c,.25)}"/>`+
  (dome?`<path d="M-18 ${-37-H}A18 16 0 0 1 18 ${-37-H}z" fill="${tg('b','#8fb3c9')}"/>`+tBall(0,-55-H,3,'#e8c25a'):'')}

/* ---- the stage: a round island with the story's place on it, floating in its sky ---- */
const TTOP={plain:'#7cb862',mountains:'#86b06a',village:'#93ba68',dry:'#d29d60',desert:'#e4ba79',airport:'#7d8794',city:'#5d6472',coast:'#e6cc92',sea:'#3a8cc4',farmland:'#8cb35c',chamber:'#a8744c',office:'#8c929c',space:'#8b909c'};
const tHill=(x,y,rx,h,c)=>`<path d="M${x-rx} ${y}Q${x-rx*.5} ${y-h} ${x} ${y-h}Q${x+rx*.5} ${y-h} ${x+rx} ${y}z" fill="${tg('v',c)}"/>`;
const TBACK={
 mountains:(cx,sn)=>[[cx-70,66,46],[cx+6,84,60],[cx+80,60,42]].map(([x,h,w])=>`<path d="M${x-w} 150L${x} ${150-h}L${x+w} 150z" fill="${sn?'#aeb9c6':'#5f7a8c'}"/><path d="M${x} ${150-h}L${x+w} 150H${x+w*.2}z" fill="#000" opacity=".18"/><path d="M${x-w*.3} ${150-h*.7}L${x} ${150-h}L${x+w*.3} ${150-h*.7}L${x+w*.1} ${150-h*.64}L${x-w*.1} ${150-h*.72}z" fill="#fff"/>`).join(''),
 city:cx=>[[-92,58],[-64,84],[-34,64],[-6,96],[24,70],[54,88],[84,56]].map(([dx,h],i)=>tBox(cx+dx,150,24,h,7,['#4c5a74','#56657f','#465269'][i%3],`<g fill="#ffe29a" opacity=".75">${Array.from({length:Math.floor(h/16)},(_,k)=>`<rect x="${cx+dx-7}" y="${150-h+6+k*16}" width="5" height="6"/><rect x="${cx+dx+2}" y="${150-h+6+k*16}" width="5" height="6"/>`).join('')}</g>`)).join(''),
 village:cx=>tHill(cx-60,150,70,30,'#6f9a55')+tHill(cx+64,152,74,24,'#79a35c'),farmland:cx=>tHill(cx-60,150,74,28,'#7aa257')+tHill(cx+70,152,80,22,'#86ad5e'),plain:cx=>tHill(cx+50,152,90,26,'#6fa65a'),
 dry:cx=>`<ellipse cx="${cx}" cy="150" rx="120" ry="20" fill="#c08a52"/>`,desert:cx=>`<ellipse cx="${cx-40}" cy="152" rx="80" ry="22" fill="${tg('v','#e7c086')}"/><ellipse cx="${cx+60}" cy="154" rx="70" ry="18" fill="${tg('v','#ddb377')}"/>`,
 coast:()=>`<rect x="0" y="126" width="360" height="80" fill="${tg('v','#3c86b8')}"/><path d="M0 134Q30 130 60 134T120 134T180 134T240 134T300 134T360 134" stroke="#bfe3f7" stroke-opacity=".4" stroke-width="2" fill="none"/>`,
 sea:()=>`<rect x="0" y="120" width="360" height="90" fill="${tg('v','#2f78ad')}"/>`,
 chamber:cx=>`<path d="M${cx-118} 160V80Q${cx} 30 ${cx+118} 80V160z" fill="${tg('v','#4a3a4f')}"/>`+[-80,-40,0,40,80].map(d=>`<path d="M${cx+d-13} 150V96Q${cx+d} 82 ${cx+d+13} 96V150z" fill="#3a2d40"/><path d="M${cx+d-9} 150V100Q${cx+d} 90 ${cx+d+9} 100V150z" fill="#ffd9a0" opacity=".18"/>`).join(''),
 office:cx=>`<rect x="${cx-112}" y="60" width="224" height="100" rx="6" fill="${tg('v','#3c4658')}"/><rect x="${cx-96}" y="72" width="88" height="56" rx="3" fill="#9fc6e8" opacity=".35"/><rect x="${cx+8}" y="72" width="88" height="56" rx="3" fill="#9fc6e8" opacity=".35"/>`,
 airport:()=>'',space:()=>''};
function tStage(o,cx,sn){const top=sn?'#eef3f8':TTOP[o.set]||TTOP.plain,cy=160,rx=118,ry=28,set=o.set;
 let det='';
 if(set=='city')det=`<path d="M${cx-110} ${cy+4}Q${cx} ${cy-6} ${cx+110} ${cy+4}" stroke="#3b414d" stroke-width="16" fill="none"/><path d="M${cx-100} ${cy+3}Q${cx} ${cy-6} ${cx+100} ${cy+3}" stroke="#ffd166" stroke-width="2" stroke-dasharray="10 9" fill="none"/>`;
 else if(set=='coast')det=`<path d="M${cx-rx} ${cy-6}Q${cx-30} ${cy-30} ${cx+30} ${cy-ry}L${cx-rx} ${cy-ry}z" fill="${tg('v','#3c90c4')}"/><path d="M${cx-rx} ${cy-6}Q${cx-30} ${cy-30} ${cx+30} ${cy-ry}" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" fill="none"/>`;
 else if(set=='sea')det=[0,1,2].map(i=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx*(.35+i*.2)}" ry="${ry*(.35+i*.2)}" fill="none" stroke="#bfe3f7" stroke-opacity=".3" stroke-width="2"/>`).join('');
 else if(set=='airport')det=`<path d="M${cx-90} ${cy+6}L${cx+90} ${cy-8}" stroke="#454c58" stroke-width="22"/><path d="M${cx-80} ${cy+5}L${cx+80} ${cy-7}" stroke="#fff" stroke-width="2" stroke-dasharray="9 9"/>`;
 else if(set=='chamber')det=`<ellipse cx="${cx}" cy="${cy+2}" rx="${rx*.6}" ry="${ry*.55}" fill="#8a2f3c" opacity=".85"/><ellipse cx="${cx}" cy="${cy+2}" rx="${rx*.52}" ry="${ry*.45}" fill="none" stroke="#e8c25a" stroke-opacity=".7" stroke-width="1.6"/>`;
 else if(set=='office')det=Array.from({length:7},(_,i)=>`<path d="M${cx-rx+20+i*33} ${cy-ry+4}L${cx-rx+i*36} ${cy+ry-2}" stroke="#000" stroke-opacity=".08" stroke-width="2"/>`).join('');
 else if(set=='dry')det=`<g stroke="#7b5230" stroke-opacity=".5" stroke-width="1.4" fill="none">${[[-70,4],[-20,14],[30,0],[70,12],[-50,-12]].map(([x,y])=>`<path d="M${cx+x} ${cy+y}l12 -4 6 6 14 -3M${cx+x+18} ${cy+y+2}l-2 8"/>`).join('')}</g>`;
 else if(set=='farmland')det=Array.from({length:7},(_,i)=>`<path d="M${cx-rx+18} ${cy-14+i*6}H${cx+rx-18}" stroke="#5f7d3c" stroke-opacity=".5" stroke-width="2"/>`).join('');
 else if(set=='space')det=[[-50,-6,9],[20,8,12],[64,-10,6]].map(([x,y,r])=>`<ellipse cx="${cx+x}" cy="${cy+y}" rx="${r}" ry="${r*.4}" fill="#000" opacity=".2"/>`).join('');
 const side=set=='space'?'#6a6f7b':set=='sea'||set=='coast'?'#a9845a':'#8a6a48';
 return `<ellipse cx="${cx}" cy="${cy+30}" rx="${rx*.92}" ry="14" fill="#000" opacity=".28"/>`+
  `<path d="M${cx-rx} ${cy}V${cy+12}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy+12}V${cy}z" fill="${tg('c',side)}"/>`+
  `<path d="M${cx-rx+6} ${cy+12}A${rx-6} ${ry} 0 0 0 ${cx+rx-6} ${cy+12}" stroke="#000" stroke-opacity=".15" stroke-width="2" fill="none"/>`+
  `<clipPath id="aKtop"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${tg('v',top)}"/><g clip-path="url(#aKtop)">${det}</g>`+
  `<path d="M${cx-rx+10} ${cy-6}A${rx-10} ${ry-6} 0 0 1 ${cx+rx-10} ${cy-6}" stroke="#fff" stroke-opacity=".22" stroke-width="2" fill="none"/>`}

/* ---- the key fact, as a thing you can see: a ring for a share, an arrow for a change, coins for money, a calendar for a date ---- */
function tFactKind(v){const s=String(v||'').trim().replace(/−/g,'-');
 if(/^[+-]\s*[$€£₹]?\s*\d/.test(s))return 'arrow';
 const pc=s.match(/^~?(\d+(?:\.\d+)?)\s*%$/);if(pc)return +pc[1]<=100?'ring':'arrow';
 if(/[$€£₹]/.test(s))return 'coins';
 if(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\b/i.test(s)||/^(1[5-9]|20)\d\d$/.test(s))return 'cal';
 if(/\d.*\b(years?|months?|weeks?|days?|hours?|hrs?|minutes?|mins?)\b/i.test(s))return 'time';
 if(/^~?[\d.,–-]+\+?(\s|$)/.test(s))return 'num';
 return 'say'}
const tPill=(x,y,t,o)=>{o=o||{};const fs=o.fs||15,w=Math.min(o.mw||110,aW(t,fs)+20),h=fs+12;return `<rect x="${f1(x-w/2+2)}" y="${f1(y-h/2+3)}" width="${f1(w)}" height="${h}" rx="${h/2}" fill="#000" opacity=".25"/><rect x="${f1(x-w/2)}" y="${f1(y-h/2)}" width="${f1(w)}" height="${h}" rx="${h/2}" fill="${o.bg||'#fff'}"/>`+aT(x,y+fs*.36,t,{fs,mw:w-14,f:o.f||'#1f2633',fw:900})};
function tFact(fx,by,label,value,side){const v=String(value||'').trim(),k=tFactKind(v),ac=TONEC[ATONE]||TONEC.steady;let vis='';const s=v.replace(/−/g,'-');
 if(k=='ring'){const n=Math.max(2,Math.min(100,parseFloat(s.replace('~',''))||0)),r=31,C=2*Math.PI*r,L=C*n/100,cy=by-58;
  vis=`<circle cx="${fx}" cy="${cy+5}" r="${r}" fill="none" stroke="${tDk(ac,.45)}" stroke-width="14"/><circle cx="${fx}" cy="${cy}" r="${r}" fill="none" stroke="#e8ecf2" stroke-width="14"/>`+
   `<circle cx="${fx}" cy="${cy}" r="${r}" fill="none" stroke="${ac}" stroke-width="14" stroke-linecap="${n>=99?'butt':'round'}" stroke-dasharray="${f1(L)} ${f1(C)}" transform="rotate(-90 ${fx} ${cy})" class="tdraw" style="--l:${f1(L)}"/>`+
   tBall(fx,cy,24,'#ffffff')+aT(fx,cy+6,v,{fs:16,mw:40,f:'#1f2633',fw:900})}
 else if(k=='arrow'){const dn=/^-/.test(s),c=dn?'#ff5a5f':'#35c27a',sh=(dx,dy,f)=>`<path transform="translate(${fx+dx} ${by+dy})" d="${dn?'M0 -4L34 -42H14V-96H-14V-42H-34z':'M0 -96L34 -58H14V-4H-14V-58H-34z'}" fill="${f}"/>`;
  vis=sh(6,-4,tDk(c,.4))+sh(0,0,tg('v',c))+`<path transform="translate(${fx} ${by})" d="${dn?'M-12 -94V-50':'M-12 -58V-8'}" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>`+tPill(fx,by-(dn?70:36),v,{fs:15,mw:104})}
 else if(k=='coins'){const coin=(x,y,c)=>`<path d="M${x-17} ${y}v-6a17 5.6 0 0 0 34 0v6a17 5.6 0 0 1 -34 0z" fill="${tg('c',tDk(c,.12))}"/><ellipse cx="${x}" cy="${y-6}" rx="17" ry="5.6" fill="${tg('v',tL(c,.15))}"/>`;let st='';
  for(let i=0;i<5;i++)st+=coin(fx-18,by-2-i*7,'#f2b632');for(let i=0;i<3;i++)st+=coin(fx+18,by-2-i*7,'#f2b632');
  vis=tSh(fx,by,44)+st+`<path d="M${fx-6} ${by-56}q-10 -10 -2 -16" stroke="#c9ced8" stroke-width="1.6" fill="none"/>`+tPill(fx,by-70,v,{fs:16,mw:110})}
 else if(k=='cal'){const m=s.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?/i),mon=m?m[1].toUpperCase():'YEAR',day=(m?s.replace(m[0],''):s).replace(/^[\s,]+|[\s,]+$/g,'')||mon;
  vis=tSh(fx+5,by,40)+tBox(fx,by,68,66,10,'#f7f4ee',`<rect x="${fx-34}" y="${by-66}" width="68" height="17" fill="${tg('v','#e0484d')}"/>`+aT(fx,by-54,mon,{fs:10,f:'#fff',fw:900,ls:'.1em'})+aT(fx,by-20,day,{fs:22,mw:58,f:'#1f2633',fw:900}))+
   [fx-18,fx+18].map(x=>`<rect x="${x-2.5}" y="${by-73}" width="5" height="12" rx="2.5" fill="${tg('c','#9aa3b2')}"/>`).join('')}
 else if(k=='time'){const sand='#f2b632',fr='#8a5a36';vis=tSh(fx,by,34)+tBox(fx,by,56,7,8,fr)+tBox(fx,by-80,56,7,8,fr)+`<path d="M${fx-20} ${by-80}Q${fx-20} ${by-52} ${fx-2} ${by-43}Q${fx-20} ${by-34} ${fx-20} ${by-7}H${fx+20}Q${fx+20} ${by-34} ${fx+2} ${by-43}Q${fx+20} ${by-52} ${fx+20} ${by-80}z" fill="#dff1ff" fill-opacity=".55" stroke="#fff" stroke-opacity=".7"/>`+
   `<path d="M${fx-12} ${by-62}H${fx+12}L${fx} ${by-45}z" fill="${sand}"/><path d="M${fx-17} ${by-8}Q${fx} ${by-30} ${fx+17} ${by-8}z" fill="${sand}"/><path d="M${fx} ${by-45}V${by-20}" stroke="${sand}" stroke-width="1.6"/>`+tPill(fx,by-100,v,{fs:14,mw:110})}
 else if(k=='num'){const m=s.match(/^(~?[\d.,–-]+\+?)\s*(.*)$/)||[0,v,''],num=m[1],unit=m[2],fs=aFs(num,40,100);
  const ny=unit?by-30:by-12;vis=`<g aria-hidden="true" class="bgtx">${[4,3,2,1].map(i=>aT(fx+i*1.4,ny+i*1.2,num,{fs,f:tDk(ac,.5),fw:900})).join('')}</g>`+aT(fx,ny,num,{fs,f:ac,fw:900})+(unit?aT(fx,by-6,unit,{fs:12,mw:96,f:'#fff',fw:800}):'')}
 else{const words=v.split(/\s+/),l1=[],l2=[];for(const w of words)((l1.join(' ')+' '+w).trim().length<=11&&!l2.length?l1:l2).push(w);const ls=[l1.join(' '),l2.join(' ')].filter(Boolean),w=Math.min(104,Math.max(...ls.map(t=>aW(t,14)))+26),h=ls.length>1?50:34,y0=by-30-h;
  vis=tSh(fx,by,30)+`<rect x="${fx-w/2+5}" y="${y0+5}" width="${w}" height="${h}" rx="14" fill="#000" opacity=".25"/><path d="M${fx-8} ${y0+h-2}L${fx-14} ${by-14}L${fx+8} ${y0+h-2}z" fill="#fff"/><rect x="${fx-w/2}" y="${y0}" width="${w}" height="${h}" rx="14" fill="${tg('v','#ffffff')}"/>`+
   ls.map((t,i)=>aT(fx,y0+(ls.length>1?21+i*17:22),t,{fs:14,mw:w-16,f:'#1f2633',fw:900})).join('')}
 const ped=tCyl(fx,by+16,48,16,'#3b4458')+`<path d="M${fx-48} ${by}A48 13.4 0 0 1 ${fx+48} ${by}" stroke="${ac}" stroke-width="2.4" fill="none" opacity=".9"/>`;
 return ped+`<g class="tpop" style="--d:.25s">${vis}</g>`+(label?`<g class="lb">${aT(fx,by+11,label,{fs:10.5,mw:88,f:'#fff',fw:800})}</g>`:'')}

/* part labels go on top of every part, and step aside so no two touch */
function tLabs(L){const placed=[];return L.map(({t,x,y})=>{const w=Math.min(150,aW(t,9.5)+16);let cx=Math.max(w/2+4,Math.min(356-w/2,x)),cy=Math.max(14,y);
 for(let k=0;k<8;k++){const hit=placed.find(b=>Math.abs(b.x-cx)<(b.w+w)/2+3&&Math.abs(b.y-cy)<19);if(!hit)break;if(hit.y-20>=12)cy=hit.y-20;else cx=hit.x+(hit.x<180?1:-1)*((hit.w+w)/2+4)}
 placed.push({x:cx,y:cy,w});return kLab(t,cx,cy)}).join('')}
/* ---- News: a 3D toy diorama of the story's place and people, with its key fact on a pedestal beside it ---- */
const TWATER={ship:1};
SC.toon=o=>{TGR=new Map();TM=o.k=='mkt'?'m':'';try{return (o.bare&&TBARE[o.k]?TBARE[o.k]:TOON[o.k]||TOON.news)(o)+''}finally{TM=''}};
/* behind a full-story section the page writes its own figures, so the scene stays calm: no numbers, labels or pills of its own */
const TBARE={world:o=>tBoard(o.base=='strait'?'#2f78ad':'#3d86b0')+`<g opacity=".9">${tLand([[.02,.06],[.3,.03],[.36,.4],[.2,.9],[.04,.7]],'#7fae63')+tLand([[.52,.1],[.98,.06],[.96,.5],[.72,.94],[.48,.6]],'#8fbf6a')}</g>`+tDefs(),
 mkt:o=>tClayRoom()+`<g transform="translate(250 146)">${tSh(0,4,40,.25)}<g class="tpop">${tGold(-16,0)+tGold(16,0)+tGold(0,-11)}</g></g>`+tDefs()};
const TOON={};
TOON.news=o=>{const tn=ATONE,sk=kSky(o.sky,tn),S=KSKY[sk]||KSKY.day,sn=sk=='snow',right=!o.left,cx=o.bare?180:right?132:228,fx=right?298:62,st=KSET[o.set]||KSET.plain,h0=st.h||150;
 const sky=`<rect y="-60" width="360" height="260" fill="url(#aKtsky)"/>${S.back?S.back():''}<ellipse cx="${cx}" cy="118" rx="170" ry="96" fill="url(#aGl)" opacity=".55"/>`;
 const back=(TBACK[o.set]||(()=>''))(cx,sn);
 let P=(Array.isArray(o.parts)?o.parts:[]).filter(q=>q&&(TP[q.p]||KP[q.p])).slice(0,8).map((q,i)=>{const z=Math.max(.35,Math.min(2.2,+q.z||1)),x=+q.x||180,y=+q.y||h0;
  let X=cx+(x-180)*.6,Y,Z=z*(PEOPLE.has(q.p)?.8:.74);
  if(TWATER[q.p]&&(o.set=='coast'||o.set=='sea')){Y=o.set=='sea'?150:137;X=cx-60+(x-180)*.2}
  else if(o.set=='space'){X=cx+(x-180)*.68;Y=30+y*.78;Z=z*.95}
  else if(y<h0-4&&!PEOPLE.has(q.p))Y=Math.max(30,22+y*.62);
  else{const t=Math.max(0,Math.min(1,(y-h0)/Math.max(20,200-h0)));Y=140+t*42}
  if(PEOPLE.has(q.p)||q.p=='flag')X=Math.max(cx-104,Math.min(cx+104,X));
  return {...q,i,X,Y,Z}});
 /* a handshake: the two hands meet in the middle */
 const a=P.find(q=>q.pose=='shakeR'),b=P.find(q=>q.pose=='shakeL');if(a&&b){const m=(a.X+b.X)/2,zz=Math.min(a.Z,b.Z);a.Z=b.Z=zz;a.X=m-32*zz;b.X=m+32*zz;a.Y=b.Y=Math.max(a.Y,b.Y);a.gx=1;b.gx=-1}
 for(const q of P)if(PEOPLE.has(q.p)&&q.gx==null)q.gx=q.X<cx-10?1:q.X>cx+10?-1:0;
 const LB=[],body=P.sort((m,n)=>m.Y-n.Y||m.i-n.i).map((q,k)=>{const d=TP[q.p]||KP[q.p];let s='';try{s=d[1]({...q,sn,c:q.c})}catch(e){s=''}
  const hh=d[0]||40;if(q.l)LB.push({t:q.l,x:q.X,y:q.Y-hh*q.Z-10});return `<g transform="translate(${f1(q.X)} ${f1(q.Y)}) scale(${f1(q.Z*100)/100})"><g class="tpop" style="--d:${(.05+k*.06).toFixed(2)}s">${PEOPLE.has(q.p)?`<g class="tbob">${s}</g>`:s}</g></g>`}).join('')+tLabs(LB);
 const f=o.fact||[],fact=f[1]&&!o.bare?tFact(fx,170,f[0],f[1]):'';
 const stage=o.set=='space'?'':tStage(o,cx,sn);return `<defs>${KG('tsky',tL(S.a,.08),S.b)}</defs>`+sky+back+stage+body+fact+(S.front?S.front():'')+tDefs()};
const PEOPLE=new Set(['leader','person','rescuer','child','crowd','queue']);


/* ---- Markets: soft clay toys on a table in a pastel studio, sized by the day's real numbers ---- */
const TCLAY={grim:['#e6e2de','#bdb6b0','#d2cbc4'],tense:['#f9dfd2','#e4a690','#f1c6b2'],steady:['#d9e8f7','#a6bedb','#c6d8ee'],hopeful:['#fde8c6','#eec48d','#f7d8aa'],upbeat:['#d6f2e4','#9bd6b9','#c0e7d2']};
const tClayRoom=()=>{const c=TCLAY[ATONE]||TCLAY.steady;return `<defs>${KG('twall',c[0],c[1])}</defs><rect y="-60" width="360" height="260" fill="url(#aKtwall)"/><ellipse cx="180" cy="60" rx="210" ry="90" fill="#fff" opacity=".25"/>`+
 `<path d="M0 146H360V200H0z" fill="${tg('v',c[2])}"/><path d="M0 146.5H360" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`};
const tSgn=v=>{const t=String(v||'').replace(/−/g,'-');const n=parseFloat(t.replace(/[^\d.+-]/g,''));return isNaN(n)?0:n};
const tArrow=(x,by,h,w,dn,c)=>{const hw=w/2,hd=Math.min(h*.5,w*.72),sw=w*.22,d=dn?`M0 0L${f1(hw)} ${f1(-hd)}H${f1(sw)}V${f1(-h)}H${f1(-sw)}V${f1(-hd)}H${f1(-hw)}z`:`M0 ${f1(-h)}L${f1(hw)} ${f1(-h+hd)}H${f1(sw)}V0H${f1(-sw)}V${f1(-h+hd)}H${f1(-hw)}z`;
 return `<path transform="translate(${f1(x+5)} ${f1(by-3)})" d="${d}" fill="${tDk(c,.3)}"/><path transform="translate(${f1(x)} ${f1(by)})" d="${d}" fill="${tg('v',c)}"/><path transform="translate(${f1(x)} ${f1(by)})" d="M${f1(-sw*.4)} ${dn?f1(-h+4):f1(-h+hd+4)}V${dn?f1(-hd-2):'-4'}" stroke="#fff" stroke-opacity=".4" stroke-width="2.4" stroke-linecap="round"/>`};
const tDirC=n=>Math.abs(n)<.005?'#9aa3b2':n<0?'#ef5b5b':'#34b97a';
/* a clay price card on a little stand: the key number, coloured by its direction */
const tCard=(x,by,label,value)=>{const n=tSgn(value),sg=/^[+−-]/.test(String(value).trim()),c=sg?tDirC(n):'#2a2f3a',w=Math.max(80,Math.min(116,aW(String(value),18)+28));
 return tSh(x,by+2,w*.45,.2)+`<path d="M${x-10} ${by}L${x} ${by-14}L${x+10} ${by}z" fill="${tg('v','#c9a27a')}"/>`+`<rect x="${f1(x-w/2+4)}" y="${by-70}" width="${f1(w)}" height="56" rx="14" fill="#000" opacity=".12"/><rect x="${f1(x-w/2)}" y="${by-74}" width="${f1(w)}" height="56" rx="14" fill="${tg('v','#fbf8f2')}"/>`+
  aT(x,by-42,value,{fs:18,mw:w-16,f:c,fw:900})+`<g class="lb">${aT(x,by-26,label,{fs:9.5,mw:w-14,f:'#5a6170',fw:800})}</g>`};
const tBarrel=(x,by,c)=>tCyl(x,by,17,40,c||'#2f6aa6')+`<path d="M${x-17} ${by-13}a17 4.8 0 0 0 34 0M${x-17} ${by-27}a17 4.8 0 0 0 34 0" stroke="${tDk(c||'#2f6aa6',.3)}" stroke-width="2" fill="none"/>`;
const tGold=(x,by,c)=>{c=c||'#f2b632';return `<path d="M${x-15} ${by}L${x-11} ${by-8}H${x+11}L${x+15} ${by}z" fill="${tg('v',c)}"/><path d="M${x-11} ${by-8}L${x-6} ${by-11}H${x+15}L${x+11} ${by-8}z" fill="${tL(c,.3)}"/><path d="M${x+15} ${by}L${x+20} ${by-3}L${x+15} ${by-11}L${x+11} ${by-8}z" fill="${tDk(c,.28)}"/>`};
TOON.mkt=o=>{const base=o.base||'',F=o.facts||[];let body='',card=true;
 if(base=='market'&&Array.isArray(o.tick)&&o.tick.length){card=false;
  const T=o.tick.slice(0,5).map(([l,v])=>({l,v:String(v),n:tSgn(v)})),mx=Math.max(.01,...T.map(t=>Math.abs(t.n))),N=T.length,step=Math.min(78,330/N),x0=180-step*(N-1)/2;
  body=T.map((t,i)=>{const x=x0+i*step,flat=Math.abs(t.n)<.005,dn=t.n<0,h=34+56*Math.abs(t.n)/mx,w=Math.min(44,step*.6),c=tDirC(t.n),by=170;
   const shape=flat?tBox(x,by,w+4,12,7,c):tArrow(x,by,h,w,dn,c);
   return tSh(x+3,by+1,w*.62,.16)+`<g class="tpop" style="--d:${(.08+i*.09).toFixed(2)}s">${shape}</g>`+tPill(x,flat?by-34:by-h-15,t.v,{fs:12,mw:step-4})+`<g class="lb">${aT(x,by+19,t.l,{fs:10.5,mw:step-6,f:'#2a2f3a',fw:800})}</g>`}).join('')}
 else if(base=='oil'){const dn=o.dir=='down',up=o.dir=='up';
  body=tSh(120,172,62,.18)+`<g class="tpop">${tBarrel(96,174)+tBarrel(144,174,'#25578c')+tBarrel(120,134,'#3a77b5')}</g>`+(o.flag?`<path d="M110 60V96" stroke="#9aa3b2" stroke-width="2"/><g transform="translate(111 60)">${aFlag(o.flag,0,0,24)}</g>`:'')+
   `<path d="M150 104Q176 90 196 96" stroke="#8a6a48" stroke-width="1.6" fill="none"/>`+tPill(214,98,o.price||((F[0]||[])[1])||'',{fs:15,mw:110})+
   (dn||up?`<g class="tpop" style="--d:.4s">${tArrow(296,170,dn?70:78,40,dn,dn?'#ef5b5b':'#34b97a')}</g>`:`<g class="tpop" style="--d:.4s">${tBox(296,166,62,10,8,'#9aa3b2')}</g>`+`<g class="lb">${aT(296,186,'about level',{fs:10,f:'#2a2f3a',fw:800})}</g>`);card=!(dn||up)?false:true;if(dn||up)card=false}
 else if(base=='piles'){card=false;const it=(o.items||[]).slice(0,3),mx=Math.max(1,...it.map(x=>+x[1]||0)),N=it.length,step=N>2?100:130,x0=180-step*(N-1)/2;
  body=it.map((x,i)=>{const X=x0+i*step,n=Math.max(1,Math.round((+x[1]||0)/mx*7));let g='';for(let k=0;k<n;k++)g+=tGold(X-16,168-k*10,x[2])+tGold(X+16,168-k*10,x[2]);
   return tSh(X,170,40,.16)+`<g class="tpop" style="--d:${(.1+i*.12).toFixed(2)}s">${g}</g>`+(x[3]?tPill(X,168-n*10-16,x[3],{fs:13,mw:step-8}):'')+`<g class="lb">${aT(X,188,x[0],{fs:10.5,mw:step-10,f:'#2a2f3a',fw:800})}</g>`}).join('')}
 else if(base=='dial'){card=false;const lab=typeof o.g=='string'?o.g:'',n=typeof o.v=='number'?o.v:+((String(o.v||'').match(/-?\d+(?:\.\d+)?/)||[])[0]),vix=/vix/i.test(lab+' '+o.v),lo=o.min??(vix?10:0),hi=o.max??(vix?45:100),g=Math.max(0,Math.min(1,typeof o.g=='number'?o.g:!isNaN(n)?(n-lo)/(hi-lo):.5)),cx=180,cy=150,R=78;
  const seg=(a0,a1,c)=>{const p=a=>[cx-Math.cos(a*Math.PI)*R,cy-Math.sin(a*Math.PI)*R].map(f1).join(' ');return `<path d="M${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}" stroke="${tDk(c,.25)}" stroke-width="26" fill="none" transform="translate(4 4)"/><path d="M${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}" stroke="${c}" stroke-width="26" fill="none"/>`};
  const a=g*Math.PI,nx=cx-Math.cos(a)*R*.86,ny=cy-Math.sin(a)*R*.86;
  body=tSh(cx,cy+18,100,.16)+seg(0,.34,'#5cc58a')+seg(.34,.66,'#f2c14e')+seg(.66,1,'#ef6b5b')+`<g class="tpop" style="--d:.3s"><path d="M${cx-7} ${cy}L${f1(nx)} ${f1(ny)}L${cx+7} ${cy}z" fill="${tg('v','#3a4150')}"/>${tBall(cx,cy,12,'#3a4150')}</g>`+
   tPill(cx,cy+28,(lab&&!String(o.v).includes(lab)?lab+' ':'')+(o.v??''),{fs:16,mw:150})+`<g class="lb">${aT(cx-R-6,cy+24,'calm',{fs:10,f:'#2a2f3a',fw:800})}${aT(cx+R+6,cy+24,'fear',{fs:10,f:'#2a2f3a',fw:800})}</g>`}
 else if(base=='bond'){const dn=tSgn(o.to)<tSgn(o.from);
  body=`<g class="tpop" transform="rotate(-6 110 140)">${tBox(110,170,120,80,6,'#f6f0e2',`<rect x="56" y="96" width="108" height="68" rx="3" fill="none" stroke="#c9a46b" stroke-width="2"/>`+aT(110,116,'US TREASURY',{fs:10,f:'#6b5530',fw:900,ls:'.08em'})+aT(110,136,o.l||'10-YEAR NOTE',{fs:9,f:'#8a7550',fw:800})+`<circle cx="110" cy="152" r="7" fill="#d9a84a"/>`)}</g>`+
   tPill(250,62,o.from||'',{fs:13,mw:90,bg:'#ecebe7',f:'#8a8f99'})+`<g class="tpop" style="--d:.35s">${tArrow(250,150,58,34,dn,dn?'#ef5b5b':'#34b97a')}</g>`+tPill(300,128,o.to||'',{fs:17,mw:96});card=false}
 else if(base=='bank'){const fl=(o.flags||[]).slice(0,3),N=Math.max(1,fl.length),step=N>2?108:140,x0=180-step*(N-1)/2;
  body=(fl.length?fl:['us']).map((f,i)=>{const X=x0+i*step;return `<g transform="translate(${X} 172) scale(.82)"><g class="tpop" style="--d:${(.08+i*.1).toFixed(2)}s">${tCls({},0)}</g></g><g transform="translate(${X-11} 74)">${aFlag(f,0,0,22)}</g>`+(o.ls&&o.ls[i]?`<g class="lb">${aT(X,190,o.ls[i],{fs:11,f:'#2a2f3a',fw:900})}</g>`:'')}).join('')+(o.tag?tPill(180,40,o.tag,{fs:12,mw:220}):'');card=false}
 else if(base=='factory'){body=`<g transform="translate(110 172) scale(1.35)"><g class="tpop">${TP.factory[1]({})}</g></g>`+(o.flag?`<g transform="translate(160 70)">${aFlag(o.flag,0,0,26)}</g>`:'')+`<g class="tpop" style="--d:.35s">${tArrow(250,170,80,42,false,'#34b97a')}</g>`+tPill(250,76,o.gl||((F[0]||[])[1])||'',{fs:14,mw:110})+(o.tag?`<g class="lb">${aT(250,188,o.tag,{fs:10,mw:150,f:'#2a2f3a',fw:800})}</g>`:'');card=false}
 else if(base=='chip'){const v=o.l||'',n=tSgn(v),hasN=/[+−-]\s*\d/.test(v);
  body=`<g transform="translate(118 172) scale(1.7)"><g class="tpop">${TP.chip[1]({l:hasN?'CHIPS':(o.l||'AI')})}</g></g>`+(o.flag?`<g transform="translate(64 70)">${aFlag(o.flag,0,0,24)}</g>`:'');
  if(Array.isArray(o.cal)&&o.cal.length){card=false;body+=o.cal.slice(0,2).map(([d,nm],i)=>{const X=244+i*72;return `<g class="tpop" style="--d:${(.3+i*.12).toFixed(2)}s">${tBox(X,170,58,58,8,'#fbf8f2',`<rect x="${X-29}" y="112" width="58" height="15" fill="${tg('v','#e0484d')}"/>`+aT(X,123,d,{fs:9.5,f:'#fff',fw:900,ls:'.08em'})+aT(X,152,nm,{fs:12,mw:50,f:'#1f2633',fw:900}))}</g>`}).join('')}
  else if(hasN){card=false;body+=`<g class="tpop" style="--d:.35s">${tArrow(270,172,84,46,n<0,tDirC(n))}</g>`+tPill(270,72,v,{fs:14,mw:120})}}
 else if(base=='kit'){const P=(o.parts||[]).filter(q=>q&&(TP[q.p]||KP[q.p])).slice(0,6).map((q,i)=>({...q,i,X:24+(+q.x||180)*.62,Y:150+Math.max(0,Math.min(1,((+q.y||170)-140)/60))*32,Z:Math.max(.35,Math.min(1.8,(+q.z||1)*.78))}));
  const LB=[];body=P.sort((a,b)=>a.Y-b.Y||a.i-b.i).map((q,k)=>{const d=TP[q.p]||KP[q.p];let sv='';try{sv=d[1]({...q,md:tMood()})}catch(e){}if(q.l)LB.push({t:q.l,x:q.X,y:q.Y-(d[0]||40)*q.Z-10});return `<g transform="translate(${f1(q.X)} ${f1(q.Y)}) scale(${f1(q.Z*100)/100})"><g class="tpop" style="--d:${(.05+k*.07).toFixed(2)}s">${sv}</g></g>`}).join('')+tLabs(LB)}
 else body=`<g transform="translate(120 172) scale(1.6)"><g class="tpop">${TP.chip[1]({l:'$'})}</g></g>`;
 const f=F.find(x=>x&&/\d/.test(x[1]))||F[0];
 const fc=card&&f&&!o.bare?`<g class="tpop" style="--d:.3s">${tCard(298,176,f[0],f[1])}</g>`:'';
 return tClayRoom()+body+fc+tDefs()};


/* ---- World now: a painted model on a wooden board in a study, like a museum table map ---- */
const tBoard=(sea)=>`<defs>${KG('tstudy','#1d3a44','#0c1a22')}</defs><rect y="-60" width="360" height="260" fill="url(#aKtstudy)"/><ellipse cx="180" cy="40" rx="190" ry="80" fill="#ffd9a0" opacity=".14"/>`+
 `<ellipse cx="180" cy="196" rx="186" ry="16" fill="#000" opacity=".35"/><path d="M8 176H352V190Q180 198 8 190z" fill="${tg('v','#8a5a36')}"/><path d="M40 96H320L352 176H8z" fill="${tg('v',sea||'#3d86b0')}"/><path d="M40 96H320L352 176H8z" fill="none" stroke="#c9945d" stroke-width="3"/>`+
 `<g stroke="#fff" stroke-opacity=".12" fill="none">${[.25,.5,.75].map(v=>`<path d="M${f1(40-32*v)} ${f1(96+80*v)}H${f1(320+32*v)}"/>`).join('')}${[.2,.4,.6,.8].map(u=>`<path d="M${f1(40+280*u)} 96L${f1(8+344*u)} 176"/>`).join('')}</g>`;
const tUV=(u,v)=>[40-32*v+(280+64*v)*u,96+80*v,.72+.34*v];
const tLand=(pts,c)=>`<path d="${pts.map(([u,v],i)=>{const [x,y]=tUV(u,v);return (i?'L':'M')+f1(x)+' '+f1(y)}).join('')}z" fill="${c||'#8fbf6a'}" stroke="${tDk(c||'#8fbf6a',.3)}" stroke-width="1.4" stroke-linejoin="round"/>`;
const tDerrick=(c)=>`<path d="M-12 0L0 -54L12 0" stroke="${c||'#4a5262'}" stroke-width="3.4" fill="none"/><path d="M-8 -16H8M-5 -32H5" stroke="${c||'#4a5262'}" stroke-width="2.4"/>`+tBox(0,0,26,6,6,'#6b4a2e')+`<path d="M0 -54L16 -46" stroke="#e8c25a" stroke-width="3" stroke-linecap="round"/>`;
const tTanker=(s)=>`<g transform="scale(${s||1})"><path d="M-16 -4H16L12 2H-12z" fill="#c23b3b"/><path d="M-16 -8H16V-4H-16z" fill="#2c3b55"/>${tBox(11,-8,6,6,3,'#f3f1ea')}</g>`;
TOON.world=o=>{const base=o.base||'',v=o.v||{},F=o.facts||[];let body='',sea='#3d86b0';
 if(base=='bubbles'||v.k=='hbars'){const it=(o.items&&o.items.length?o.items.map(x=>({l:x[0],v:+x[1],f:x[2]})):(v.items||[]).map(x=>({l:x.l,v:+x.v,f:AFL[String(x.l).toLowerCase()]||''}))).slice(0,6),mx=Math.max(1,...it.map(x=>x.v||0)),N=it.length;
  body=it.map((x,i)=>{const u=N>1?.08+.84*i/(N-1):.5,vv=i%2?.62:.42,[X,Y,sc]=tUV(u,vv),h=12+92*(x.v/mx);const lab=String(x.l).replace('United States','US').replace('United Kingdom','UK');
   return {Y,s:`<g transform="translate(${f1(X)} ${f1(Y)}) scale(${f1(sc*100)/100})">${tSh(4,0,16,.3)}<g class="tpop" style="--d:${(.08+i*.08).toFixed(2)}s">${tBox(0,0,22,h,9,i?'#cfd6e2':'#ffc861')}${x.f?`<g transform="translate(-9 ${f1(-h-22)})">${aFlag(x.f,0,0,18)}</g><path d="M-9 ${f1(-h-22)}V${f1(-h-6)}" stroke="#d7dbe3" stroke-width="1.4"/>`:''}</g></g>`+
    `<g class="lb">${aT(X,Y+14,lab,{fs:9.5,mw:52,f:'#fff',fw:800})}</g>`+aT(X+4*sc,Y-h*sc-(x.f?34:12)*sc,`${v.pre||'$'}${x.v}${v.unit||'T'}`,{fs:10,f:'#fff',fw:900})}}).sort((a,b)=>a.Y-b.Y).map(z=>z.s).join('');
  body=`<g opacity=".9">${tLand([[.02,.05],[.3,.02],[.36,.4],[.2,.9],[.04,.7]],'#7fae63')+tLand([[.5,.08],[.98,.04],[.96,.5],[.7,.96],[.46,.6]],'#8fbf6a')}</g>`+body}
 else if(base=='oil'){const it=(v.items||[]).slice(0,4),mx=Math.max(1,...it.map(x=>+x.v||0));const FL=[[/russia/,'ru'],[/saudi/,'sa'],[/iran/,'ir'],[/iraq/,'iq'],[/canada/,'ca'],[/china/,'cn'],[/\b(us|usa|u\.s\.|united states|america)\b/,'us']];
  body=tLand([[.02,.08],[.98,.06],[.98,.96],[.02,.94]],'#c9a66b')+it.map((x,i)=>{const u=it.length>1?.16+.68*i/(it.length-1):.5,[X,Y,sc]=tUV(u,.55),k=.55+.75*(+x.v||0)/mx,f=(FL.find(([r])=>r.test(String(x.l).toLowerCase()))||[])[1];
   return `<g transform="translate(${f1(X)} ${f1(Y)}) scale(${f1(sc*k*100)/100})"><g class="tpop" style="--d:${(.1+i*.1).toFixed(2)}s">${tSh(0,0,18,.3)+tDerrick(x.hi?'#ffb547':'#4a5262')}</g></g>`+(f?`<g transform="translate(${f1(X-9)} ${f1(Y-58*sc*k-20)})">${aFlag(f,0,0,18)}</g>`:'')+
    tPill(X,Y+18,`${x.v}M`,{fs:11,mw:70})+`<g class="lb">${aT(X,Y-58*sc*k-28,String(x.l),{fs:9.5,mw:80,f:'#fff',fw:800})}</g>`}).join('')+aT(180,22,v.cap||'Crude oil, million barrels a day',{fs:10,mw:260,f:'#fff',fw:800,op:.85})}
 else if(base=='council'){const P=(o.flags||['us','cn','ru','gb','fr']).slice(0,5),n=15,[cx,cy]=[180,140];
  body=`<ellipse cx="${cx}" cy="${cy+4}" rx="118" ry="34" fill="#000" opacity=".3"/><ellipse cx="${cx}" cy="${cy}" rx="112" ry="30" fill="none" stroke="${tg('v','#e8e1d0')}" stroke-width="18"/><ellipse cx="${cx}" cy="${cy}" rx="60" ry="14" fill="#2f6fb0" opacity=".55"/>`+
   Array.from({length:n},(_,i)=>{const a=Math.PI*2*i/n-Math.PI/2,x=cx+Math.cos(a)*112,y=cy+Math.sin(a)*30,big=i%3==0&&i/3<5,f=big?P[i/3]:null;return {y,s:big?`<g transform="translate(${f1(x)} ${f1(y)})"><g class="tpop" style="--d:${(.1+i*.04).toFixed(2)}s">${tBall(0,-6,8,'#ffc861')}<path d="M0 -12V-34" stroke="#d7dbe3" stroke-width="1.6"/><g transform="translate(0 -34)">${aFlag(f,0,0,20)}</g></g></g>`:`<g transform="translate(${f1(x)} ${f1(y)})">${tBall(0,-4,5.5,'#8a94a6')}</g>`}}).sort((a,b)=>a.y-b.y).map(z=>z.s).join('')+
   `<g class="tpop" style="--d:.7s" transform="rotate(-8 ${cx} ${cy-8})"><rect x="${cx-40}" y="${cy-22}" width="80" height="28" rx="6" fill="none" stroke="#e2483d" stroke-width="3.4"/>${aT(cx,cy-1,o.stamp||'VETO',{fs:18,f:'#e2483d',fw:900,ls:'.12em'})}</g>`+`<g class="lb">${aT(cx,186,'5 gold seats can veto, 10 grey seats rotate',{fs:10,mw:300,f:'#fff',fw:800})}</g>`;
  return `<defs>${KG('tstudy','#1d3a44','#0c1a22')}</defs><rect y="-60" width="360" height="260" fill="url(#aKtstudy)"/><ellipse cx="180" cy="60" rx="190" ry="80" fill="#ffd9a0" opacity=".14"/>`+body+tDefs()}
 else if(base=='strait'){sea='#2f78ad';const land='#d8b77c';
  body=tLand([[.0,.0],[1,.0],[1,.34],[.72,.46],[.58,.36],[.46,.42],[.3,.3],[0,.36]],land)+tLand([[0,1],[0,.62],[.34,.6],[.5,.72],[.6,.56],[.7,.66],[.62,.8],[1,.74],[1,1]],tDk(land,.06))+
   `<g class="lb">${aT(...tUV(.2,.18).slice(0,2),'IRAN',{fs:11,f:'#5a4426',fw:900,ls:'.12em'})}${aT(...tUV(.22,.86).slice(0,2),'ARABIA',{fs:11,f:'#5a4426',fw:900,ls:'.12em'})}</g>`+
   [[.3,.48],[.46,.53],[.62,.6],[.78,.58]].map(([u,vv],i)=>{const [X,Y,sc]=tUV(u,vv);return `<g transform="translate(${f1(X)} ${f1(Y)})"><g class="tpop" style="--d:${(.1+i*.1).toFixed(2)}s">${tTanker(sc*1.1)}</g></g>`}).join('')+
   `<path d="${[[.12,.5],[.3,.48],[.46,.53],[.62,.6],[.78,.58],[.95,.5]].map(([u,vv],i)=>{const [X,Y]=tUV(u,vv);return (i?'L':'M')+f1(X)+' '+f1(Y)}).join('')}" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-dasharray="4 5" fill="none"/>`+
   `<g transform="translate(${f1(tUV(.56,.47)[0])} ${f1(tUV(.56,.47)[1])})">${TP.pin[1]({c:'#e2483d'})}</g>`+tPill(tUV(.56,.47)[0],52,o.share||((F[1]||[])[1]?`${F[1][1]} of world oil`:''),{fs:13,mw:180})}
 else if(base=='levers'){const it=(v.items&&v.items.length?v.items:(o.ls||['Trade','Energy','Tech','Money']).map(l=>({l}))).slice(0,4);
  body=it.map((x,i)=>{const u=.14+.24*i,[X,Y]=tUV(u,.62),up=i%2==0,ang=up?-28:28;
   return `<g transform="translate(${f1(X)} ${f1(Y)})">${tSh(0,4,22,.35)}${tBox(0,4,40,10,10,'#3a4150')}<g class="tpop" style="--d:${(.1+i*.1).toFixed(2)}s"><g transform="rotate(${ang} 0 -6)"><rect x="-2.6" y="-56" width="5.2" height="52" rx="2.6" fill="${tg('c','#cfd4dc')}"/>${tBall(0,-58,9,['#ffb547','#ef6b5b','#4aa8ff','#37c98a'][i])}</g></g></g>`+
    `<g class="lb">${aT(X,Y+24,x.l,{fs:11,mw:76,f:'#fff',fw:900})}</g>`+(x.v?tPill(X,Y-80,x.v,{fs:12,mw:76}):'')}).join('');sea='#2f4a5c'}
 else{const f=F[0];body=`<g transform="translate(180 150)">${tBall(0,-40,40,'#4aa8ff')}</g>`+(f?tPill(180,60,`${f[0]}: ${f[1]}`,{fs:13,mw:240}):'')}
 return tBoard(sea)+body+tDefs()};


/* ---- Lessons: a cartoon teacher at a real chalkboard that shows the lesson's own idea ---- */
const tCT=(x,y,t,fs,c,a,mw)=>aCT(x,y,t,mw?Math.min(fs,aFs(t,fs,mw)):fs,c,a);
const tChalkNum=(x,y,n,c)=>`<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${c}" stroke-width="1.8"/>`+tCT(x,y+4.6,String(n),13,c);
const tBoardBody=(o)=>{const v=o.v||{},k=v.k,Y=v.items||[],C='#f3efe2',Hi='#ffd166',X0=112,X1=336;let b='';const pop=(i,s)=>`<g class="tpop" style="--d:${(.25+i*.22).toFixed(2)}s">${s}</g>`;
 if(k=='steps'&&Y.length){const L=Y.slice(0,4),n=L.length,gap=n>3?27:32,y0=86-gap*(n-1)/2;
  b=L.map((t,i)=>{const y=y0+i*gap,last=i==n-1,c=last?Hi:C;return pop(i,tChalkNum(X0+14,y,i+1,c)+tCT(X0+30,y+5,String(t),last?15:14,c,'start',X1-X0-36)+(last?'':aChalk(`M${X0+14} ${f1(y+11)}V${f1(y+gap-11)}`,{c:'#cfd6d0',w:1.2})))}).join('')}
 else if((k=='bars'||k=='hbars')&&Y.length){const L=Y.slice(0,4),mx=Math.max(...L.map(x=>Math.abs(+x.v)||0),1),n=L.length,gap=Math.min(30,96/n),y0=(v.cap?58:46)+(n<3?10:0);
  if(v.cap)b+=tCT(224,40,v.cap,12,'#9fe3c0',0,220);
  b+=L.map((x,i)=>{const y=y0+i*gap,w=6+118*Math.abs(+x.v)/mx,c=x.hi?Hi:C,val=(v.pre||'')+(v.dec!=null&&typeof x.v=='number'?(+x.v).toFixed(v.dec):x.v)+(v.unit||'');
   return pop(i,tCT(X0+60,y+5,String(x.l),13,c,'end',64)+`<rect x="${X0+66}" y="${f1(y-7)}" width="${f1(w)}" height="13" rx="2" fill="${c}" opacity="${x.hi?.9:.55}"/>`+tCT(X0+72+w,y+5,val,14,c,'start',Math.max(30,X1-X0-80-w)))}).join('')}
 else if(k=='donut'&&Y.length){const L=Y.slice(0,4),tot=L.reduce((a,x)=>a+(+x.v||0),0)||1,cx=160,cy=94,r=34,cols=[Hi,'#9fe3c0','#ff9bb0','#9cc9ff'];let a0=-Math.PI/2;
  b=L.map((x,i)=>{const a1=a0+2*Math.PI*(+x.v||0)/tot,lg=a1-a0>Math.PI?1:0,P=a=>`${f1(cx+r*Math.cos(a))} ${f1(cy+r*Math.sin(a))}`,d=(+x.v||0)/tot>.999?`M${cx} ${cy-r}A${r} ${r} 0 1 1 ${cx-.01} ${cy-r}z`:`M${cx} ${cy}L${P(a0)}A${r} ${r} 0 ${lg} 1 ${P(a1)}z`;a0=a1;
   return pop(i,`<path d="${d}" fill="${cols[i]}" opacity=".75" stroke="#2b4a3c" stroke-width="1.5"/>`+tCT(212,62+i*22,`${Math.round(100*(+x.v||0)/tot)}% ${x.l}`,13,cols[i],'start',120))}).join('')+(v.cap?tCT(224,146,v.cap,11,'#cfd6d0',0,220):'')}
 else if(k=='quad'&&Y.length){const L=Y.slice(0,4),cw=108,ch=50;
  b=L.map((x,i)=>{const cx=X0+6+(i%2)*(cw+8),cy=34+Math.floor(i/2)*(ch+8),c=i==0?Hi:C;return pop(i,`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="5" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="${i==0?'0':'4 3'}"/>`+tCT(cx+cw/2,cy+20,`${x.l}${x.v&&!/^\d$/.test(x.v)?': '+x.v:''}`,14,c,0,cw-10)+tCT(cx+cw/2,cy+38,String(x.s||''),11,'#cfd6d0',0,cw-10))}).join('')}
 else{const t=String(o.take||o.cap||''),wd=t.split(/\s+/),L=[];let cur='';for(const x of wd){if(aW(cur+' '+x,16,'Caveat')>210&&cur){L.push(cur);cur=x}else cur=cur?cur+' '+x:x}if(cur)L.push(cur);
  b=L.slice(0,4).map((l,i)=>pop(i,tCT(224,60+i*24,l,16,i?C:Hi,0,220))).join('')}
 return b};
TOON.lesson=o=>{const h=hsh(String(o.id||o.take||'')),wall=['#2c4a6b','#5a3b5e','#2f5a4e','#6a4a2e','#3b3f6b'][h%5],su=['#c2553a','#2f6fb0','#3d8a5e','#7a4fa8','#d08a2a'][(h>>3)%5];
 const room=`<defs>${KG('tclass',tL(wall,.12),tDk(wall,.25))}</defs><rect y="-60" width="360" height="260" fill="url(#aKtclass)"/><ellipse cx="200" cy="20" rx="200" ry="70" fill="#fff4d6" opacity=".1"/><rect y="172" width="360" height="40" fill="${tg('v','#8a5a36')}"/><path d="M0 172H360" stroke="#5b3a22" stroke-width="2"/>`;
 const board=`<rect x="100" y="16" width="248" height="146" rx="6" fill="${tg('v','#a86f3e')}"/><rect x="106" y="22" width="236" height="134" rx="3" fill="#24443a"/><rect x="106" y="22" width="236" height="134" rx="3" fill="url(#aKtsmear)" opacity=".5"/><defs>${KG('tsmear','#3a5f52','#1d372f')}</defs>`+
  `<rect x="98" y="160" width="252" height="7" rx="2" fill="${tg('v','#8a5a36')}"/><rect x="290" y="155" width="22" height="6" rx="1.5" fill="#c9cdd6"/><rect x="318" y="156" width="12" height="4" rx="2" fill="#f3efe2"/><path d="M132 167L124 188M316 167L324 188" stroke="#6b4a2e" stroke-width="4" stroke-linecap="round"/>`;
 const body=o.bare?(typeof ilIcon=='function'&&true?`<g style="color:#ffd166">${ilIcon(({micro:'coin',game:'target',psych:'brain',pers:'chat',ethics:'scale',math:'target',cs:'server',ai:'chip',ml:'gear',philo:'book'})[o.tp]||'bulb',224,88,72)}</g>`:''):tBoardBody(o);
 const teach=`<g transform="translate(52 186) scale(1.02)">${tSh(0,0,26,.3)}<g class="tpop"><g class="tbob">${tPer({su,sk:h%5,hs:['short','long','bun','side','swept','bald'][(h>>5)%6],w:(h>>7)%2,p:'point',gx:1.6,md:o.md||'smile'})}</g></g></g>`;
 return room+board+body+teach+tDefs()};


/* ---- Poems: soft painted washes, a quiet figure seen from behind (never a likeness of the poet) ---- */
const tWob=(y0,amp,seed,top)=>{let d=`M-10 ${y0}`;for(let x=-10;x<=370;x+=20){const y=y0+amp*Math.sin((x+seed*37)/53)+amp*.5*Math.sin((x+seed*91)/23);d+=`L${x} ${f1(y)}`}return d+(top?'V-60H-10z':'V210H-10z')};
const tWash=(d,c,o)=>`<path d="${d}" fill="${c}" opacity="${o}"/><path d="${d}" fill="none" stroke="${tDk(c,.2)}" stroke-width="2.4" opacity="${(o*.5).toFixed(2)}" stroke-linejoin="round"/>`;
const tBlob=(x,y,r,c,o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#aKtpb${c.slice(1)})" opacity="${o}"/><defs><radialGradient id="aKtpb${c.slice(1)}"><stop offset="0" stop-color="${c}"/><stop offset=".7" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`;
/* a small figure from behind: sitting (s) or standing; scale 1 = about 46 tall */
const tSit=(c,hair,stand)=>stand?`<path d="M-9 0L-7 -24H7L9 0z" fill="${tDk(c,.25)}"/><path d="M-11 -22Q-12 -40 0 -42Q12 -40 11 -22z" fill="${c}"/><circle cx="0" cy="-48" r="7.5" fill="${hair}"/>`:
 `<path d="M-16 0Q-16 -8 -4 -8H12Q14 -2 12 0z" fill="${tDk(c,.25)}"/><path d="M-12 -4Q-14 -26 0 -28Q12 -26 10 -4z" fill="${c}"/><circle cx="-1" cy="-34" r="7.5" fill="${hair}"/>`;
const PAL={moon:['#1d2547','#3a3f78','#6b5a9a','#e9b872'],stars:['#141a38','#2c2f63','#56437e','#f2d98a'],heart:['#4a1f33','#8a3a54','#d4787e','#ffd1a8'],sunlight:['#f2b36b','#e78c5a','#a8605a','#fff0c2'],
 phone:['#1a2440','#34406e','#5e5f95','#ffd27a'],garden:['#cfe6c4','#8cc0a0','#5c8f78','#ffd1dc'],weight:['#3c3a4e','#6b6578','#a89880','#f0d6a8'],mirror:['#22405a','#3f6f8a','#86b2c2','#f3efe2'],seasons:['#e9c79a','#c98b5a','#8a5a3e','#fff3dc'],sky:['#bcd7ea','#8fb6cf','#6b8f6b','#ffffff']};
TOON.poem=o=>{const m=PAL[o.m]?o.m:'moon',[a,b,c,hi]=PAL[m],h=hsh(String(o.id||m)),light=['garden','sunlight','seasons','sky'].includes(m);
 let bg=`<defs>${KG('tpsky',a,tL(b,.05))}</defs><rect y="-60" width="360" height="270" fill="url(#aKtpsky)"/>`+tBlob(80+h%60,40,110,b,.6)+tBlob(280-(h>>4)%50,70,120,c,.35);
 let mid='',fg='',fig='';
 const hills=(y,k)=>tWash(tWob(y,7,h%7+k),k?tDk(c,.25):c,.85)+tWash(tWob(y+18,5,h%5+k+3),tDk(b,.35),.9);
 if(m=='moon'||m=='stars'){mid=(m=='moon'?`<g class="tpop" style="--d:.2s">${tBlob(250,58,62,hi,.35)}<circle cx="250" cy="58" r="26" fill="${hi}"/><circle cx="242" cy="52" r="5" fill="${tDk(hi,.1)}" opacity=".35"/><circle cx="258" cy="66" r="3.4" fill="${tDk(hi,.1)}" opacity=".3"/></g>`:'')+
   Array.from({length:m=='stars'?26:12},(_,i)=>{const q=hsh(h+':'+i),x=q%360,y=8+(q>>>9)%110,r=.8+((i*7)%3)*.6;return `<circle class="tpop" style="--d:${(.1+(i%8)*.08).toFixed(2)}s" cx="${x}" cy="${y}" r="${f1(r)}" fill="${hi}" opacity=".85"/>`}).join('');
  fg=hills(150,0)+`<path d="M60 176V140L92 122L124 140V176z" fill="${tDk(a,.2)}"/><rect x="56" y="136" width="72" height="5" fill="${tDk(a,.35)}"/><rect x="80" y="150" width="12" height="14" fill="${hi}" opacity=".7"/>`;
  fig=`<g transform="translate(${m=='moon'?108:180} ${m=='moon'?136:168}) scale(.9)"><g class="tpop" style="--d:.5s">${tSit('#2a2440','#1a1626')}</g></g>`}
 else if(m=='heart'){mid=`<g class="tpop" style="--d:.2s">${tBlob(180,74,70,hi,.45)}</g><g class="tsway"><path d="M180 98C150 76 152 48 170 48C178 48 180 56 180 60C180 56 182 48 190 48C208 48 210 76 180 98z" fill="${tL('#e2485e',.08)}" opacity=".9"/></g>`;
  fg=hills(156,0)+`<g transform="translate(180 168)"><path d="M-46 0Q-24 -12 0 -4Q24 -12 46 0V8Q24 -4 0 4Q-24 -4 -46 8z" fill="#f3efe2"/><path d="M0 -4V4" stroke="#c9bfa8" stroke-width="1.4"/></g>`+
   [[-30,0],[-26,1],[30,0],[26,1]].map(([dx,k],i)=>`<path d="M${180+dx-12} ${168-4+k*4}H${180+dx+12}" stroke="#b8ad95" stroke-width="1.2" opacity=".7"/>`).join('');
  fig=`<g transform="translate(118 176) scale(.9)"><g class="tpop" style="--d:.5s">${tSit('#5a2a3e','#2a1620')}</g></g>`}
 else if(m=='sunlight'||m=='seasons'||m=='weight'){const sun=m!='weight';mid=sun?`<g class="tpop" style="--d:.2s">${tBlob(250,70,80,hi,.6)}<circle cx="250" cy="70" r="24" fill="${hi}"/></g>`+Array.from({length:7},(_,i)=>{const an=Math.PI*(.6+i*.13);return `<path class="tdraw" style="--l:60" stroke-dasharray="60" d="M${f1(250+Math.cos(an)*34)} ${f1(70+Math.sin(an)*34)}L${f1(250+Math.cos(an)*80)} ${f1(70+Math.sin(an)*80)}" stroke="${hi}" stroke-width="3" opacity=".45" stroke-linecap="round"/>`}).join(''):tBlob(180,50,90,hi,.25);
  fg=tWash(`M-10 196L-10 150Q120 128 200 112Q280 98 370 80V210H-10z`,c,.85)+tWash(`M-10 210L-10 176Q160 160 370 138V210z`,tDk(b,.3),.9)+(m=='seasons'?`<g transform="translate(270 128)"><path d="M0 0V-46" stroke="#6b4a2e" stroke-width="5"/><g class="tsway">${tBlob(-12,-52,22,'#e2a04a',.9)}${tBlob(10,-58,20,'#d0703a',.9)}${tBlob(0,-70,18,'#8fb36a',.9)}</g></g>`:'');
  fig=`<g transform="translate(150 ${m=='weight'?134:130}) scale(.95)"><g class="tpop" style="--d:.5s">${tSit('#3a3a52','#1f1d2a',1)}${m=='weight'||m=='sunlight'?`<path d="M-4 -40L10 -24" stroke="#6b4a2e" stroke-width="2"/><ellipse cx="12" cy="-44" rx="15" ry="12" fill="#a8845a"/><path d="M2 -50Q12 -56 24 -48" stroke="#7a5a3a" stroke-width="1.6" fill="none"/>`:''}</g></g>`}
 else if(m=='phone'){mid=`<g class="tpop" style="--d:.2s">${tBlob(300,60,50,hi,.25)}</g>`;fg=hills(156,0)+
   `<g transform="translate(70 168)"><path d="M-24 0V-38L0 -54L24 -38V0z" fill="${tDk(a,.15)}"/><rect x="-7" y="-30" width="14" height="14" fill="${hi}"/></g><g transform="translate(300 160)"><path d="M-18 0V-28L0 -40L18 -28V0z" fill="${tDk(a,.15)}"/><rect x="-5" y="-22" width="10" height="10" fill="${hi}"/></g>`+
   `<path class="tdraw" style="--l:260" stroke-dasharray="6 7" d="M84 112Q190 40 296 116" stroke="${hi}" stroke-width="2.4" fill="none" opacity=".8"/>`;
  fig=`<g transform="translate(70 168) scale(.6)"><g class="tpop" style="--d:.5s">${tSit('#2c3550','#151a28',1)}</g></g>`}
 else if(m=='garden'){fg=hills(140,0)+Array.from({length:14},(_,i)=>{const x=20+i*25+(h>>i)%10,y=168+(i%3)*8,col=['#e86a8a','#f2b33d','#b07ad8','#ff8f6b'][i%4];return `<g transform="translate(${x} ${y})"><path d="M0 0V-18" stroke="#4f8a5a" stroke-width="2"/><g class="tpop" style="--d:${(.1+i*.05).toFixed(2)}s">${tBlob(0,-20,8,col,.95)}</g></g>`}).join('');fig=`<g transform="translate(250 150) scale(.9)"><g class="tpop" style="--d:.5s">${tSit('#3e5a4a','#2a2420')}</g></g>`}
 else if(m=='mirror'){fg=tWash(tWob(120,4,h%9,0),c,.55)+`<rect y="122" width="360" height="90" fill="${b}" opacity=".5"/>`+tWash(tWob(116,6,h%5,1).replace(/V-60H-10z$/,'V120H-10z'),tDk(a,.1),.0);
  fig=`<g transform="translate(180 120)"><g class="tpop" style="--d:.4s">${tSit('#2a3a50','#151a24',1)}</g><g transform="scale(1 -1)" opacity=".35">${tSit('#2a3a50','#151a24',1)}</g></g>`+`<path d="M120 140H240M140 156H220M160 170H200" stroke="${hi}" stroke-width="1.4" opacity=".5"/>`}
 else{/* sky: bird and cloud */mid=`<g class="tsway"><g transform="translate(240 70)">${tBlob(0,0,34,'#ffffff',.95)}${tBlob(-26,8,24,'#ffffff',.9)}${tBlob(26,8,26,'#f3f6fa',.9)}${Array.from({length:6},(_,i)=>`<path d="M${-24+i*10} 30l-4 14" stroke="#6b8fb8" stroke-width="2" stroke-linecap="round" opacity=".7"/>`).join('')}</g></g>`;
  fg=hills(160,0)+`<g transform="translate(92 176)"><path d="M0 0V-58M0 -40L22 -58" stroke="#6b4a2e" stroke-width="6" stroke-linecap="round"/>${tBlob(-6,-70,26,'#6f9f5e',.95)}${tBlob(16,-62,18,'#7fae63',.9)}</g><g transform="translate(112 116)" class="tpop" style="--d:.4s"><ellipse cx="0" cy="0" rx="9" ry="6.5" fill="#e2725a"/><circle cx="7" cy="-5" r="4.5" fill="#e2725a"/><path d="M11 -5l5 1.5l-5 1.5z" fill="#f2b33d"/><circle cx="8" cy="-6" r="1.1" fill="#1d1a26"/></g>`}
 const paper=`<rect y="-60" width="360" height="270" fill="url(#aKtpaper)" opacity=".18"/><defs><linearGradient id="aKtpaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient></defs>`;
 return bg+mid+fg+fig+paper+tDefs()};

/* ---- choose the toon picture for a post ---- */
const TSCN={capitol:{set:'city',sky:'day',parts:[{p:'parl',x:180,y:150,z:1.1}]},vote:{set:'plain',sky:'day',parts:[{p:'ballot',x:180,y:172,z:1.2},{p:'crowd',x:80,y:176,z:1},{p:'person',x:280,y:180,z:1,pose:'hold'}]},
 chip:{set:'office',sky:'indoor',parts:[{p:'chip',x:200,y:176,z:1.6},{p:'rack',x:70,y:168,z:1.1}]},climate:{set:'dry',sky:'haze',parts:[{p:'thermo',x:200,y:176,z:1.3},{p:'acacia',x:80,y:160,z:1}]},
 space:{set:'space',sky:'space',parts:[{p:'rocket',x:120,y:176,z:1.2},{p:'planet',x:260,y:60,z:1.2,ring:1,c:'#d9a066'}]},dig:{set:'mountains',sky:'overcast',parts:[{p:'ruin',x:120,y:168,z:1.2},{p:'rescuer',x:230,y:182,z:1}]},
 blast:{set:'city',sky:'dusk',parts:[{p:'ruin',x:160,y:168,z:1.2},{p:'smoke',x:150,y:150,z:1},{p:'fire',x:190,y:176,z:1}]},
 deal:{set:'office',sky:'indoor',parts:[{p:'table',x:180,y:166,z:1}]},peace:{set:'plain',sky:'dawn',parts:[{p:'dove',x:180,y:70,z:1.4}]}};
function toonNews(p){const a=p.art&&SC[p.art.s]?p.art:null,F=flagsIn(p.t||'');let o;
 if(a&&a.s=='kit')o={set:a.set,sky:a.sky,parts:a.parts};
 else{const base=(a&&a.s)||(artFor0(p)||{}).s||'',sc=TSCN[base]||{set:'city',sky:'day',parts:[{p:'sign',x:270,y:170,z:1}]};o={...sc,parts:[...sc.parts]};
  const fl=(a&&(a.flags||[a.fa,a.fb,a.flag].filter(Boolean)))||F;const L=(fl.length?fl:F).slice(0,2);
  if(base=='deal'||base=='peace'||(L.length==2&&!/vote|dig|blast/.test(base))){o.parts.push({p:'leader',f:L[0],x:150,y:184,pose:'shakeR',sk:1},{p:'leader',f:L[1]||L[0],x:210,y:184,pose:'shakeL',sk:2,hs:'side'})}
  else if(L.length&&base!='vote')o.parts.push({p:'leader',f:L[0],x:base=='capitol'?90:120,y:186,pose:'talk',sk:1});
  for(const [i,f] of L.entries())o.parts.push({p:'flag',f,x:i?336:24,y:168,z:.9})}
 return {s:'toon',k:'news',...o,fact:(p.facts||[])[0],left:hsh(p.id||p.t)%2==1,cap:(a&&a.cap)||p.t}}
const artFor0=artFor;
function toonFor(p){if(!p)return null;const g=p._k||(typeof grpOf=='function'?grpOf(p):'');
 if(g=='news')return toonNews(p);
 if(g=='poems'){const a=p.art&&p.art.s=='poem'?p.art:artFor0(p)||{},T=(p.t+' '+(p.art&&p.art.cap||'')).toLowerCase(),m=a.s=='poem'?a.m:/bird|cloud|rain/.test(T)?'sky':/moon/.test(T)?'moon':'stars';return {s:'toon',k:'poem',m,id:p.t,cap:p.t}}
 if(g=='lessons')return {s:'toon',k:'lesson',v:p.v||{},take:p.take,tp:p.tp,id:p.t,cap:p.t,md:p.mood=='playful'?'joy':'smile'};
 if(g=='world'){const a=p.art&&SC[p.art.s]?p.art:artFor0(p)||{};return {...a,s:'toon',k:'world',base:a.s,v:p.v||{},facts:p.facts||[],cap:a.cap||p.t}}
 if(g=='markets'){const a=p.art&&SC[p.art.s]?p.art:artFor0(p)||{};return {...a,s:'toon',k:'mkt',base:a.s,facts:p.facts||[],cap:a.cap||p.t}}
 return null}
artFor=p=>{try{const t=toonFor(p);if(t)return t}catch(e){}return artFor0(p)};
SETTING.toon='any';
