
/* ---------- a post's full page: each part has its own picture ---------- */
function page(p){const t=TOP[p._k]||TOP.news,dt=p.dt||{},isL=p._k=='lessons',isP=p._k=='poems',S=[];
 if(dt.d)S.push({l:dt.d.h||(isP?'Behind the poem':'The background'),h:sectionArt('bg',p)+`<p>${hl(sents(dt.d.p).join(' '))}</p>${(dt.d.pts||[]).length?`<ol class="tln">${dt.d.pts.map((x,i)=>`<li><em>${i+1}</em><span>${hl(x)}</span></li>`).join('')}</ol>`:''}`});
 const ch=isP?'':chart(p);
 if(dt.n)S.push({l:dt.n.h||(isP?'Words to know':isL?'Worked example':'By the numbers'),h:sectionArt('num',p)+tiles(dt.n.f,isP)+ch+(isP||ch?'':bars(dt.n.f))+(dt.n.p?`<p class="sp">${hl(sents(dt.n.p).join(' '))}</p>`:'')});
 else if(ch)S.push({l:isL?'In one picture':'By the numbers',h:sectionArt('num',p)+ch+(isL?'':tiles(p.facts))});
 const W=(dt.w&&dt.w.pts)||[];
 if(W.length||p.why||(isP&&p.take))S.push({l:(dt.w&&dt.w.h)||(isP?'Sit with it':isL?'Where you’ll see it':'What to watch'),h:sectionArt('watch',p)+(!isL&&!isP&&p.why?`<div class="why"><b class="wh">Why it matters</b>${hl(p.why)}</div>`:'')+(isP&&p.take?`<div class="why"><b class="wh">Take with you</b>${hl(p.take)}</div>`:'')+(W.length?`<ol class="tln">${W.map(x=>`<li><em>${ic(pico(x))}</em><span>${hl(x)}</span></li>`).join('')}</ol>`:'')});
 const L=LINKS(p);
 if(isL)S.push({l:'Use it',h:sectionArt('use',p)+(p.try?`<div class="why"><b class="wh">Try it today</b>${hl(p.try)}</div>`:'')+(p.q?`<div class="quiz" id="qz"><p>${esc(p.q.q)}</p>${p.q.o.map((o,i)=>`<button data-i="${i}"><i>${'ABCD'[i]}</i><span>${esc(o)}</span></button>`).join('')}<p class="ex" aria-live="polite"></p></div>`:'')});
 if(L.length)S.push({l:'Where it leads',h:sectionArt('links',p)+L.map(l=>{const q=prep(byKey[l.to]),tq=TOP[q._k]||TOP.news;return `<button class="lk" data-go="${esc(q.id)}" style="${vars(tq)}"><div class="av">${ic(tq.ic)}</div><span><small>${esc(l.r||tq.n)}</small><b>${esc(q.t)}</b></span></button>`}).join('')});
 const sn={},src=[...(p.s||[]),...((dt.s)||[])].filter(s=>s&&ok(s[1])&&!sn[s[1]]&&(sn[s[1]]=1)).slice(0,6);
 const top=isP?`<div class="pq">${(p.lines||[]).map(esc).join('<br>')}<cite>${esc(p.by||'')}</cite></div><h1>${kin(p,p.t)}</h1><p>${hl(p.b||'')}</p>`
  :`${isL&&p.hook?`<p class="hk">${esc(p.hook)}</p>`:''}<h1>${kin(p,p.t)}</h1><p>${hl(p.b||'')}</p>${p.qt?`<blockquote class="pq pqx">${esc(p.qt.q)}${p.qt.by?`<cite>${esc(p.qt.by)}</cite>`:''}</blockquote>`:''}${isL&&p.take?`<div class="why"><b class="wh">Remember</b>${hl(p.take)}</div>`:tiles(p.facts)}`;
 const tn=toneOf(p);
 return `<div class="dhd"><button class="back" aria-label="Back">${ic('back')}</button><div class="dht"><b>${esc(t.n)}</b><small>${S.length+1} parts${p.sh?' · '+esc(p.sh):''}</small></div><span class="tone t-${tn}">${TNAME[tn]}</span></div>
 <div class="dbody"><div class="dtop"><div class="ph1"><b>${esc(t.n)}</b><span class="hd">@${t.h}</span><span>·</span><span>${esc(whenOf(p))}</span></div>${top}
 <div class="acts dacts">${p.q?`<button class="act qz">${ic('target')}<span>Quiz</span></button>`:''}<button class="act sv${saved[p.id]?' on':''}" aria-label="Save" aria-pressed="${!!saved[p.id]}">${ic('heartf')}<span>${saved[p.id]?'Saved':'Save'}</span></button><button class="act sh" aria-label="Share">${ic('share')}<span>Share</span></button></div></div>
 ${S.length?`<nav class="prog">${S.map((s,i)=>`<button data-s="${i}">${esc(s.l)}</button>`).join('')}</nav>`:''}
 ${S.map((s,i)=>`<section class="dsec" data-s="${i}"><h4><i>${i+1}</i>${esc(s.l)}</h4>${s.h}</section>`).join('')}
 ${src.length?`<div class="srcs"><small>Sources</small>${src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])} ↗</a>`).join('')}</div>`:''}
 <div class="dend">${ic('chk')}<span>That’s the whole story.</span></div></div>`}
