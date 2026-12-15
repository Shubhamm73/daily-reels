/* ---------- the kit: pictures composed from a story's own facts (place, sky, things, people) ---------- */
/* art = {s:'kit', set, sky, parts:[{p,x,y,z,l,f,c,r}], tag, cap}. Parts stand on their base point (x,y) on the 360x200 grid. */
/* points spread evenly but without a pattern (a fixed seed, so a picture is the same every time) */
const kScat=(n,seed)=>{let v=seed*9301+49297;const r=()=>(v=(v*16807)%2147483647)/2147483647;return Array.from({length:n},()=>[(r()*360).toFixed(1),(r()*198).toFixed(1)])};
const KG=(id,a,b,v)=>`<linearGradient id="aK${id}" x1="0" y1="0" x2="${v?1:0}" y2="${v?0:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
/* skies: the colours of the air, plus what sits in it (a sun, stars) and what falls in front (snow, rain) */
const KSKY={
 day:{a:'#5f9fd6',b:'#cfe5f3',back:()=>`<circle cx="292" cy="44" r="18" fill="#fff4c9"/><circle cx="292" cy="44" r="34" fill="#fff4c9" opacity=".18"/>`},
 dawn:{a:'#36477a',b:'#f3b27c',back:()=>`<circle cx="70" cy="132" r="26" fill="#ffd9a0" opacity=".9"/><circle cx="70" cy="132" r="50" fill="#ffd9a0" opacity=".16"/>`},
 dusk:{a:'#272a55',b:'#e8875a',back:()=>`<circle cx="286" cy="128" r="24" fill="#ffc27a" opacity=".85"/><circle cx="286" cy="128" r="52" fill="#ffb26a" opacity=".14"/>`+`<path d="M0 70Q90 60 170 74T360 66" stroke="#ffb98a" stroke-opacity=".25" stroke-width="5" fill="none"/>`},
 night:{a:'#070b1f',b:'#1d2a4f',back:()=>kScat(34,3).filter(([x,y])=>y<130).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%5?.8:1.4}" fill="#fff" opacity="${.3+(i%3)*.2}"/>`).join('')+`<circle cx="300" cy="40" r="13" fill="#f4ecd0"/><circle cx="306" cy="36" r="11" fill="#0d1430"/>`},
 overcast:{a:'#56626f',b:'#9ea8b3',back:()=>`<g fill="#d5dbe2" opacity=".35">${[[40,40,1.4],[170,30,1.2],[290,50,1.5],[110,72,1]].map(([x,y,s])=>`<ellipse cx="${x}" cy="${y}" rx="${60*s}" ry="${12*s}"/>`).join('')}</g>`},
 snow:{a:'#5f6d80',b:'#c3cbd5',back:()=>`<g fill="#e6ebf1" opacity=".3">${[[60,36,1.5],[210,26,1.3],[320,52,1.2]].map(([x,y,s])=>`<ellipse cx="${x}" cy="${y}" rx="${62*s}" ry="${13*s}"/>`).join('')}</g>`,
  front:()=>`<g fill="#fff">${kScat(70,11).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%4?1:1.8}" opacity="${.45+(i%3)*.18}"/>`).join('')}</g>`},
 haze:{a:'#b8874d',b:'#ead39c',back:()=>`<circle cx="250" cy="58" r="30" fill="#fff1c4" opacity=".9"/><circle cx="250" cy="58" r="70" fill="#fff1c4" opacity=".2"/><path d="M0 96H360M0 112H360" stroke="#fff3d2" stroke-opacity=".18" stroke-width="6"/>`},
 storm:{a:'#232b38',b:'#4d5868',back:()=>`<g fill="#151b25" opacity=".6">${[[50,40,1.6],[190,30,1.8],[320,46,1.5]].map(([x,y,s])=>`<ellipse cx="${x}" cy="${y}" rx="${64*s}" ry="${16*s}"/>`).join('')}</g>`,
  front:()=>`<g stroke="#b9c6d6" stroke-opacity=".35" stroke-width="1.2">${kScat(44,7).map(([x,y])=>`<path d="M${x} ${y}l-5 12"/>`).join('')}</g>`},
 space:{a:'#03050d',b:'#0c1330',back:()=>kScat(70,5).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%7?.7:1.5}" fill="#fff" opacity="${.25+(i%4)*.15}"/>`).join('')+`<path d="M-20 160Q120 70 380 30" stroke="#8fa6ff" stroke-opacity=".06" stroke-width="40" fill="none"/>`},
 indoor:{a:'#1d2330',b:'#2c3445',back:()=>''}};
