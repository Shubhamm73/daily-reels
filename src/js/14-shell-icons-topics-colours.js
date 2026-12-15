
/* ---------- shell: icons, topics, colours ---------- */
const X={home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',share:'<path d="M4 13v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M12 3v12M7 8l5-5 5 5"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',mark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
 heartf:'<path d="M12 20s-7-4.4-9-8.6C1.6 8.4 3.4 5 6.8 5c2 0 3.4 1.2 5.2 3 1.8-1.8 3.2-3 5.2-3 3.4 0 5.2 3.4 3.8 6.4C19 15.6 12 20 12 20z"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',arch:'<path d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4M12 8v4l3 2"/>',
 full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',upa:'<path d="M12 19V5M6 11l6-6 6 6"/>',chk:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 dl:'<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',share2:'<path d="M12 15V3M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>',dots:'<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>',
 logo:'<rect x="3.5" y="3.5" width="17" height="17" rx="5.5"/><path d="M8 9h8M8 12h8M8 15h5"/>'};
const ic=(k,c)=>`<svg class="i${c?' '+c:''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${X[k]||IIC[k]||IIC.target}</svg>`;
const TOP={news:{n:'World news',h:'news',ac:'#7c9cff',bg2:'#1b2340',bg3:'#121933',ic:'globe'},markets:{n:'Markets',h:'markets',ac:'#3ddc97',bg2:'#13302a',bg3:'#0e211d',ic:'up'},
 world:{n:'World now',h:'worldnow',ac:'#4fd1e8',bg2:'#123038',bg3:'#0c2128',ic:'eye'},lessons:{n:'Lessons',h:'lessons',ac:'#ffc857',bg2:'#33280f',bg3:'#221a0a',ic:'bulb'},poems:{n:'Poetry & shayari',h:'poetry',ac:'#ff7aa8',bg2:'#351a2a',bg3:'#22101b',ic:'heart'}};
const SUBJ={micro:'Economics',game:'Game theory',psych:'Psychology',pers:'Persuasion',ethics:'Ethics',math:'Math',ml:'Machine learning',philo:'Philosophy',cs:'Computing',ai:'AI',power:'Power',hist:'History',money:'Money',stat:'Statistics',bio:'Biology',phys:'Physics'};
const MENU=[['all','For you','home'],['news','News','globe'],['markets','Markets','up'],['world','World now','eye'],['lessons','Lessons','bulb'],['poems','Poems','heart']];
const TITLE={all:'For you',news:'News',markets:'Markets',world:'World now',lessons:'Lessons',poems:'Poetry',saved:'Saved',archive:'Archive'};
const vars=t=>`--ac:${t.ac};--bg2:${t.bg2};--bg3:${t.bg3};--fg:#eef2f8;--mu:#8b98a5;--up:#00ba7c;--dn:#f4212e`;
/* headline faces: the story's mood and subject choose the font; body text stays in one readable face */
const HFONT={
 grim:["'Newsreader',Georgia,'Times New Roman',serif",600,'-.005em',1.08,'normal'],
 tense:["'Barlow Condensed','Arial Narrow',sans-serif",600,'.005em',1.16,'normal'],
 steady:["'Inter Tight',Inter,system-ui,sans-serif",700,'-.02em',1,'normal'],
 hopeful:["'Fraunces',Georgia,serif",600,'-.01em',1.04,'normal'],
 upbeat:["'Bricolage Grotesque','Inter Tight',system-ui,sans-serif",700,'-.02em',1.02,'normal'],
 think:["'Fraunces',Georgia,serif",600,'-.01em',1.04,'italic'],
 tech:["'Space Grotesk','Inter Tight',system-ui,sans-serif",600,'-.02em',1.02,'normal'],
 mind:["'Bricolage Grotesque','Inter Tight',system-ui,sans-serif",700,'-.02em',1.02,'normal'],
 poem:["'Cormorant Garamond',Georgia,serif",600,'0em',1.2,'italic'],
 numbers:["'Space Grotesk','Inter Tight',system-ui,sans-serif",600,'-.02em',1.02,'normal']};
const fontKey=p=>{if(!p)return 'steady';const k=p._k||grpOf(p);if(k=='poems')return 'poem';
 if(k=='lessons')return ['philo','ethics','hist'].includes(p.tp)?'think':['math','cs','ml','ai','stat','phys'].includes(p.tp)?'tech':'mind';
 const tn=toneOf(p);if(k=='markets'&&(tn=='steady'||tn=='hopeful'))return 'numbers';return HFONT[tn]?tn:'steady'};
const fontVars=p=>{const f=HFONT[fontKey(p)];return `--hf:${f[0]};--hw:${f[1]};--hl:${f[2]};--hs:${f[3]};--hi:${f[4]}`};
const TNAME={grim:'Sombre',tense:'Tense',steady:'Steady',hopeful:'Hopeful',upbeat:'Good news'};
/* every post gets its group and, for starter lessons, its detail pages */
const prep=p=>{if(!p||p._k)return p;p._k=grpOf(p);p._id=p.id;if(!p.dt&&typeof DTL!='undefined'&&DTL[p.t])p.dt=DTL[p.t];return p};
let byKey={},KN=new Map();
const byId=id=>KN.get(id)||state.posts.find(p=>p.id===id);
