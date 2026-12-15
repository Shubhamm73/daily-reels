
/* ---------- the day's allocation ---------- */
let LOOKS=new Map(),LOOKKEY='';
function assignLooks(td,dayKey){if(LOOKKEY===dayKey&&LOOKS.size)return;LOOKS=new Map();LOOKKEY=dayKey;
 const sceneN={},sceneBacks={},usedForm={},recent=[],dh=hsh(dayKey);
 for(const p of td){const a=artFor(p)||{},s=a.s||'none',tn=toneOf(p),k=sceneN[s]=(sceneN[s]||0)+1;const L={};
  const opts=BACK_TONE[tn]||BACK_TONE.steady,taken=sceneBacks[s]||(sceneBacks[s]=new Set());const st=hsh(p.id)%opts.length;
  let pick=null;for(let i=0;i<opts.length&&!pick;i++){const b=opts[(st+i)%opts.length];if(!taken.has(b)&&!recent.includes(b))pick=b}
  if(!pick)for(let i=0;i<opts.length&&!pick;i++){const b=opts[(st+i)%opts.length];if(!taken.has(b))pick=b}
  pick=pick||opts[st];taken.add(pick);recent.push(pick);if(recent.length>2)recent.shift();L.back=pick;
  L.bv=(k-1+dh)%6;L.vb=k>1?CROPS[1+((k-2+(hsh(p.id)%5))%5)]:'';
  L.scene=s;LOOKS.set(p.id,L)}
 /* charts: the cards with the fewest possible forms choose first, so every card in a family gets its own form */
 const byFam={};for(const p of td){const fam=FAM(p.v);if(fam)(byFam[fam]=byFam[fam]||[]).push({p,F:FORMS[fam].filter(f=>canForm(f,p.v))})}
 for(const fam in byFam){const u=usedForm[fam]={},list=byFam[fam].sort((a,b)=>a.F.length-b.F.length||hsh(a.p.id)-hsh(b.p.id));
  for(const {p,F} of list){if(!F.length)continue;const o=(dh+hsh(p.id))%F.length;let best=null,bn=1e9;
   for(let i=0;i<F.length;i++){const f=F[(o+i)%F.length],c=u[f]||0;if(c<bn){bn=c;best=f}}u[best]=(u[best]||0)+1;LOOKS.get(p.id).chart=best}}}
const lookOf=p=>LOOKS.get(p&&p.id)||{back:(BACK_TONE[toneOf(p)]||BACK_TONE.steady)[hsh(p&&p.id)%5],bv:hsh(p&&p.id)%6,vb:''};
function chartFor(p){const L=lookOf(p),f=L.chart;if(f&&CF[f]){try{return CF[f](p.v)}catch(e){}}return viz(p.v)}