/* a sad or tense story never gets a bright blue day */
const kSky=(s,tn)=>{s=KSKY[s]?s:'day';if((tn=='grim')&&(s=='day'||s=='dawn'))return 'overcast';if(tn=='tense'&&s=='day')return 'overcast';if((tn=='hopeful'||tn=='upbeat')&&s=='storm')return 'overcast';return s};
/* places: the far land and the ground the parts stand on; h is the horizon */
const KSET={
 plain:{h:150,d:(sn)=>`<path d="M0 150H360V200H0z" fill="${sn?'#dfe5ec':'#5b6b55'}"/><path d="M0 150H360" stroke="#000" stroke-opacity=".15"/>`},
 mountains:{h:146,d:(sn)=>`<path d="M0 120L40 82L72 104L118 56L160 100L196 70L236 108L280 60L322 96L360 78V160H0z" fill="${sn?'#8d99a8':'#4f6074'}"/>`+(sn?`<path d="M106 68L118 56L131 70L122 66L114 72zM268 72L280 60L294 76L285 71L276 77zM190 76L196 70L204 79z" fill="#fff"/>`:'')+
  `<path d="M0 142Q60 118 130 136T260 128T360 138V200H0z" fill="${sn?'#b4bfcc':'#5e7058'}"/><path d="M0 156Q90 146 180 154T360 150V200H0z" fill="${sn?'#e7ecf1':'#6d7f5f'}"/>`},
 village:{h:150,d:(sn)=>`<path d="M0 128Q70 104 150 124T300 116T360 124V200H0z" fill="${sn?'#a9b4c2':'#7d8a68'}"/><path d="M0 150Q100 142 200 150T360 146V200H0z" fill="${sn?'#e5eaf0':'#9a8460'}"/>`},
 dry:{h:148,d:()=>`<path d="M0 138Q90 128 180 136T360 132V200H0z" fill="#c09159"/><path d="M0 150H360V200H0z" fill="#b07c45"/>`+
  `<g stroke="#7b5230" stroke-opacity=".55" stroke-width="1.2" fill="none">${[[20,172],[96,188],[150,166],[230,182],[300,170],[340,192],[60,160]].map(([x,y])=>`<path d="M${x} ${y}l10 -4 6 6 12 -3M${x+16} ${y+2}l-2 8"/>`).join('')}</g>`+
  `<g fill="#6b4a2a" opacity=".55">${[[40,136,.5],[250,132,.6],[330,135,.45]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-1.5" y="-18" width="3" height="18"/><path d="M-22 -18Q0 -32 22 -18Q0 -14 -22 -18z"/></g>`).join('')}</g>`},
 desert:{h:150,d:()=>`<path d="M0 140Q70 116 140 136T270 128T360 134V200H0z" fill="#d9b178"/><path d="M0 156Q110 140 210 156T360 150V200H0z" fill="#c99b5e"/>`},
 airport:{h:142,d:(sn)=>`<path d="M0 142H360V200H0z" fill="${sn?'#d7dde4':'#8c9a74'}"/><path d="M110 142H250L360 200H0z" fill="#3d434f"/><path d="M110 142H250" stroke="#fff" stroke-opacity=".3"/>`+
  `<g fill="#f4f1e6">${[0,1,2,3].map(i=>{const t=i/4,y=146+t*t*60+i*4,w=2+i*1.6,h=4+i*3;return `<rect x="${180-w/2}" y="${y}" width="${w}" height="${h}"/>`}).join('')}</g><path d="M128 142L28 200M232 142L332 200" stroke="#f4f1e6" stroke-opacity=".7" stroke-width="1.6"/>`},
 city:{h:156,d:()=>`<g fill="#2f3a4f" opacity=".7">${[[6,64],[34,88],[62,52],[84,100],[112,70],[140,44],[160,82],[186,60],[208,94],[234,54],[258,76],[284,104],[308,66],[332,86]].map(([x,h],i)=>`<rect x="${x}" y="${156-h}" width="${20+(i%3)*4}" height="${h}" rx="1.5"/>`).join('')}</g><path d="M0 156H360V200H0z" fill="#262d3a"/>`},
 coast:{h:150,d:()=>`<path d="M0 118H360V200H0z" fill="#2c6a93"/><path d="M0 128Q60 122 120 128T240 128T360 126" stroke="#9fd0ee" stroke-opacity=".35" stroke-width="2" fill="none"/><path d="M0 150Q120 136 230 150T360 146V200H0z" fill="#d8bf8a"/>`},
 sea:{h:120,d:()=>`<path d="M0 118H360V200H0z" fill="#1f557d"/>${[132,150,172].map((y,i)=>`<path d="M0 ${y}Q30 ${y-4} 60 ${y}T120 ${y}T180 ${y}T240 ${y}T300 ${y}T360 ${y}" stroke="#a9d6f2" stroke-opacity="${.22-i*.05}" stroke-width="2" fill="none"/>`).join('')}`},
 farmland:{h:146,d:()=>`<path d="M0 132Q90 120 180 130T360 126V200H0z" fill="#7d9a5a"/><path d="M0 146H360V200H0z" fill="#8f7a4c"/>${Array.from({length:9},(_,i)=>`<path d="M${180+(i-4)*12} 146L${180+(i-4)*80} 200" stroke="#6e5c36" stroke-width="2.4"/>`).join('')}`},
 chamber:{h:160,d:()=>`<rect y="-60" width="360" height="220" fill="#2a2f3d"/>${[30,98,166,234,302].map(x=>`<path d="M${x} 160V70Q${x+24} 44 ${x+48} 70V160z" fill="#323a4c"/>`).join('')}<path d="M0 160H360V200H0z" fill="#4a3a2c"/><path d="M0 160H360" stroke="#000" stroke-opacity=".3"/>`},
 office:{h:164,d:()=>`<rect y="-60" width="360" height="224" fill="#283040"/><g fill="#9fc6e8" opacity=".25"><rect x="24" y="22" width="96" height="74" rx="3"/><rect x="132" y="22" width="96" height="74" rx="3"/></g><path d="M72 22V96M180 22V96M24 59H228" stroke="#283040" stroke-width="3"/><path d="M0 164H360V200H0z" fill="#3a3f4d"/>`},
 space:{h:200,d:()=>''}};
/* small dark label above a part, shrunk to fit its width and kept inside the frame */
const kLab=(t,x,y)=>{if(!t)return '';const fs=9.5,w=Math.min(150,aW(t,fs)+16),cx=Math.max(w/2+4,Math.min(360-w/2-4,x));return `<g class="lb" transform="translate(${cx.toFixed(1)} ${y.toFixed(1)})"><rect x="${(-w/2).toFixed(1)}" y="-9" width="${w.toFixed(1)}" height="17" rx="8.5" fill="#0d1422" fill-opacity=".78" stroke="#fff" stroke-opacity=".18"/>${aT(0,3.4,t,{fs,mw:w-12,f:'#f3f5f8',fw:800})}</g>`};
const kSh=(w)=>`<ellipse cx="0" cy="1" rx="${w}" ry="${w*.16}" fill="#000" opacity=".22"/>`;
/* each part: [height at scale 1, draw(o)] drawn standing on 0,0 */
const KP={
 /* homes and places */
 house:[44,o=>`${kSh(30)}<rect x="-26" y="-28" width="52" height="28" fill="${o.c||'#c8a27a'}"/><path d="M-30 -27L0 -44L30 -27z" fill="#7a4e33"/><rect x="-6" y="-16" width="12" height="16" fill="#4a3424"/><rect x="-20" y="-22" width="9" height="8" fill="#f6dc9c" opacity=".8"/><rect x="11" y="-22" width="9" height="8" fill="#f6dc9c" opacity=".8"/>${o.sn?`<path d="M-30 -27L0 -44L30 -27L24 -27L0 -40L-24 -27z" fill="#fff"/>`:''}`],
 ruin:[34,o=>`${kSh(34)}<path d="M-28 0V-22L-20 -30L-14 -20L-8 -26V0z" fill="${o.c||'#b99169'}"/><path d="M8 0V-14L16 -20L22 -10L28 -16V0z" fill="${o.c||'#b99169'}"/><path d="M-28 -22L-20 -30L-14 -20" stroke="#6e5034" stroke-width="1.6" fill="none"/><path d="M-20 -14l4 5-3 4M18 -8l3 4" stroke="#6e5034" stroke-width="1.2" fill="none"/>`+
  `<g fill="#8c6a48">${[[-16,-2,7],[-6,-3,9],[4,-2,6],[12,-1,8],[-24,-1,5],[22,-2,6]].map(([x,y,w],i)=>`<rect x="${x}" y="${y-4}" width="${w}" height="5" rx="1" transform="rotate(${(i%3-1)*14} ${x} ${y})"/>`).join('')}</g><path d="M-30 -6L-6 -16L6 -12L32 -4" stroke="#5a3d27" stroke-width="3" fill="none" stroke-linecap="round"/>${o.sn?`<path d="M-27 -22L-20 -29L-15 -21z M9 -14L16 -19L21 -11z" fill="#fff"/>`:''}`],
 tent:[34,o=>`${kSh(30)}<path d="M-28 0L0 -34L28 0z" fill="${o.c||'#2f7fc1'}"/><path d="M0 -34L28 0H12z" fill="#000" opacity=".2"/><path d="M-7 0L0 -14L7 0z" fill="#183a57"/><path d="M0 -34v-6" stroke="#ccc" stroke-width="1.6"/>`],
 tower:[86,o=>`${kSh(16)}<path d="M-7 0L-5 -62H5L7 0z" fill="#d9dde3"/><path d="M-16 -62H16L12 -78H-12z" fill="#55708e"/><path d="M-12 -74H12" stroke="#bfe3ff" stroke-width="5"/><rect x="-14" y="-84" width="28" height="6" rx="2" fill="#c9cfd8"/><path d="M0 -84V-90" stroke="#ff5a5a" stroke-width="2"/>`],
 terminal:[40,o=>`${kSh(70)}<rect x="-66" y="-30" width="132" height="30" fill="#e8e6df"/><path d="M-70 -30Q0 -46 70 -30z" fill="#c9cdd4"/><g fill="#7fb4dc" opacity=".85">${Array.from({length:10},(_,i)=>`<rect x="${-60+i*12}" y="-24" width="9" height="14" rx="1"/>`).join('')}</g>${o.l?'':''}`],
 datacenter:[50,o=>`${kSh(56)}<rect x="-54" y="-44" width="108" height="44" rx="3" fill="#3a4458"/><rect x="-54" y="-48" width="108" height="6" rx="2" fill="#4e5a72"/><g>${Array.from({length:6},(_,i)=>`<rect x="${-46+i*16}" y="-38" width="12" height="32" rx="1.5" fill="#1b2232"/>${[0,1,2,3].map(k=>`<rect x="${-44+i*16}" y="${-34+k*7}" width="8" height="2" fill="${k%2?'#4fd18b':'#7fd3ff'}" opacity=".8"/>`).join('')}`).join('')}</g>`],
 rack:[60,o=>`${kSh(14)}<rect x="-13" y="-58" width="26" height="58" rx="2" fill="#1d2433" stroke="#56627a"/>${Array.from({length:7},(_,k)=>`<rect x="-9" y="${-52+k*7.6}" width="18" height="5" rx="1" fill="#2c3549"/><circle cx="6" cy="${-49.5+k*7.6}" r="1" fill="${k%3?'#4fd18b':'#7fd3ff'}"/>`).join('')}`],
 bank:[90,o=>aBuild('bank',0,0,.9,{l:o.l2||''})],
 parl:[90,o=>aBuild('parl',0,0,1)],
 factory:[70,o=>aBuild('factory',0,0,.9)],
 hall:[60,o=>`${kSh(60)}<rect x="-56" y="-40" width="112" height="40" fill="#e9e3d4"/><path d="M-60 -40L0 -58L60 -40z" fill="#cfc6b1"/>${[-40,-20,0,20,40].map(c=>`<rect x="${c-4}" y="-36" width="8" height="34" fill="#f5f1e8"/>`).join('')}`],
 /* people */
 person:[108,o=>aPer(0,0,{s:1,p:o.pose||'stand',su:o.c||AK.suit.navy,sk:o.sk??1,hs:o.hs||'short',w:o.w,c:'kp'})],
 rescuer:[108,o=>aPer(0,0,{s:1,p:o.pose||'point',su:'#e8742c',sk:o.sk??1,hs:'helmet',cap:'#f2c230',ve:'#f4d35e',ku:1,c:'kp'})],
 child:[70,o=>aPer(0,0,{s:.64,p:o.pose||'stand',su:o.c||'#5b8bd0',sk:o.sk??2,hs:o.hs||'short',w:1,c:'kp'})],
 crowd:[70,o=>[[-30,.62,'#6a7da0',2,'short'],[-10,.7,'#8a5a44',3,'long'],[12,.66,'#4f7a5c',1,'cap'],[32,.6,'#9a6f9e',2,'bun']].map(([x,s,c,sk,hs])=>aPer(x,0,{s,su:c,sk,hs,w:1,p:o.pose||'stand',c:'kp'})).join('')],
 queue:[70,o=>[[-44,.58,'#8a5a44',3,'long'],[-22,.6,'#6a7da0',3,'short'],[0,.48,'#c2884a',3,'short'],[20,.6,'#9a6f9e',3,'bun'],[42,.56,'#4f7a5c',3,'cap']].map(([x,s,c,sk,hs])=>aPer(x,0,{s,su:c,sk,hs,w:1,p:'hold',c:'kp'})).join('')],
 leader:[108,o=>aPer(0,0,{s:1,p:o.pose||'stand',su:AK.suit.char,sk:o.sk??1,hs:o.hs||'swept',f:o.f,c:'kp'})],
 /* transport */
 prop:[40,o=>`<g transform="scale(${o.r?-1:1} 1)"><ellipse cx="0" cy="2" rx="44" ry="4" fill="#000" opacity=".16"/><path d="M-50 -14Q-52 -22 -40 -22H38Q52 -22 56 -14Q52 -6 38 -6H-40Q-50 -6 -50 -14z" fill="#f2f4f7"/><path d="M-50 -14H56" stroke="#2e86c1" stroke-width="2.6"/>`+
  `<path d="M-46 -20L-58 -40H-48L-34 -21z" fill="#2e86c1"/><path d="M-6 -22L12 -22L22 -38H14z" fill="#d7dde6"/><path d="M-6 -10L14 -10L26 4H16z" fill="#c4ccd8"/>${Array.from({length:7},(_,i)=>`<circle cx="${-30+i*9}" cy="-16" r="1.8" fill="#2f4b68"/>`).join('')}<path d="M44 -18Q52 -18 54 -14H44z" fill="#2f4b68"/>`+
  `<g><rect x="2" y="-26" width="14" height="6" rx="3" fill="#8f9bb0"/><path d="M17 -32V-14" stroke="#3a4250" stroke-width="1.8" stroke-linecap="round"/></g><path d="M-36 -6V2M30 -6V2" stroke="#3a4250" stroke-width="2"/><circle cx="-36" cy="2" r="2.4" fill="#222"/><circle cx="30" cy="2" r="2.4" fill="#222"/></g>`],
 jet:[34,o=>`<g transform="scale(${o.r?-1:1} 1) rotate(${o.climb?-10:0})"><path d="M-54 -12Q-56 -18 -46 -18H42Q58 -18 60 -12Q58 -6 42 -6H-46Q-54 -6 -54 -12z" fill="#eef1f5"/><path d="M-50 -16L-62 -34H-52L-38 -17z" fill="${o.c||'#d24b4b'}"/><path d="M-8 -14L18 -14L-4 8H-14z" fill="#cfd6e0"/><path d="M-10 -18L8 -18L-6 -30H-14z" fill="#d7dde6"/>${Array.from({length:9},(_,i)=>`<circle cx="${-36+i*8}" cy="-13" r="1.6" fill="#2f4b68"/>`).join('')}<rect x="-6" y="-6" width="12" height="5" rx="2.5" fill="#8f9bb0"/></g>`],
 truck:[40,o=>`<g transform="scale(${o.r?-1:1} 1)">${kSh(36)}<rect x="-38" y="-34" width="52" height="28" rx="2" fill="${o.c||'#e9ecef'}"/><path d="M14 -26H30L40 -14V-6H14z" fill="#d3d8de"/><path d="M18 -23H29L35 -15H18z" fill="#8fc3e6"/>${o.l?'':`<path d="M-18 -26v12M-24 -20h12" stroke="#2f7fc1" stroke-width="4"/>`}<circle cx="-24" cy="-4" r="6" fill="#2a2f38"/><circle cx="24" cy="-4" r="6" fill="#2a2f38"/><circle cx="-24" cy="-4" r="2.4" fill="#9aa3b2"/><circle cx="24" cy="-4" r="2.4" fill="#9aa3b2"/></g>`],
 car:[34,o=>aCar(0,0,1,o.c||'#3fa9f5',o.r)],
 ship:[40,o=>aShip(0,-8,.9,{oil:o.oil,war:o.war,c:o.c})],
 /* land and weather */
 tree:[56,o=>aTree(0,0,1,o.c)],
 pine:[60,o=>`${kSh(14)}<rect x="-2.5" y="-10" width="5" height="10" fill="#5a3d27"/><path d="M0 -60L16 -30H8L20 -10H-20L-8 -30H-16z" fill="${o.c||'#2f5f45'}"/>${o.sn?`<path d="M0 -60L8 -44L0 -48L-8 -44zM-12 -26L0 -30L12 -26L6 -24L0 -26L-6 -24z" fill="#fff"/>`:''}`],
 acacia:[56,o=>`${kSh(20)}<path d="M0 0L-2 -30L-14 -42M-2 -30L10 -44" stroke="#5a3d27" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-36 -44Q0 -66 36 -44Q0 -36 -36 -44z" fill="${o.c||'#6a7a3a'}"/>`],
 dryplant:[24,o=>`<g stroke="${o.c||'#8a6a38'}" stroke-width="1.8" fill="none" stroke-linecap="round">${[-10,-4,2,8].map((x,i)=>`<path d="M${x} 0Q${x+(i%2?4:-4)} -12 ${x+(i%2?8:-6)} -${18+i*2}"/>`).join('')}<path d="M-14 0H14"/></g>`],
 crop:[30,o=>`<g stroke="#4f8a3c" stroke-width="2" fill="none" stroke-linecap="round">${[-12,-4,4,12].map(x=>`<path d="M${x} 0V-26M${x} -14l-6 -6M${x} -20l6 -6"/>`).join('')}</g>`],
 crack:[6,o=>`<path d="M-60 0L-36 -3L-28 4L-8 -2L4 5L22 -1L34 4L60 -2" stroke="#2a1c12" stroke-width="3.2" fill="none" stroke-linejoin="round"/><path d="M-28 4l-4 8M22 -1l6 9" stroke="#2a1c12" stroke-width="1.8" fill="none"/>`],
 rubble:[14,o=>`<g fill="${o.c||'#8c6a48'}">${[[-24,0,10,6],[-12,-2,12,8],[2,0,9,7],[12,-1,13,6],[-6,-8,8,6],[6,-7,7,5]].map(([x,y,w,h],i)=>`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" rx="1.4" transform="rotate(${(i%3-1)*16} ${x+w/2} ${y-h/2})" opacity="${.75+(i%2)*.25}"/>`).join('')}</g>`],
 rock:[22,o=>`${kSh(20)}<path d="M-20 0L-14 -16L2 -22L16 -12L20 0z" fill="${o.c||'#7a7f8a'}"/><path d="M2 -22L16 -12L20 0H6z" fill="#000" opacity=".15"/>`],
 smoke:[60,o=>`<g opacity=".7"><circle cx="0" cy="-10" r="10" fill="#7d838d"/><circle cx="8" cy="-26" r="13" fill="#8d939c"/><circle cx="-3" cy="-44" r="15" fill="#9ea3ab" opacity=".8"/><circle cx="10" cy="-60" r="17" fill="#b3b7be" opacity=".55"/></g>`],
 fire:[30,o=>`<path d="M-12 0Q-16 -16 -6 -24Q-6 -14 0 -12Q2 -26 10 -30Q8 -18 14 -12Q18 -6 12 0z" fill="#ff8c42"/><path d="M-6 0Q-8 -10 -2 -14Q0 -8 4 -8Q8 -12 8 -4Q8 0 6 0z" fill="#ffd166"/>`],
 cloud:[40,o=>`<g transform="scale(${o.r?-1:1} 1)"><ellipse cx="0" cy="-14" rx="40" ry="14" fill="${o.c||'#f4f6fa'}"/><circle cx="-14" cy="-24" r="14" fill="${o.c||'#f4f6fa'}"/><circle cx="8" cy="-30" r="18" fill="${o.c||'#f4f6fa'}"/><ellipse cx="0" cy="-8" rx="36" ry="6" fill="#9fb0c4" opacity=".35"/>${o.rain?`<g stroke="#9fc6ea" stroke-width="2" stroke-linecap="round">${[-22,-10,2,14,26].map((x,i)=>`<path d="M${x} ${2+(i%2)*4}l-3 8"/>`).join('')}</g>`:''}</g>`],
 bird:[20,o=>`<g transform="scale(${o.r?-1:1} 1)"><path d="M-14 -8Q-4 -14 8 -10Q14 -8 18 -10L14 -6Q10 -2 2 -2Q-8 -2 -14 -8z" fill="${o.c||'#3d5a80'}"/><path d="M-2 -10Q-10 -24 -2 -30Q2 -20 6 -11z" fill="${o.c||'#3d5a80'}" opacity=".85"/><circle cx="11" cy="-9" r="1.2" fill="#fff"/><path d="M18 -10l5 1-5 2z" fill="#f2b33d"/><path d="M-14 -8l-8 -3 3 5z" fill="${o.c||'#3d5a80'}"/></g>`],
 branch:[30,o=>`<g transform="scale(${o.r?-1:1} 1)"><path d="M-60 0Q-20 -4 30 -14" stroke="#6b4a2e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-10 -4Q0 -16 14 -18" stroke="#6b4a2e" stroke-width="3" fill="none" stroke-linecap="round"/>${[[-40,-2],[-14,-6],[10,-12],[22,-16],[14,-19]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y-5}" rx="7" ry="3.4" transform="rotate(${-30+i*14} ${x} ${y-5})" fill="#5aa864"/>`).join('')}</g>`],
 dove:[30,o=>`<g transform="scale(${o.r?-1:1} 1)">${aDove(-12,-12,1)}</g>`],
 perch:[22,o=>`<g transform="scale(${o.r?-1:1} 1)"><path d="M-3 0V-5M3 0V-5" stroke="#c98a3b" stroke-width="1.4"/><ellipse cx="0" cy="-11" rx="10" ry="7.4" fill="${o.c||'#3d5a80'}"/><circle cx="8" cy="-17" r="5.4" fill="${o.c||'#3d5a80'}"/><path d="M-6 -14Q2 -18 6 -9Q-2 -6 -6 -14z" fill="#2c4462"/><path d="M-9 -9L-20 -3L-17 -11z" fill="${o.c||'#3d5a80'}"/><circle cx="9.6" cy="-18" r="1.1" fill="#fff"/><path d="M13 -17.5l5 1.2-5 1.4z" fill="#f2b33d"/><ellipse cx="2" cy="-8" rx="6" ry="3.4" fill="#e9eef5" opacity=".55"/></g>`],
 pill:[40,o=>`${kSh(14)}<rect x="-13" y="-34" width="26" height="34" rx="4" fill="#f4f6f9"/><rect x="-15" y="-42" width="30" height="10" rx="3" fill="${o.c||'#4fd18b'}"/><rect x="-9" y="-24" width="18" height="12" rx="2" fill="${o.c||'#4fd18b'}" opacity=".35"/><path d="M-4 -18h8M0 -22v8" stroke="${o.c||'#2e9e5f'}" stroke-width="2.4"/>`],
 laptop:[50,o=>`<g transform="scale(.42)">${aLaptop(0,0,1,`<rect x="-56" y="-76" width="112" height="58" fill="#13203a"/><path d="M-50 -66l20 14 16 -6 24 22 30 10" stroke="${o.c||'#ff6b6b'}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}</g>`],
 seesaw:[30,o=>`${kSh(24)}<path d="M-12 0L0 -20L12 0z" fill="#8a94a6"/><g transform="rotate(${+o.tilt||0} 0 -20)"><rect x="${-(o.w||120)/2}" y="-24" width="${o.w||120}" height="6" rx="3" fill="#c9a46b"/></g>`],
 /* things */
 bowl:[16,o=>`<ellipse cx="0" cy="-12" rx="16" ry="4" fill="#3a2a1c"/><path d="M-16 -12Q-14 0 0 0Q14 0 16 -12z" fill="${o.c||'#c98a4b'}"/><path d="M-16 -12Q0 -8 16 -12" stroke="#000" stroke-opacity=".2" fill="none"/>`],
 sack:[30,o=>`${kSh(16)}<path d="M-14 0Q-18 -16 -10 -26H10Q18 -16 14 0z" fill="#ece3cf"/><path d="M-10 -26L-6 -30H6L10 -26" fill="#d9ceb5"/><path d="M-12 -13H12" stroke="#2f7fc1" stroke-width="3"/>`],
 crate:[24,o=>`${kSh(16)}<rect x="-14" y="-24" width="28" height="24" rx="2" fill="#a77b4f"/><path d="M-14 -24L14 0M14 -24L-14 0" stroke="#7a5537" stroke-width="2.4"/><rect x="-14" y="-24" width="28" height="24" rx="2" fill="none" stroke="#7a5537" stroke-width="2.4"/>`],
 chair:[44,o=>`${kSh(16)}<rect x="-14" y="-44" width="28" height="26" rx="5" fill="${o.c||'#7a2f3a'}"/><rect x="-16" y="-20" width="32" height="7" rx="3" fill="${o.c||'#7a2f3a'}"/><path d="M-12 -13V0M12 -13V0" stroke="#3a2a1c" stroke-width="3"/>`],
 table:[30,o=>`${kSh(70)}<rect x="-70" y="-30" width="140" height="8" rx="3" fill="#7a5537"/><path d="M-62 -22V0M62 -22V0" stroke="#5a3d27" stroke-width="5"/><rect x="-66" y="-24" width="132" height="5" fill="#2f6b4a"/>`],
 flag:[66,o=>`<path d="M0 0V-66" stroke="#c9ced8" stroke-width="2.2"/><g transform="translate(1 -64) scale(.62)">${aFlag(o.f||'un',0,0,40)}</g>`],
 sign:[44,o=>`${kSh(10)}<path d="M0 0V-30" stroke="#6b4a2e" stroke-width="4"/><rect x="-26" y="-46" width="52" height="18" rx="3" fill="#f4f1e6" stroke="#6b4a2e" stroke-width="2"/>`],
 pin:[40,o=>`<path d="M0 0Q-16 -20 -16 -28A16 16 0 1 1 16 -28Q16 -20 0 0z" fill="${o.c||'#e74c3c'}"/><circle cx="0" cy="-28" r="6" fill="#fff"/>`],
 screen:[60,o=>`<path d="M-4 0H4L2 -14H-2z" fill="#3a4250"/><rect x="-36" y="-60" width="72" height="46" rx="4" fill="#1f2633" stroke="#8a94a6"/><rect x="-32" y="-56" width="64" height="38" rx="2" fill="#2d5a86"/>${o.f?`<g transform="translate(-14 -50) scale(.7)">${aFlag(o.f,0,0,40)}</g>`:''}`],
 heater:[24,o=>`${kSh(12)}<rect x="-12" y="-24" width="24" height="24" rx="3" fill="#cfd5dd"/><g stroke="#ff8c42" stroke-width="2.4">${[-6,0,6].map(x=>`<path d="M${x} -19V-5"/>`).join('')}</g>`],
 well:[34,o=>`${kSh(22)}<rect x="-20" y="-18" width="40" height="18" rx="2" fill="#a28a6a"/><ellipse cx="0" cy="-18" rx="20" ry="5" fill="#3a2a1c"/><path d="M-16 -18V-38M16 -18V-38M-20 -38H20" stroke="#6b4a2e" stroke-width="3"/><path d="M0 -38V-26" stroke="#555" stroke-width="1.4"/><rect x="-4" y="-28" width="8" height="6" fill="#7a5537"/>`],
 cloudup:[44,o=>`<g><path d="M-30 0h56a14 14 0 0 0-8-26a20 20 0 0 0-38-4a14 14 0 0 0-10 30z" fill="#7fd3ff" fill-opacity=".9"/><path d="M-2 -6V-30M-10 -22L-2 -30L6 -22" stroke="#0d1422" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`],
 /* space */
 sun:[24,o=>`<circle cx="0" cy="-12" r="24" fill="#ffd27a" opacity=".2"/><circle cx="0" cy="-12" r="12" fill="#ffe7a8"/>`],
 planet:[40,o=>{const r=o.rr||18,c=o.c||'#7fa6d8';return `<circle cx="0" cy="${-r}" r="${r}" fill="${c}"/><path d="M${-r} ${-r}A${r} ${r} 0 0 0 ${r} ${-r}A${r*.8} ${r} 0 0 1 ${-r} ${-r}z" fill="#000" opacity=".25"/>${o.ring?`<ellipse cx="0" cy="${-r}" rx="${r*1.8}" ry="${r*.42}" fill="none" stroke="#e6d3a3" stroke-width="2.4" opacity=".8"/>`:''}${o.q?aT(0,-r+r*.34,'?',{fs:r*1.1,f:'#fff',fw:900,op:.85}):''}`}],
 icy:[10,o=>`<path d="M-6 0L-8 -5L-3 -9L4 -8L7 -3L3 0z" fill="#cfe3f2"/>`],
 orbit:[0,o=>`<ellipse cx="0" cy="0" rx="${o.w||120}" ry="${(o.w||120)*.32}" fill="none" stroke="#9fb6e0" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="${o.dash?'4 6':'none'}"/>`],
 telescope:[50,o=>`${kSh(16)}<path d="M-12 0L0 -22L12 0M0 -22V0" stroke="#9aa3b2" stroke-width="2.4" fill="none"/><g transform="translate(0 -24) rotate(-32)"><rect x="-26" y="-6" width="46" height="12" rx="3" fill="#d7dbe3"/><rect x="18" y="-8" width="10" height="16" rx="2" fill="#aab3c5"/></g>`]};
