
/* ---------- backdrops: set pieces drawn behind a scene, so scenes that share a subject still look different ---------- */
const BACK={
 skyline:()=>`<g opacity=".13" fill="var(--fg)">${[[8,60],[34,84],[60,48],[78,96],[108,66],[132,40],[150,78],[176,58],[196,90],[222,50],[244,72],[268,100],[292,62],[318,82],[338,54]].map(([x,h],i)=>`<rect x="${x}" y="${176-h}" width="${18+(i%3)*4}" height="${h}" rx="1.5"/>`).join('')}</g>`,
 hills:()=>`<path d="M0 150Q60 104 130 138T260 124T360 132V200H0z" fill="var(--fg)" opacity=".07"/><path d="M0 166Q90 132 170 156T360 146V200H0z" fill="var(--fg)" opacity=".06"/>`,
 window:()=>`<g opacity=".16" fill="none" stroke="var(--fg)" stroke-width="3"><rect x="22" y="18" width="104" height="82" rx="4"/><path d="M74 18V100M22 59H126"/></g><rect x="22" y="18" width="104" height="82" rx="4" fill="var(--fg)" opacity=".04"/>`,
 shelf:()=>`<g opacity=".15">${[40,74,108].map(y=>`<path d="M250 ${y}H350" stroke="var(--fg)" stroke-width="3"/>${[0,1,2,3,4,5].map(i=>`<rect x="${256+i*14+(y%3)}" y="${y-22+(i%2)*4}" width="10" height="${22-(i%2)*4}" rx="1" fill="var(--fg)" opacity="${.5+(i%3)*.2}"/>`).join('')}`).join('')}</g>`,
 clouds:()=>`<g fill="var(--fg)" opacity=".08">${[[60,40,1],[200,26,.8],[300,58,1.1]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="12"/><ellipse cx="-14" cy="-8" rx="16" ry="12"/><ellipse cx="12" cy="-10" rx="18" ry="14"/></g>`).join('')}</g>`,
 grid:()=>`<g stroke="var(--fg)" stroke-opacity=".07">${Array.from({length:13},(_,i)=>`<path d="M${180+(i-6)*12} 96L${180+(i-6)*70} 200"/>`).join('')}${[112,130,152,178].map(y=>`<path d="M0 ${y}H360"/>`).join('')}</g>`,
 arches:()=>`<g opacity=".12" fill="none" stroke="var(--fg)" stroke-width="2.5">${[30,98,166,234,302].map(x=>`<path d="M${x} 176V92Q${x+24} 62 ${x+48} 92V176"/>`).join('')}<path d="M10 176H350"/></g>`,
 rays:()=>`<g stroke="var(--ac)" stroke-opacity=".1" stroke-width="10">${Array.from({length:7},(_,i)=>{const a=(.55+i*.13)*Math.PI;return `<path d="M280 46L${(280+Math.cos(a)*420).toFixed(0)} ${(46+Math.sin(a)*420).toFixed(0)}"/>`}).join('')}</g>`,
 stars:()=>`<g fill="#fff">${Array.from({length:26},(_,i)=>`<circle cx="${(i*71+19)%360}" cy="${(i*43+7)%110}" r="${i%5?.8:1.4}" opacity="${.25+(i%4)*.12}"/>`).join('')}</g>`,
 water:()=>`<g fill="none" stroke="var(--fg)" stroke-opacity=".1" stroke-width="2">${[120,134,148].map((y,i)=>`<path d="M0 ${y}Q30 ${y-5} 60 ${y}T120 ${y}T180 ${y}T240 ${y}T300 ${y}T360 ${y}"/>`).join('')}</g>`,
 mesh:()=>`<g stroke="var(--fg)" stroke-opacity=".08" fill="var(--fg)" fill-opacity=".1">${[[30,30],[90,60],[60,110],[150,40],[230,30],[300,70],[330,20],[260,110]].map(([x,y],i,a)=>`<path d="M${x} ${y}L${a[(i+1)%a.length][0]} ${a[(i+1)%a.length][1]}"/><circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
 plain:()=>''};
const BACK_TONE={grim:['plain','skyline','clouds','grid','arches','water'],tense:['skyline','grid','clouds','arches','mesh','water','plain'],
 steady:['window','shelf','grid','hills','mesh','skyline','clouds','arches','water','plain'],hopeful:['rays','hills','clouds','window','water','mesh','plain'],upbeat:['rays','hills','stars','clouds','mesh','window','plain']};
/* where each scene happens, so a backdrop never puts a bookshelf in space or a window on a beach */
const SETTING={board:'in',chalk:'in',code:'in',mind:'in',duo:'in',dial:'in',council:'in',lock:'in',chip:'in',fbook:'in',fdesk:'in',
 bank:'land',blast:'land',capitol:'land',factory:'land',meet:'land',peace:'land',road:'land',summit:'land',vote:'land',deal:'land',garden:'land',poem:'land',sunlight:'land',seasons:'land',
 dig:'desert',ship:'sea',strait:'sea',oil:'sea',climate:'sea',space:'space',stars:'space',moon:'space'};
const BACK_SET={in:['window','shelf','grid','mesh','plain'],land:['skyline','hills','clouds','rays','arches','grid','plain'],desert:['hills','clouds','rays','plain'],
 sea:['water','clouds','rays','hills','plain'],space:['stars','mesh','plain'],any:['grid','mesh','rays','clouds','skyline','hills','plain']};
const backOpts=(scene,tone)=>{const set=BACK_SET[SETTING[scene]||'any'].filter(b=>!(scene=='code'&&b=='window')),t=BACK_TONE[tone]||BACK_TONE.steady,both=t.filter(b=>set.includes(b));
 return both.length>1?both:set.filter(b=>!((tone=='grim'||tone=='tense')&&b=='rays'))};
const CROPS=['','0 0 252 140','108 0 252 140','54 30 252 140','0 54 252 140','108 60 252 140'];
/* framings for the full page: each section looks at a different part of the card's own scene */
const SECCROP=['0 0 230 128','130 0 230 128','64 34 230 128','0 70 230 128','130 72 230 128','24 14 300 167','60 0 240 133'];
