
/* ---------- pass 3: coaching layer, philosophy, poetry ---------- */
T.philo={n:'Philosophy',bg:'#1d1440',bg2:'#3b2a7a',bg3:'#100a26',fg:'#f3f0ff',ac:'#c3a6ff',mu:'#8f80c0'};
T.veda={n:'Shastras and Vedas',bg:'#2e1805',bg2:'#6e3510',bg3:'#1c0e03',fg:'#fff4e6',ac:'#ff9f43',mu:'#c9935a'};
/* from 17 Dec: the whole economy, finance (world, country, business, personal) and Wisdom (one great work a day) */
T.macro={n:'The economy',bg:'#0b2f3a',bg2:'#176075',bg3:'#061c24',fg:'#eefaff',ac:'#4fd1c5',mu:'#7fb3bf'};
T.fin={n:'Finance',bg:'#0d2a17',bg2:'#1d5a33',bg3:'#07190d',fg:'#effbf2',ac:'#5fd38d',mu:'#7fb08f'};
T.wis={n:'Wisdom',bg:'#2b0f2e',bg2:'#5e2463',bg3:'#1a081c',fg:'#fff2fb',ac:'#ffc46b',mu:'#c08bbd'};
/* Shubham's six topics of 19 Dec (DATA-SPEC 4.1) */
T.phys={n:'Physics',bg:'#0c1f45',bg2:'#1b3f86',bg3:'#06122a',fg:'#eef4ff',ac:'#7cc4ff',mu:'#7f98c8'};
T.chem={n:'Everyday chemistry',bg:'#2a1240',bg2:'#53287a',bg3:'#180a26',fg:'#f7f0ff',ac:'#7ff0c8',mu:'#a28bc2'};
T.envs={n:'Environmental science',bg:'#0e2e22',bg2:'#1f6047',bg3:'#071b14',fg:'#effaf4',ac:'#b6e86b',mu:'#7fb39d'};
T.mnat={n:'Mother nature',bg:'#1d2a0c',bg2:'#3f5a19',bg3:'#111a06',fg:'#f6faec',ac:'#ffd27a',mu:'#a3b27f'};
T.anim={n:'Animal kingdom',bg:'#3a2208',bg2:'#764514',bg3:'#221404',fg:'#fff5e8',ac:'#ffb15c',mu:'#c49a6d'};
T.grit={n:'Manhood and mental toughness',bg:'#1f2226',bg2:'#3e454e',bg3:'#121417',fg:'#f2f4f7',ac:'#ff8a4c',mu:'#98a1ad'};
/* timeless topics (DATA-SPEC 3.2): the short cards that keep For you going after today's posts */
T.hist={n:'History',bg:'#2f2111',bg2:'#6b4a23',bg3:'#1c1309',fg:'#fbf3e6',ac:'#d4a373',mu:'#b39470'};
T.how={n:'How things work',bg:'#06302c',bg2:'#0f6159',bg3:'#031c19',fg:'#eafbf8',ac:'#2ec4b6',mu:'#6fb3aa'};
T.big={n:'Big ideas',bg:'#2f2a05',bg2:'#6b5f0b',bg3:'#1c1903',fg:'#fffbe5',ac:'#ffd400',mu:'#bfae5a'};
T.story={n:'True stories',bg:'#35170b',bg2:'#723219',bg3:'#200d06',fg:'#fff1ea',ac:'#ef8354',mu:'#c9876a'};
T.nature={n:'Nature',bg:'#0d2e12',bg2:'#1c6226',bg3:'#071b0a',fg:'#effbef',ac:'#6bd66b',mu:'#7fb381'};
T.words={n:'Words',bg:'#1d1838',bg2:'#3b3274',bg3:'#110e22',fg:'#f2f0ff',ac:'#9aa5ff',mu:'#8f8bbd'};
T.poem={n:'Poetry & shayari',bg:'#1a1020',bg2:'#3a2240',bg3:'#0d0710',fg:'#fbf3ea',ac:'#e9b872',mu:'#a88a9a'};
const HOOK=[
'Why does a bad harvest make so much of what you buy pricier?','Why can a fuel pump raise prices while a café can’t?','What did that “free” evening really cost you?',
'Why do two smart people both pick the worse deal?','Why do rival shops open right next to each other?','What’s the best strategy with someone you deal with again and again?',
'Why does losing ₹500 sting more than finding ₹500 feels good?','Why does the first number in a negotiation matter so much?','Why do you forget most of what you read within days?',
'Why do “only 2 left” signs work so well?','Would you take a surgery with 90% survival? What about 10% mortality?','Why do small yeses lead to big ones?',
'Would you pull the lever to save five lives?','What rules would you pick if you didn’t know who you’d be?','Can you be too brave, or too honest?',
'A 99% accurate test says you’re positive. Should you panic?','Which grows faster: adding a little every day, or doubling a tiny amount?','Why do waves, sound and seasons share one shape?',
'How does a computer count with only on and off?','Why does an app that’s fast with 100 users crawl with a million?','How does your phone find one contact among thousands instantly?',
'How can simple multiply-and-add learn to see a cat?','How does a model know what “it” refers to?','How does a chatbot write a whole essay one word at a time?',
'How does a model find the best answer without seeing the whole map?','Why can a model ace the practice and fail the real test?','How do you know a model really works?'];
const TRY=[
'Next time a price jumps, ask: did supply fall, or did demand rise?','Pick two things you bought this week. Which would you still buy at double the price?','Before your next big purchase, name the best other use of that money.',
'Spot one place at work where everyone cutting corners leaves everyone worse off.','In your next negotiation, ask: if I change only my move, do I gain?','Open your next new working relationship by cooperating, then mirror what you get back.',
'When a choice scares you, rewrite it as what you gain, then decide again.','In your next negotiation, put a well-reasoned number on the table first.','Revisit one card from today tomorrow, then again in three days.',
'Next ad you see, name which of the six levers it pulls.','Rewrite one message you send today in the gain frame.','Ask for a small, easy first step before you ask for the big favour.',
'For your next hard call, ask: am I judging by the outcome, or by what I’d have to do?','Test one team rule: would you still agree if you were its newest member?','Pick one trait you overdo and describe its middle point.',
'When you see a scary statistic, first ask how common the thing is to begin with.','Use the rule of 72: divide 72 by a yearly growth rate to see how many years it takes to double.','Trace a circle with your finger and watch only its height: that’s a sine wave.',
'Write your age in binary using the place values 32, 16, 8, 4, 2 and 1.','For a task you repeat, ask: if the data doubled, would the work double or quadruple?','In your next script, use a dictionary for lookups instead of searching a list.',
'Think of a decision you make by weighing a few factors. That’s one neuron.','Reread a confusing sentence and find which earlier word each pronoun points to.','Give a chatbot clear context first; it shapes every word that follows.',
'Improve one habit in small steps, check the result, and adjust, like a gradient step.','When you learn a rule, test it on a fresh example you haven’t seen.','Before you trust a result, keep one example aside that you never used to build it.'];
LESSONS.forEach((p,i)=>{p.hook=HOOK[i];p.try=TRY[i]});
LESSONS.push(
 {tp:'philo',t:'Stoicism: split what you control from what you don’t',hook:'Why does traffic wreck your mood but not the person next to you?',
  b:'The Stoic Epictetus taught that some things are up to us, like our choices, effort and reactions, and most things are not, like other people and outcomes. Peace comes from putting your energy only into the first circle.',
  key:'You can’t choose what happens, but you can choose your response.',try:'Tonight, list what worried you today in two columns: in my control, and not.',
  v:{k:'rings',inner:'Your choices, effort, reactions',outer:'Others, outcomes, luck',li:'Up to you',lo:'Not up to you'},
  q:{q:'Your flight is delayed. What would a Stoic focus on?',o:['Being angry at the airline','Using the waiting time well','Wishing it were different'],a:1,w:'The delay isn’t up to you; how you use the time is.'}},
 {tp:'philo',t:'Socratic questioning: ask why until it holds',hook:'How sure are you of the thing you’re most sure of?',
  b:'Socrates tested beliefs by asking simple questions in a row: what do you mean, why do you think so, what is the evidence, and what would change your mind. Weak beliefs fall apart; strong ones come out clearer.',
  key:'A belief that survives honest questions is worth keeping.',try:'Pick one strong opinion you hold and ask yourself three “why” questions about it.',
  v:{k:'steps',items:['A claim','What do you mean?','Why do you think so?','What would prove it wrong?','A sharper belief']},
  q:{q:'What is the main aim of Socratic questioning?',o:['To win the argument','To test whether a belief holds up','To memorise answers'],a:1,w:'The questions probe a belief so you keep only what survives.'}},
 {tp:'philo',t:'Existentialism: you become what you choose',hook:'Were you born to be who you are, or did you choose it?',
  b:'Jean-Paul Sartre said “existence precedes essence”: we are not born with a fixed purpose. We exist first, then define ourselves through our choices, and we are responsible for them.',
  key:'Meaning isn’t found lying around; you make it by what you do.',try:'Name one choice this week that is truly yours, and make it on purpose.',
  v:{k:'steps',items:['You exist','You choose','Choices shape you','You own who you become']},
  q:{q:'“Existence precedes essence” means…',o:['Your purpose is fixed at birth','You create your meaning through your choices','Nothing matters at all'],a:1,w:'For Sartre, we first exist, then make ourselves through what we choose.'}}
);
const POEMS=[
 {t:'A thousand desires',by:'Mirza Ghalib (1797–1869)',lines:['Hazaaron khwahishein aisi','ki har khwahish pe dam nikle','Bahut nikle mere armaan','lekin phir bhi kam nikle'],
  b:'Thousands of desires, *each one worth dying for*. Many of my hopes came true, and still they felt too few.',key:'Wanting more is human. Notice one wish that already came true, and let it count.'},
 {t:'The unspoken weight',by:'Original for Sutras',lines:['Jo dard kabhi kaha nahin,','woh chehre pe likha raha','Hum muskura ke chal diye,','aur dil akela raha'],
  b:'The pain I never spoke *stayed written on my face*. I smiled and walked on, and my heart stayed alone.',key:'Strength isn’t silence. Tell one friend how you really are this week.'},
 {t:'Foolish heart',by:'Mirza Ghalib (1797–1869)',lines:['Dil-e-naadaan tujhe hua kya hai','Aakhir is dard ki dawa kya hai'],
  b:'Foolish heart, *what has happened to you*? What, after all, is the cure for this pain?',key:'Naming a feeling is the first step to easing it. Say it plainly, to yourself or someone you trust.'},
 {t:'The whole garden knows',by:'Mir Taqi Mir (1723–1810)',lines:['Patta patta boota boota','haal hamaara jaane hai','Jaane na jaane gul hi na jaane','baagh to saara jaane hai'],
  b:'Every leaf and every bud knows the state I’m in. Only the flower may not know; *the whole garden does*.',key:'The one we most want to notice us is sometimes the last to. Your worth doesn’t wait on them.'},
 {t:'Looking for the bad',by:'Kabir (15th century)',lines:['Bura jo dekhan main chala,','bura na milya koye','Jo dil khoja aapna,','mujhse bura na koye'],
  b:'I went looking for the bad and found no one. When I searched my own heart, I found *no one worse than me*.',key:'Before you judge someone today, look honestly at your own part.'},
 {t:'Slowly, O mind',by:'Kabir (15th century)',lines:['Dheere dheere re mana,','dheere sab kuch hoye','Maali seenche sau ghada,','ritu aaye phal hoye'],
  b:'Slowly, O mind, everything happens slowly. The gardener pours a hundred pots, but *fruit comes only in its season*.',key:'Growth in life and in relationships takes seasons. Keep watering.'}
].map(p=>({...p,tp:'poem'}));
Object.assign(V,{
 rings(p){return S(`<circle class="pop" ${D(.1)} cx="180" cy="140" r="122" fill="var(--fg)" fill-opacity=".06" stroke="var(--fg)" stroke-opacity=".35" stroke-dasharray="4 6"/><g class="spin" style="animation-duration:50s"><circle cx="180" cy="140" r="122" fill="none" stroke="var(--mu)" stroke-opacity=".5" stroke-dasharray="2 14" stroke-width="3"/></g>
  <circle class="pop" ${D(.45)} cx="180" cy="140" r="62" fill="var(--ac)"/><circle class="pulse" cx="180" cy="140" r="62" fill="none" stroke="var(--ac)" stroke-width="2"/>
  <text class="t" x="180" y="136" text-anchor="middle" style="fill:var(--bg3);font-weight:700">${esc(p.li||'Up to you')}</text><text class="ts" x="180" y="154" text-anchor="middle" style="fill:var(--bg3);opacity:.85;font-size:10.5px">${esc(String(p.inner||'').slice(0,34))}</text>
  <text class="t fade" ${D(.9)} x="180" y="42" text-anchor="middle">${esc(p.lo||'Not up to you')}</text><text class="ts fade" ${D(1)} x="180" y="60" text-anchor="middle">${esc(p.outer||'')}</text><text class="ts" x="180" y="290" text-anchor="middle">Put your energy in the inner circle</text>`)},
 steps(p){const it=(p.items||[]).slice(0,5),n=it.length||1,h=40,gap=(256-n*h)/(n-1||1);
  return S(it.map((s,i)=>{const y=14+i*(h+gap),last=i==n-1;return `${i?`<path class="draw" ${D(.15+i*.3)} pathLength="1" d="M180 ${y-gap+2} L180 ${y-2}" stroke="var(--ac)" stroke-width="2.5"/>`:''}<g class="pop" ${D(.1+i*.3)}><rect x="${last?60:80}" y="${y}" width="${last?240:200}" height="${h}" rx="${h/2}" fill="${last?'var(--ac)':'var(--fg)'}" fill-opacity="${last?1:.1}" stroke="var(--fg)" stroke-opacity="${last?0:.25}"/><text class="t" x="180" y="${y+h/2+5}" text-anchor="middle" style="${last?'fill:var(--bg3);font-weight:700':''}">${esc(s)}</text></g>`}).join(''))}
});