/* lighter ground for snow scenes: the house, ruin and pine parts get snow on their tops */
SC.kit=o=>{const tn=ATONE,sk=kSky(o.sky,tn),S=KSKY[sk],st=KSET[o.set]||KSET.plain,sn=sk=='snow';
 const sky=`<defs>${KG('sk',S.a,S.b)}</defs><rect y="-60" width="360" height="260" fill="url(#aKsk)"/>${S.back()}`;
 const P=(Array.isArray(o.parts)?o.parts:[]).slice(0,8).filter(q=>q&&KP[q.p]).map((q,i)=>({...q,i,x:Math.max(0,Math.min(360,+q.x||0)),y:Math.max(0,Math.min(200,+q.y||st.h)),z:Math.max(.3,Math.min(2.4,+q.z||1))}));
 /* nearer things (lower on the page) are drawn last, so they stand in front */
 const parts=P.sort((a,b)=>a.y-b.y||a.i-b.i).map(q=>{const [h,f]=KP[q.p];let body='';try{body=f({...q,sn})}catch(e){body=''}
  return `<g transform="translate(${q.x} ${q.y}) scale(${q.z})">${body}</g>`+kLab(q.l,q.x,Math.max(14,q.y-h*q.z-12))}).join('');
 return sky+st.d(sn)+parts+(S.front?S.front():'')+aTag(o.tag)};
SETTING.kit='any';
/* a hero card (one of the day's top stories) shows its composed picture in a taller frame: the extra room is sky */
const HERO_VB='0 -40 360 240';
