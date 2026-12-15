
/* ---------- pictures: each one takes its story's mood ---------- */
const artT=(spec,cap,p)=>{if(!spec)return '';const tn=p?toneOf(p):'steady',pal=TPAL[tn];
 const L=p?lookOf(p):{};ATONE=tn;ABV=L.bv||0;let svg='';try{svg=ART(spec,{},spec.vb||'',cap||spec.cap||'')}finally{ATONE='steady';ABV=0}
 const bk=BACK[spec.back||L.back];if(bk&&svg){const m=svg.match(/<circle[^>]*fill="url\(#aGl[^"]*\)"[^>]*\/>/);if(m){const i=svg.indexOf(m[0])+m[0].length;svg=svg.slice(0,i)+bk()+svg.slice(i)}}
 if(spec.ov&&svg)svg=svg.slice(0,svg.lastIndexOf('</svg>'))+spec.ov+'</svg>';
 return `<figure class="md t-${tn}"${pal?` style="--ac:${pal.ac};--bg2:${pal.bg2};--bg3:${pal.bg3};--fg:${pal.fg}"`:''}>${svg}<i class="fx" aria-hidden="true"></i></figure>`};
const mainArt=p=>{try{const a=artFor(p),L=lookOf(p);return artT(a&&L.vb?{...a,vb:L.vb}:a,p.t,p)}catch(e){return ''}};
const pnum=v=>{const m=String(v).replace(/,/g,'').match(/([-−+]?)\s*[$€£₹]?\s*(\d+(?:\.\d+)?)\s*(.*)/);if(!m)return null;return {n:+m[2]*(m[1]=='-'||m[1]=='−'?-1:1),u:m[3].trim().toLowerCase(),s:m[1]=='+'?1:m[1]?-1:0}};
const tiles=(f,poem)=>f&&f.length?`<div class="fts" style="--n:${Math.min(f.length,poem?2:3)}">${f.slice(0,poem?4:3).map(x=>{const q=poem?null:pnum(x[1]),c=q&&q.s?(q.s>0?' up':' dn'):'';return `<div class="ft${c}"><span>${esc(x[0])}</span><b>${q&&q.s?(q.s>0?'▲ ':'▼ '):''}${esc(x[1])}</b></div>`}).join('')}</div>`:'';
const bars=f=>{const q=(f||[]).map(x=>[x,pnum(x[1])]).filter(z=>z[1]&&!z[1].s);if(q.length<2)return '';const u=q[0][1].u,same=q.filter(z=>z[1].u==u);if(same.length<2)return '';
 const mx=Math.max(...same.map(z=>Math.abs(z[1].n)));if(!mx||same.every(z=>z[1].n==same[0][1].n))return '';
 return `<div class="bars">${same.map(z=>`<div><span>${esc(z[0][0])}</span><span><s style="--w:${(Math.abs(z[1].n)/mx*82+6).toFixed(0)}%"></s><b>${esc(z[0][1])}</b></span></div>`).join('')}</div>`};
const chart=p=>{if(!p.v||!p.v.k||typeof viz!='function')return '';try{const h=chartFor(p);return h?`<div class="viz vz">${h}</div>`:''}catch(e){return ''}};
const LINKS=p=>(p.links||[]).filter(l=>l&&byKey[l.to]&&byKey[l.to].id!==p.id);
const SCAP={bg:'The scene of this story',num:'This story’s own figures over its scene',watch:'What to watch next in this story',use:'Putting this idea to use',links:'This story and the stories it connects to'};
const sectionArt=(kind,p)=>{try{return sbArt(p,kind,SCAP[kind]+': '+(p.sh||p.t))}catch(e){return kind=='bg'?mainArt(p):''}};
