
/* ---------- topics and palettes ---------- */
const T={
 news:{n:'World news',bg:'#10294a',bg2:'#1f4f8a',bg3:'#0a1a30',fg:'#f4f6fb',ac:'#ff6b6b',mu:'#7f9cc4'},
 markets:{n:'Markets',bg:'#08312a',bg2:'#11604f',bg3:'#041c17',fg:'#eefaf5',ac:'#7ee0b5',mu:'#6fae98'},
 micro:{n:'Microeconomics',bg:'#3d2706',bg2:'#7a4f0c',bg3:'#241603',fg:'#fff6e3',ac:'#ffc94d',mu:'#c9a35a'},
 game:{n:'Game theory',bg:'#0f3440',bg2:'#1f6274',bg3:'#08202a',fg:'#eef7f9',ac:'#f4a261',mu:'#78a9b8'},
 psych:{n:'Psychology',bg:'#4a1a10',bg2:'#8d3a22',bg3:'#2c0f09',fg:'#fff1ec',ac:'#ff9f7a',mu:'#d08b74'},
 pers:{n:'Persuasion',bg:'#45061a',bg2:'#86123a',bg3:'#29030f',fg:'#fff0f2',ac:'#ffb4a2',mu:'#c97a8e'},
 ethics:{n:'Ethics',bg:'#2a2622',bg2:'#55493a',bg3:'#191613',fg:'#f6f1e7',ac:'#e8c98a',mu:'#a89a82'},
 math:{n:'Mathematics',bg:'#07305e',bg2:'#0f5aa8',bg3:'#041c38',fg:'#f2f7ff',ac:'#ffd23f',mu:'#7fa8dc'},
 cs:{n:'Computers',bg:'#141518',bg2:'#2a3340',bg3:'#0b0c0e',fg:'#eef2f6',ac:'#5ec8f2',mu:'#7c8796'},
 ai:{n:'Artificial intelligence',bg:'#4e0c27',bg2:'#962054',bg3:'#2e0616',fg:'#fff0f5',ac:'#ff8fb1',mu:'#d07a9a'},
 ml:{n:'Machine learning',bg:'#073d37',bg2:'#0f6e63',bg3:'#032420',fg:'#effbf8',ac:'#ffd166',mu:'#6fb8ad'}
};
const MKRE=/\*([^*\n]{1,60})\*/g,unmk=s=>String(s??'').replace(MKRE,'$1');
const esc=s=>unmk(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(v,d=0)=>Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const F=(f,n=48)=>Array.from({length:n+1},(_,i)=>[i/n,f(i/n)]);
