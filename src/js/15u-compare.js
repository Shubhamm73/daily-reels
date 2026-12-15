/* ---------- side-by-side tables: a full story that compares three or more things shows them in one table ---------- */
function cmpTable(p){const v=p.v||{},I=Array.isArray(v.items)?v.items:[],k=v.k;if(I.length<3)return '';
 const dec=v.dec??(I.every(x=>Number.isInteger(+x.v))?0:1),fmt=x=>`${esc(v.pre||'')}${num(Math.abs(+x),dec)}${esc(v.unit||'')}`,row=(cells,x,i)=>`<tr class="${x.hi?'hi':''}" style="--i:${i}">${cells}</tr>`;
 let head='',body='',cap=v.cap||'';
 if((k=='bars'||k=='hbars')&&I.every(x=>typeof x.v=='number')){const fc=I.some(x=>x.f),S=fc?I:[...I].sort((a,b)=>b.v-a.v),top=S.reduce((m,x)=>Math.abs(x.v)>Math.abs(m.v)?x:m,S[0]),mx=Math.abs(top.v)||1;
  head=`<tr><th>${fc?'When':'#'}</th><th>${fc?'':'Name'}</th><th>Value</th><th>Share of #1</th></tr>`;
  if(fc)head=`<tr><th>When</th><th>Value</th><th></th></tr>`;
  body=S.map((x,i)=>fc?row(`<th scope="row">${esc(x.l)}${x.f?' <small>forecast</small>':''}</th><td><b>${(x.v<0?'−':'')+fmt(x.v)}</b></td><td class="cb"><i style="--w:${Math.round(100*Math.abs(x.v)/mx)}%"></i></td>`,x,i):
   row(`<td class="rk">${i+1}</td><th scope="row">${esc(x.l)}</th><td><b>${(x.v<0?'−':'')+fmt(x.v)}</b></td><td class="cb"><i style="--w:${Math.round(100*Math.abs(x.v)/mx)}%"></i><span>${x===top?'Top':Math.round(100*Math.abs(x.v)/mx)+'%'}</span></td>`,x,i)).join('')}
 else if(k=='dbars'&&I.every(x=>typeof x.v=='number')){const S=[...I].sort((a,b)=>b.v-a.v),mx=Math.max(...S.map(x=>Math.abs(x.v)))||1;
  head=`<tr><th>Name</th><th>Change</th><th></th></tr>`;
  body=S.map((x,i)=>row(`<th scope="row">${esc(x.l)}</th><td class="${x.v>0?'up':x.v<0?'dn':''}"><b>${x.v>0?'+':x.v<0?'−':''}${fmt(x.v)}</b></td><td class="cb ${x.v<0?'dn':'up'}"><i style="--w:${Math.round(100*Math.abs(x.v)/mx)}%"></i></td>`,x,i)).join('')}
 else if(k=='quad'){head=`<tr><th>Area</th><th>What</th><th>Figure</th></tr>`;
  body=I.map((x,i)=>row(`<th scope="row">${esc(x.l)}</th><td class="tx">${esc(x.s||'')}</td><td><b>${esc(String(x.v??''))}</b></td>`,x,i)).join('')}
 else if(k=='spans'&&I.every(x=>x.a&&x.b)){const D=s=>new Date(s+'T12:00:00Z'),f=s=>D(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
  head=`<tr><th>Window</th><th>From</th><th>To</th><th>Days</th></tr>`;
  body=I.map((x,i)=>row(`<th scope="row">${esc(x.l)}</th><td>${f(x.a)}</td><td>${f(x.b)}</td><td><b>${Math.round((D(x.b)-D(x.a))/864e5)+1}</b></td>`,x,i)).join('');if(v.note)cap=cap?cap+'. '+v.note:v.note}
 else return '';
 const src=(p.s&&p.s[0]&&p.s[0][0])||'';
 return `<div class="cmp"><h5>Side by side</h5><table>${cap?`<caption>${esc(cap)}</caption>`:''}<thead>${head}</thead><tbody>${body}</tbody></table>${src?`<p class="vzs">Source: ${esc(src)}</p>`:''}</div>`}
