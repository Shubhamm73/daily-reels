/* ---------- pacing on For you (mockup "Pacing", his pick 18 Dec) ----------
   Never three hard-news cards in a row, and after a sombre story the next card is a lighter one. Hard news is a
   news or world story whose tone is not good news or hopeful; lighter is anything else (a lesson, a poem, a
   timeless card, markets, good news). Only today's run is paced: the cards carried from earlier days keep their order,
   and a card that must stay where it is (a review) is never moved. A lighter card is pulled forward, nothing is dropped. */
const paceHard=p=>!!p&&(p._k=='news'||p._k=='world')&&!/^(upbeat|hopeful)$/.test(toneOf(p));
const paceHeavy=p=>!!p&&paceHard(p)&&toneOf(p)=='grim';
function paceList(L){const end=L.findIndex(p=>CY.has(p.id));const n=end<0?L.length:end;
 for(let i=0;i<n;i++){const p=L[i];if(!paceHard(p))continue;
  const run=i>=2&&paceHard(L[i-1])&&paceHard(L[i-2]),after=i>=1&&paceHeavy(L[i-1]);if(!run&&!after)continue;
  let j=i+1;while(j<n&&(paceHard(L[j])||L[j]._rev))j++;if(j>=n)break;
  const [q]=L.splice(j,1);L.splice(i,0,q)}
 return L}
{const _c=compose;compose=function(){const r=_c.apply(this,arguments);if(state.f==='all'&&r&&Array.isArray(r.list))paceList(r.list);return r}}
