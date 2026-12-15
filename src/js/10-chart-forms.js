
/* ---------- chart forms ---------- */
const FAM=v=>!v||!v.k?'':v.k=='stat'?'stat':v.k=='steps'?'steps':(v.k=='bars'||v.k=='hbars')&&Array.isArray(v.items)&&v.items.length>=2&&v.items.every(i=>+i.v>=0)?'qty':'';
const niceMax=v=>{v=Math.abs(+v)||1;const e=Math.pow(10,Math.floor(Math.log10(v))),m=v/e;return (m<=1?1:m<=2?2:m<=5?5:10)*e*(m==1||m==2||m==5||m==10?1.0001:1)};
const vtxt=(p,v)=>`${esc(p.pre||'')}${num(v,p.dec||0)}${esc(p.suf||p.unit||'')}`;
const sLab=(p,y)=>`<text class="t" x="180" y="${y}" text-anchor="middle" style="font-size:${fsFit(p.l||'',14,330).toFixed(1)}px">${esc(fit(p.l,60))}</text>`;
const CF={
 /* single number */
 ring:p=>V.stat(p),
 meter:p=>{const v=+p.v||0,mx=+p.of||niceMax(v)*1.15,f=Math.min(1,v/mx),x0=34,w=292,tk=[0,.25,.5,.75,1];
  return S(`<text class="tb" x="${x0}" y="104" style="font-size:${Math.min(52,statFs(p)+4)}px" ${cnt(v,p.dec||0,p.pre||'',p.suf||'')}>${vtxt(p,v)}</text>
  <rect x="${x0}" y="140" width="${w}" height="22" rx="11" fill="var(--fg)" fill-opacity=".09"/><rect class="grow" ${D(.2)} x="${x0}" y="140" width="${(w*f).toFixed(1)}" height="22" rx="11" fill="var(--ac)" style="transform-origin:${x0}px 151px"/>
  ${tk.map(t=>`<path d="M${(x0+w*t).toFixed(1)} 170v8" stroke="var(--fg)" stroke-opacity=".35" stroke-width="2"/><text class="ts" x="${(x0+w*t).toFixed(1)}" y="196" text-anchor="middle">${esc(p.pre||'')}${num(mx*t,mx*t<10&&t?1:0)}</text>`).join('')}
  <path class="fade" ${D(1)} d="M${(x0+w*f).toFixed(1)} 128l-7 -10h14z" fill="var(--ac)"/>${sLab(p,246)}`)},
 dots:p=>{const v=+p.v||0,u=niceMax(v/40)/1.0001,n=Math.min(60,Math.round(v/u)),cols=12,r=8.5,g=24,x0=180-(cols-1)*g/2,rows=Math.ceil(n/cols);
  return S(`<text class="tb" x="180" y="56" text-anchor="middle" style="font-size:${Math.min(40,statFs(p))}px" ${cnt(v,p.dec||0,p.pre||'',p.suf||'')}>${vtxt(p,v)}</text>
  ${Array.from({length:n},(_,i)=>`<circle class="pop" ${D(.15+i*.018)} cx="${x0+(i%cols)*g}" cy="${92+Math.floor(i/cols)*g}" r="${r}" fill="var(--ac)" fill-opacity="${.55+((i*7)%5)*.09}"/>`).join('')}
  <text class="ts" x="180" y="${92+rows*g+4}" text-anchor="middle">Each dot is ${esc(p.pre||'')}${num(u,u<10?1:0)}${esc(p.suf||'')}</text>${sLab(p,Math.min(282,92+rows*g+32))}`)},
 blocks:p=>{const v=+p.v||0,mx=+p.of||niceMax(v),n=10,k=Math.max(1,Math.round(v/mx*n));
  return S(`${Array.from({length:n},(_,i)=>{const y=226-i*17,on=i<k;return `<g class="${on?'pop':''}" ${D(.1+i*.08)}><rect x="40" y="${y}" width="96" height="13" rx="3" fill="${on?'var(--ac)':'none'}" fill-opacity="${on?.35+i*.06:0}" stroke="var(--fg)" stroke-opacity="${on?0:.22}" stroke-dasharray="${on?'':'4 4'}"/></g>`}).join('')}
  <text class="ts" x="88" y="54" text-anchor="middle">out of ${esc(p.pre||'')}${num(mx,0)}${esc(p.suf||'')}</text>
  <text class="tb" x="166" y="150" style="font-size:${Math.min(46,statFs(p))}px" ${cnt(v,p.dec||0,p.pre||'',p.suf||'')}>${vtxt(p,v)}</text>${wrap(p.l,22,3).map((l,i)=>`<text class="t" x="166" y="${180+i*20}">${esc(l)}</text>`).join('')}`)},
 odo:p=>{const s=`${p.pre||''}${num(+p.v||0,p.dec||0)}${p.suf||''}`.slice(0,10),n=s.length,cw=Math.min(40,300/n),x0=180-n*cw/2;
  return S(`${[...s].map((c,i)=>`<g class="pop" ${D(.1+i*.09)}><rect x="${(x0+i*cw+2).toFixed(1)}" y="70" width="${(cw-4).toFixed(1)}" height="${(cw*1.45).toFixed(1)}" rx="6" fill="var(--fg)" fill-opacity=".08" stroke="var(--ac)" stroke-opacity=".45"/><path d="M${(x0+i*cw+2).toFixed(1)} ${(70+cw*.72).toFixed(1)}h${(cw-4).toFixed(1)}" stroke="#000" stroke-opacity=".45"/><text class="tb" x="${(x0+i*cw+cw/2).toFixed(1)}" y="${(70+cw*1.06).toFixed(1)}" text-anchor="middle" style="font-size:${(cw*.82).toFixed(1)}px">${esc(c)}</text></g>`).join('')}${sLab(p,230)}`)},
 stamp:p=>S(`<g class="pop" ${D(.15)} transform="rotate(-8 180 128)"><circle cx="180" cy="128" r="96" fill="none" stroke="var(--ac)" stroke-width="5"/><circle cx="180" cy="128" r="84" fill="var(--ac)" fill-opacity=".08" stroke="var(--ac)" stroke-opacity=".5" stroke-dasharray="3 5"/>
  <text class="tb" x="180" y="${128+statFs(p)*.33|0}" text-anchor="middle" style="font-size:${Math.min(44,statFs(p))}px;fill:var(--ac)">${vtxt(p,+p.v||0)}</text></g>${sLab(p,262)}`),
 years:p=>{const v=Math.round(+p.v||0),y1=2026,y0=y1-v,x0=36,w=288;const mk=[0,.5,1];
  return S(`<path d="M${x0} 150H${x0+w}" stroke="var(--fg)" stroke-opacity=".25" stroke-width="3"/><path class="draw" ${D(.2)} pathLength="1" d="M${x0} 150H${x0+w}" stroke="var(--ac)" stroke-width="6" stroke-linecap="round"/>
  ${mk.map(t=>`<circle cx="${x0+w*t}" cy="150" r="${t==1?9:6}" fill="${t==1?'var(--ac)':'var(--bg3)'}" stroke="var(--ac)" stroke-width="3"/><text class="t" x="${x0+w*t}" y="182" text-anchor="middle">${Math.round(y0+v*t)}</text>`).join('')}
  <text class="tb" x="180" y="108" text-anchor="middle" style="font-size:44px" ${cnt(v,0,'',p.suf||'')}>${v}${esc(p.suf||'')}</text>${sLab(p,236)}`)},
 /* steps */
 pills:p=>V.steps(p),
 stairs:p=>{const it=(p.items||[]).slice(0,5),n=it.length||1,h=Math.min(46,232/n);
  return S(it.map((s,i)=>{const y=262-(i+1)*h,w=36+i*26;return `<g class="pop" ${D(.1+i*.25)}><rect x="16" y="${y.toFixed(1)}" width="${w}" height="${(h-4).toFixed(1)}" rx="5" fill="var(--ac)" fill-opacity="${.25+i*.16}"/><text class="tb" x="${16+w-14}" y="${(y+h/2+5).toFixed(1)}" text-anchor="end" style="font-size:16px">${i+1}</text>
   <text class="t" x="${24+w}" y="${(y+h/2+5).toFixed(1)}" style="font-size:${fsFit(s,14,320-w).toFixed(1)}px">${esc(fit(s,44))}</text></g>`}).join(''))},
 chev:p=>{const it=(p.items||[]).slice(0,5),n=it.length||1,h=Math.min(48,244/n-6);
  return S(it.map((s,i)=>{const y=14+i*(h+8),x=10+i*10,w=330-i*10;return `<g class="pop" ${D(.1+i*.22)}><path d="M${x} ${y}H${x+w-16}L${x+w} ${y+h/2}L${x+w-16} ${y+h}H${x}L${x+14} ${y+h/2}z" fill="var(--ac)" fill-opacity="${.12+i*.1}" stroke="var(--ac)" stroke-opacity=".5"/>
   <text class="t" x="${x+26}" y="${(y+h/2+5).toFixed(1)}" style="font-size:${fsFit(s,14,w-56).toFixed(1)}px">${esc(fit(s,46))}</text></g>`}).join(''))},
 cards:p=>{const it=(p.items||[]).slice(0,4),n=it.length,cw=162,ch=n>2?124:200;
  return S(it.map((s,i)=>{const x=14+(i%2)*(cw+8),y=(n>2?14+Math.floor(i/2)*(ch+12):40);const L=wrap(s,19,3);return `<g class="pop" ${D(.1+i*.2)}><rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="14" fill="var(--fg)" fill-opacity=".06" stroke="var(--fg)" stroke-opacity=".16"/>
   <circle cx="${x+24}" cy="${y+26}" r="13" fill="var(--ac)"/><text class="t" x="${x+24}" y="${y+31}" text-anchor="middle" style="fill:var(--bg3);font-weight:800">${i+1}</text>${L.map((l,k)=>`<text class="t" x="${x+14}" y="${y+64+k*19}">${esc(l)}</text>`).join('')}</g>`}).join(''))},
 zig:p=>{const it=(p.items||[]).slice(0,5),n=it.length||1,gy=250/n;let d='';const pts=it.map((s,i)=>[i%2?250:110,22+gy*(i+.5)]);pts.forEach(([x,y],i)=>{d+=(i?'L':'M')+x+' '+y.toFixed(1)});
  return S(`<path class="draw" ${D(.1)} pathLength="1" d="${d}" fill="none" stroke="var(--ac)" stroke-width="3" stroke-dasharray="1"/>${it.map((s,i)=>{const [x,y]=pts[i],L=wrap(s,15,2),r=i%2;return `<g class="pop" ${D(.2+i*.25)}><circle cx="${x}" cy="${y.toFixed(1)}" r="12" fill="var(--bg3)" stroke="var(--ac)" stroke-width="3"/><text class="ts" x="${x}" y="${(y+4).toFixed(1)}" text-anchor="middle" style="opacity:1;font-weight:700">${i+1}</text>
   ${L.map((l,k)=>`<text class="t" x="${r?x-20:x+20}" y="${(y+5+(k-(L.length-1)/2)*17).toFixed(1)}" text-anchor="${r?'end':'start'}" style="font-size:13px">${esc(l)}</text>`).join('')}</g>`}).join('')}`)},
 cal:p=>{const it=(p.items||[]).slice(0,5).map(s=>{const m=String(s).match(/^([^:]{1,22}):\s*(.+)$/);return m?[m[1],m[2]]:['',s]}),n=it.length||1,h=Math.min(50,250/n);
  return S(it.map(([a,b],i)=>{const y=14+i*(h+4);return `<g class="pop" ${D(.1+i*.2)}><rect x="12" y="${y}" width="112" height="${h-4}" rx="9" fill="var(--ac)" fill-opacity=".16" stroke="var(--ac)" stroke-opacity=".55"/><rect x="12" y="${y}" width="112" height="7" rx="3" fill="var(--ac)" fill-opacity=".7"/>
   <text class="t" x="68" y="${(y+h/2+6).toFixed(1)}" text-anchor="middle" style="font-size:${fsFit(a,13,100).toFixed(1)}px;font-weight:800">${esc(fit(a,20))}</text><text class="t" x="136" y="${(y+h/2+4).toFixed(1)}" style="font-size:${fsFit(b,14,214).toFixed(1)}px">${esc(fit(b,40))}</text></g>`}).join(''))},
 flow:p=>{const it=(p.items||[]).slice(0,3),n=it.length||1,bw=(336-(n-1)*22)/n;
  return S(it.map((s,i)=>{const x=12+i*(bw+22),L=wrap(s,Math.floor(bw/8),4);return `<g class="pop" ${D(.1+i*.3)}><rect x="${x.toFixed(1)}" y="70" width="${bw.toFixed(1)}" height="150" rx="16" fill="var(--fg)" fill-opacity=".06" stroke="var(--ac)" stroke-opacity="${i==n-1?.9:.35}"/>
   <text class="tb" x="${(x+bw/2).toFixed(1)}" y="112" text-anchor="middle" style="font-size:26px;fill:var(--ac)">${i+1}</text>${L.map((l,k)=>`<text class="t" x="${(x+bw/2).toFixed(1)}" y="${142+k*18}" text-anchor="middle" style="font-size:13px">${esc(l)}</text>`).join('')}</g>${i<n-1?`<path class="fade" ${D(.4+i*.3)} d="M${(x+bw+4).toFixed(1)} 145h12m-5 -6l6 6-6 6" stroke="var(--ac)" stroke-width="2.5" fill="none"/>`:''}`}).join(''))},
 rail:p=>{const it=(p.items||[]).slice(0,5),n=it.length||1,gy=246/n;
  return S(`<path d="M40 ${20+gy/2}V${20+gy*(n-.5)}" stroke="var(--fg)" stroke-opacity=".2" stroke-width="3"/><path class="draw" ${D(.1)} pathLength="1" d="M40 ${20+gy/2}V${20+gy*(n-.5)}" stroke="var(--ac)" stroke-width="3" stroke-dasharray="1"/>${it.map((s,i)=>{const y=20+gy*(i+.5),L=wrap(s,34,2);return `<g class="pop" ${D(.2+i*.22)}><circle cx="40" cy="${y.toFixed(1)}" r="${i==n-1?11:8}" fill="${i==n-1?'var(--ac)':'var(--bg3)'}" stroke="var(--ac)" stroke-width="3"/>${L.map((l,k)=>`<text class="t" x="64" y="${(y+5+(k-(L.length-1)/2)*18).toFixed(1)}" style="font-size:14px${k?';opacity:.8':''}">${esc(l)}</text>`).join('')}</g>`}).join('')}`)},
 tiles:p=>{const it=(p.items||[]).slice(0,4),n=it.length||1,tw2=(340-(n-1)*8)/n;
  return S(it.map((s,i)=>{const x=10+i*(tw2+8),hgt=110+i*30,y=250-hgt,L=wrap(s,Math.max(7,Math.floor(tw2/7.6)),5);return `<g class="pop" ${D(.1+i*.2)}><rect x="${x.toFixed(1)}" y="${y}" width="${tw2.toFixed(1)}" height="${hgt}" rx="12" fill="var(--ac)" fill-opacity="${.1+i*.12}" stroke="var(--ac)" stroke-opacity=".45"/><text class="tb" x="${(x+12).toFixed(1)}" y="${y+30}" style="font-size:22px">${i+1}</text>${L.map((l,k)=>`<text class="t" x="${(x+12).toFixed(1)}" y="${y+56+k*17}" style="font-size:12.5px">${esc(l)}</text>`).join('')}</g>`}).join(''))},
 circle:p=>{const it=(p.items||[]).slice(0,5),n=it.length||1,cx=86,cy=150,r=62;
  return S(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--ac)" stroke-opacity=".35" stroke-width="3" stroke-dasharray="6 8"/>${it.map((s,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),ly=40+i*(236/n),L=wrap(s,24,2);return `<g class="pop" ${D(.1+i*.2)}><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="var(--ac)"/><text class="t" x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}" text-anchor="middle" style="fill:var(--bg3);font-weight:800">${i+1}</text>
   <text class="t" x="172" y="${ly.toFixed(1)}" style="font-weight:800;fill:var(--ac)">${i+1}</text>${L.map((l,k)=>`<text class="t" x="190" y="${(ly+k*17).toFixed(1)}" style="font-size:13px">${esc(l)}</text>`).join('')}</g>`}).join('')}`)},
 thermo:p=>{const v=+p.v||0,mx=+p.of||niceMax(v)*1.1,f=Math.min(1,v/mx),h=190,y0=40;
  return S(`<rect x="70" y="${y0}" width="34" height="${h}" rx="17" fill="var(--fg)" fill-opacity=".08" stroke="var(--fg)" stroke-opacity=".25"/><circle cx="87" cy="${y0+h+10}" r="26" fill="var(--ac)"/><rect class="grow" ${D(.2)} x="78" y="${(y0+h*(1-f)).toFixed(1)}" width="18" height="${(h*f+10).toFixed(1)}" rx="9" fill="var(--ac)" style="transform-origin:87px ${y0+h}px"/>
  ${[0,.5,1].map(t=>`<path d="M108 ${(y0+h*(1-t)).toFixed(1)}h10" stroke="var(--fg)" stroke-opacity=".4" stroke-width="2"/><text class="ts" x="124" y="${(y0+h*(1-t)+4).toFixed(1)}">${esc(p.pre||'')}${num(mx*t,0)}</text>`).join('')}
  <text class="tb" x="190" y="146" style="font-size:${Math.min(42,statFs(p))}px" ${cnt(v,p.dec||0,p.pre||'',p.suf||'')}>${vtxt(p,v)}</text>${wrap(p.l,20,3).map((l,i)=>`<text class="t" x="190" y="${176+i*19}">${esc(l)}</text>`).join('')}`)},
 stack:p=>{const it=(p.items||[]).slice(0,6),tot=it.reduce((a,d)=>a+(+d.v||0),0)||1,x0=20,w=320;let x=x0;
  return S(`${it.map((d,i)=>{const ww=w*(+d.v||0)/tot,r=`<rect class="pop" ${D(.1+i*.12)} x="${x.toFixed(1)}" y="60" width="${Math.max(2,ww-3).toFixed(1)}" height="54" rx="8" fill="var(--ac)" fill-opacity="${d.hi?1:.75-i*.1}"/>`;x+=ww;return r}).join('')}
  ${it.map((d,i)=>`<g class="fade" ${D(.5+i*.1)}><rect x="20" y="${140+i*24}" width="14" height="14" rx="3" fill="var(--ac)" fill-opacity="${d.hi?1:.75-i*.1}"/><text class="t" x="44" y="${152+i*24}" style="font-size:13.5px">${esc(fit(d.l,28))}</text><text class="t" x="340" y="${152+i*24}" text-anchor="end" style="font-weight:800">${vtxt(p,+d.v||0)}</text></g>`).join('')}<text class="ts" x="20" y="44">Side by side, out of a combined ${esc(p.pre||'')}${num(tot,p.dec||0)}${esc(p.unit||'')}</text>`)},
 slope:p=>{const it=(p.items||[]).slice(0,6),n=it.length,mx=Math.max(...it.map(i=>+i.v||0))*1.15||1,x=i=>40+i*(280/Math.max(1,n-1)),y=v=>230-(+v||0)/mx*180;
  return S(`<path d="M24 232H336" stroke="var(--fg)" stroke-opacity=".2"/><path class="draw" ${D(.1)} pathLength="1" d="M${it.map((d,i)=>x(i).toFixed(1)+' '+y(d.v).toFixed(1)).join('L')}" fill="none" stroke="var(--ac)" stroke-width="4" stroke-linejoin="round" stroke-dasharray="1"/>
  ${it.map((d,i)=>`<g class="pop" ${D(.3+i*.2)}><circle cx="${x(i).toFixed(1)}" cy="${y(d.v).toFixed(1)}" r="${d.hi?9:7}" fill="${d.hi?'var(--ac)':'var(--bg3)'}" stroke="var(--ac)" stroke-width="3"/><text class="t" x="${x(i).toFixed(1)}" y="${(y(d.v)-16).toFixed(1)}" text-anchor="middle" style="font-weight:800">${vtxt(p,+d.v||0)}</text>${wrap(d.l,Math.max(8,Math.floor(280/Math.max(1,n-1)/7.4)),2).map((l,k)=>`<text class="ts" x="${x(i).toFixed(1)}" y="${252+k*15}" text-anchor="middle">${esc(l)}</text>`).join('')}</g>`).join('')}`)},
 /* comparing amounts */
 bars:p=>V.bars(p),
 hbars:p=>V.hbars(p),
 lolli:p=>{const it=(p.items||[]).slice(0,6),n=it.length,mx=Math.max(...it.map(i=>+i.v||0))*1.12||1,gw=300/n;
  return S(`<path d="M24 236H336" stroke="var(--fg)" stroke-opacity=".25"/>${it.map((d,i)=>{const x=30+gw*(i+.5),y=236-(+d.v||0)/mx*176;return `<g class="pop" ${D(.1+i*.15)}><path d="M${x.toFixed(1)} 236V${y.toFixed(1)}" stroke="${d.hi?'var(--ac)':'var(--fg)'}" stroke-opacity="${d.hi?1:.45}" stroke-width="3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${d.hi?12:9}" fill="${d.hi?'var(--ac)':'var(--bg3)'}" stroke="${d.hi?'var(--ac)':'var(--fg)'}" stroke-width="3"/>
   <text class="t" x="${x.toFixed(1)}" y="${(y-20).toFixed(1)}" text-anchor="middle" style="font-weight:800">${vtxt(p,+d.v||0)}</text>${wrap(d.l,Math.max(8,Math.floor(gw/7.4)),2).map((l,k)=>`<text class="ts" x="${x.toFixed(1)}" y="${256+k*15}" text-anchor="middle">${esc(l)}</text>`).join('')}</g>`}).join('')}`)},
 bubbles:p=>{const it=(p.items||[]).slice(0,4),n=it.length,mx=Math.max(...it.map(i=>+i.v||0))||1,gw=340/n,R=Math.min(78,gw/2-6);
  return S(it.map((d,i)=>{const r=Math.max(14,R*Math.sqrt((+d.v||0)/mx)),x=10+gw*(i+.5);return `<g class="pop" ${D(.1+i*.18)}><circle cx="${x.toFixed(1)}" cy="${(170-r).toFixed(1)}" r="${r.toFixed(1)}" fill="var(--ac)" fill-opacity="${d.hi?.55:.18}" stroke="var(--ac)" stroke-opacity=".7"/>
   <text class="t" x="${x.toFixed(1)}" y="${(170-r+5).toFixed(1)}" text-anchor="middle" style="font-weight:800;font-size:${Math.min(15,Math.max(10,r/2.6)).toFixed(1)}px">${vtxt(p,+d.v||0)}</text>${wrap(d.l,Math.max(8,Math.floor(gw/7.4)),2).map((l,k)=>`<text class="ts" x="${x.toFixed(1)}" y="${196+k*15}" text-anchor="middle">${esc(l)}</text>`).join('')}</g>`}).join(''))},
 pict:p=>{const it=(p.items||[]).slice(0,5),n=it.length,mx=Math.max(...it.map(i=>+i.v||0))||1,rh=Math.min(54,262/n);
  return S(it.map((d,i)=>{const k=Math.max(1,Math.round((+d.v||0)/mx*20)),y=14+i*rh;return `<text class="ts" x="14" y="${y+14}" style="opacity:.9">${esc(fit(d.l,34))}</text><text class="t" x="346" y="${y+14}" text-anchor="end" style="font-weight:800">${vtxt(p,+d.v||0)}</text>
   ${Array.from({length:k},(_,j)=>`<rect class="pop" ${D(.1+i*.15+j*.02)} x="${14+j*16.6}" y="${y+22}" width="12" height="12" rx="3" fill="${d.hi?'var(--ac)':'var(--fg)'}" fill-opacity="${d.hi?.95:.4}"/>`).join('')}`}).join(''))},
 radial:p=>{const it=(p.items||[]).slice(0,5),n=it.length,mx=Math.max(...it.map(i=>+i.v||0))||1,cx=120,cy=150;
  return S(it.map((d,i)=>{const r=118-i*22,f=(+d.v||0)/mx*.75;const a=-Math.PI/2,b=a+f*2*Math.PI,lg=f>.5?1:0;
   const x1=cx+r*Math.cos(a),y1=cy+r*Math.sin(a),x2=cx+r*Math.cos(b),y2=cy+r*Math.sin(b);
   return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--fg)" stroke-opacity=".08" stroke-width="14"/><path class="draw" ${D(.1+i*.15)} pathLength="1" d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 ${lg} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="var(--ac)" stroke-opacity="${d.hi?1:.45}" stroke-width="14" stroke-linecap="round"/>
   <text class="ts" x="${cx+6}" y="${(cy-r+4).toFixed(1)}" style="font-size:11px;opacity:.95">${esc(fit(d.l,14))}</text><text class="t" x="250" y="${70+i*40}" style="font-weight:800">${vtxt(p,+d.v||0)}</text><text class="ts" x="250" y="${86+i*40}">${esc(fit(d.l,16))}</text>`}).join(''))},
 iso:p=>{const it=(p.items||[]).slice(0,5),n=it.length,mx=Math.max(...it.map(i=>+i.v||0))||1,gw=300/n,w=Math.min(52,gw*.55);
  return S(it.map((d,i)=>{const h=Math.max(6,(+d.v||0)/mx*170),x=30+gw*(i+.5)-w/2,y=236-h,c=d.hi?'var(--ac)':'var(--fg)';return `<g class="pop" ${D(.1+i*.15)}><path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}" fill-opacity="${d.hi?.75:.3}"/><path d="M${x+w} ${y}l12 -9v${h}l-12 9z" fill="${c}" fill-opacity="${d.hi?.5:.18}"/><path d="M${x} ${y}l12 -9h${w}l-12 9z" fill="${c}" fill-opacity="${d.hi?.95:.45}"/>
   <text class="t" x="${(x+w/2+6).toFixed(1)}" y="${(y-16).toFixed(1)}" text-anchor="middle" style="font-weight:800">${vtxt(p,+d.v||0)}</text>${wrap(d.l,Math.max(8,Math.floor(gw/7.4)),2).map((l,k)=>`<text class="ts" x="${(x+w/2).toFixed(1)}" y="${256+k*15}" text-anchor="middle">${esc(l)}</text>`).join('')}</g>`}).join(''))},
 versus:p=>{const [a,b]=p.items,ra=(+b.v||0)?(+a.v||0)/(+b.v):0,big=ra>=1?ra:ra?1/ra:0;
  return S(`${[a,b].map((d,i)=>{const x=i?270:90;return `<g class="pop" ${D(.1+i*.25)}><text class="tb" x="${x}" y="130" text-anchor="middle" style="font-size:${fsFit(vtxt(p,+d.v||0),40,160).toFixed(1)}px;${d.hi?'fill:var(--ac)':''}">${vtxt(p,+d.v||0)}</text>${wrap(d.l,18,2).map((l,k)=>`<text class="t" x="${x}" y="${164+k*19}" text-anchor="middle">${esc(l)}</text>`).join('')}</g>`}).join('')}
  <path d="M180 60V220" stroke="var(--fg)" stroke-opacity=".18" stroke-dasharray="4 6"/>${big&&isFinite(big)?`<g class="fade" ${D(.8)}><rect x="146" y="236" width="68" height="30" rx="15" fill="var(--ac)"/><text class="t" x="180" y="256" text-anchor="middle" style="fill:var(--bg3);font-weight:800">${big>=10?Math.round(big):big.toFixed(1)}×</text></g>`:''}`)}
};
/* Each family lists only forms that tell the truth about its kind of data (item 4).
   A row of steps never grows like a bar chart or loops like a cycle; a single number is never put "out of" a total it doesn't have;
   amounts are compared by length on a shared zero, never by bubble area, 3D blocks or rings. */
const FORMS={stat:['ring','odo','stamp','dots','meter','thermo','blocks','years'],steps:['rail','chev','cards','flow','pills','cal','circle'],qty:['bars','hbars','lolli','versus','stack','slope']};
const longLab=it=>it.some(d=>String(d.l||'').length>12);
function canForm(f,v){const it=v.items||[],n=it.length,anyF=it.some(d=>d.f);
 if(v.chart&&FORMS[FAM(v)]&&FORMS[FAM(v)].includes(v.chart))return f==v.chart;
 /* single number */
 if(f=='meter'||f=='thermo'||f=='blocks')return +v.of>0&&+v.v<=+v.of;
 if(f=='dots')return (+v.v||0)>=4&&!(v.dec>0)&&!/%/.test(v.suf||'')&&!v.idx;
 if(f=='years')return /yr|year/i.test(v.suf||'');
 if(f=='odo')return `${v.pre||''}${num(+v.v||0,v.dec||0)}${v.suf||''}`.length<=9;
 /* steps: a cycle only when the steps really loop; dates only when every step starts with one */
 if(f=='circle')return !!v.cycle&&n>=3&&n<=5;
 if(f=='cal')return n>=2&&it.every(s=>/^[^:]{1,22}:\s*\S/.test(String(s)));
 if(f=='cards')return n>=2&&n<=4;if(f=='flow')return n>=2&&n<=3;
 /* amounts: a forecast or estimate is drawn dashed, which the plain bars do; long names need room, so they lie down */
 if(anyF)return f=='bars';
 if(f=='hbars')return true;
 if(f=='bars'||f=='lolli')return n<=5&&!longLab(it);
 if(f=='versus')return n==2;
 if(f=='stack')return !!v.whole&&n>=2&&n<=5;
 if(f=='slope')return !!v.time&&n>=2&&n<=6;
 return true}

/* spans: periods on one time line (truce windows, years an airline flew). a and b are dates (YYYY-MM-DD) or years.
   Each period is a band on a shared scale, so lengths and gaps are true; f marks a period that is over or only planned. */
const spanT=x=>typeof x=='number'||/^\d{4}$/.test(String(x))?+x:Date.parse(String(x)+'T00:00:00Z')/864e5;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const spanLab=x=>{if(typeof x=='number'||/^\d{4}$/.test(String(x)))return String(x);const d=new Date(Date.parse(String(x)+'T00:00:00Z'));return `${MON[d.getUTCMonth()]} ${d.getUTCDate()}`};
V.spans=p=>{const it=(p.items||[]).slice(0,5),n=it.length||1,isY=it.every(d=>typeof d.a=='number'||/^\d{4}$/.test(String(d.a)));
 const t0=spanT(p.from??it[0].a),t1=spanT(p.to??it[n-1].b),day=isY?0:1,x0=24,w=312,X=t=>x0+(t-t0)/Math.max(1e-9,t1-t0+day)*w;
 const rh=Math.min(56,196/n),top=24;
 const rows=it.map((d,i)=>{const a=spanT(d.a),b=spanT(d.b)+day,y=top+i*rh,xb0=Math.max(X(a)+8,X(b)),xb=Math.min(x0+w,xb0),xa=Math.min(X(a),xb-8),hi=!!d.hi,
   col=hi?'var(--ac)':'var(--fg)',op=hi?1:d.f?.28:.55,ln=Math.round(spanT(d.b)-spanT(d.a))+(isY?0:1),len=d.n||(isY?`${ln} year${ln==1?'':'s'}`:`${ln} day${ln==1?'':'s'}`);
   return `<g class="pop" ${D(.15+i*.18)}><text class="t" x="${x0}" y="${(y+15).toFixed(1)}" style="font-weight:${hi?800:600}">${esc(fit(d.l||'',30))}</text>
   <text class="ts" x="${x0+w}" y="${(y+15).toFixed(1)}" text-anchor="end">${esc(d.s||len)}</text>
   <rect x="${x0}" y="${(y+22).toFixed(1)}" width="${w}" height="12" rx="6" fill="var(--fg)" fill-opacity=".06"/>
   <rect class="grow" ${D(.3+i*.18)} x="${xa.toFixed(1)}" y="${(y+22).toFixed(1)}" width="${(xb-xa).toFixed(1)}" height="12" rx="6" fill="${col}" fill-opacity="${op}" ${d.f?'stroke="var(--fg)" stroke-opacity=".5" stroke-dasharray="4 3"':''} style="transform-origin:${xa.toFixed(1)}px ${(y+28).toFixed(1)}px"/></g>`}).join('');
 const ay=top+n*rh+12,marks=[...new Set([p.from??it[0].a,...(p.marks||[]),p.to??it[n-1].b].map(String))];
 const ticks=marks.map(m=>{const x=X(spanT(m)+(m===String(p.to??it[n-1].b)?day:0));return `<path d="M${x.toFixed(1)} ${ay-6}v8" stroke="var(--fg)" stroke-opacity=".4" stroke-width="2"/><text class="ts" x="${x.toFixed(1)}" y="${ay+18}" text-anchor="${x<x0+20?'start':x>x0+w-20?'end':'middle'}">${esc(spanLab(m))}</text>`}).join('');
 return S(`${rows}<path d="M${x0} ${ay-2}H${x0+w}" stroke="var(--fg)" stroke-opacity=".3"/>${ticks}${p.note?`<text class="t" x="180" y="${Math.min(268,ay+46)}" text-anchor="middle" style="font-weight:700">${esc(p.note)}</text>`:''}${p.cap?`<text class="ts" x="180" y="292" text-anchor="middle">${esc(fit(p.cap,58))}</text>`:''}`)};
