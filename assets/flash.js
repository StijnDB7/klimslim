/* Flash-card games: Letters, Woorden, Rekenen, Kleuren and Tellen share this code (Kleuren was made by Kaj Van der Hallen).
   The page says which one it is with <body data-game="letters|words|math|colors|count">.
   Tap the card to spin, then the parent taps Juist or Fout; the reward scene moves forward or back.
   In Rekenen the child types the answer on a number pad instead, and the game checks it (see answer()).
   Woorden can also be played as "1 minuut" (cfg.play 'minute'): read as many words as you can in one minute (see startRun()).
   The page opens with the settings sheet; Start (or Nog eens) deals the first card right away.
   Each game keeps its own settings on this device ('klimslim-letters', 'klimslim-woorden', 'klimslim-rekenen', 'klimslim-kleuren', 'klimslim-tellen').
   letters.html?leeftijd=3 (the sign in the 3-4 view on home) is Letters for a toddler: its own settings ('klimslim-letters-klein'),
   easy letters to begin with, and apart from the letter set of a bigger brother or sister (KLEIN). */
{
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const GAME=['letters','words','math','colors','count'].includes(document.body.dataset.game)?document.body.dataset.game:'letters';
const SLUG={letters:'letters',words:'woorden',math:'rekenen',colors:'kleuren',count:'tellen'},PAGE={letters:'letters.html',words:'woorden.html',math:'rekenen.html',colors:'kleuren.html',count:'tellen.html'};
const KLEIN=GAME==='letters'&&new URLSearchParams(location.search).get('leeftijd')==='3';
const KEY='klimslim-'+SLUG[GAME]+(KLEIN?'-klein':'');
/* Uitdaging (uitdaging.html, assets/uitdaging.js): ?uitdaging=spel plays this game as one round of a challenge (the winter scene,
   the challenge's options and length, snowballs instead of a score), ?uitdaging=kies only picks the options of one round.
   Either way this device's own settings, saved exercises and scores stay untouched. null: the normal game */
const CH=window.Uitdaging?Uitdaging.flash(GAME,KLEIN):null;
const ABC='abcdefghijklmnopqrstuvwxyz'.split('');
const DUO=['aa','ee','oo','uu','ie','oe','eu','ui','ij','ei','ou','au'];
const ALL=[...ABC,...DUO];
const OPS=['+','−','×','÷'];
/* Kleuren: the card shows a blob of paint, the child says its name. The Dutch name is also the id.
   These are the colours themselves (the exercise), not interface colours, so they are not tokens and do not change in dark mode. */
const COL={rood:'#e53935',blauw:'#1e6fe0',geel:'#ffd91a',groen:'#2fa84f',oranje:'#ff8a00',paars:'#8e44c9',roze:'#ff7eb6',bruin:'#8a5a2b',zwart:'#111111',wit:'#ffffff',grijs:'#8f959c'};
const COLS=Object.keys(COL);
/* Tellen: a number to name ("3") or a few things to count (assets/dingen.js). The text of a things card is "◍wortel|3" */
const TOT=[3,5,10],WAT=['both','num','count'];
const DEF={src:'gen',gen:['m','a','aa','n','s','i','k','r','p','oo','ee','t'],maxLen:4,letters:['b','d'],words:['maan','boom','kat','vis','roos','deur','huis','bal'],case:'lower',steps:8,getal:5,mix:'split',ops:['+','−'],tabs:[2],must:[],play:'steps',colors:['rood','blauw','geel','groen'],tot:5,wat:'both'};
if(KLEIN)DEF.letters=['a','i','m','o','s'];
if(KLEIN||GAME==='colors'||GAME==='count')DEF.steps=5; // the youngest: a short round

/* settings sheet: only the part for this game.
   Letters and "Woorden maken" use one letter set (LSET), so the letters a child knows are chosen in one place. */
const LPRE=`    <button data-p="b d">b d</button><button data-p="b d p q">b d p q</button><button data-p="m n u">m n u</button>
    <button data-p="oe ou au ij">oe ou au ij</button><button data-p="ij ei">ij ei</button><button data-p="ou au">ou au</button>
    <button data-p="aa ee oo uu ie oe eu ui ij ei ou au">alle klanken</button><button data-p="${ALL.join(' ')}">alle letters</button><button data-p="">Wissen</button>`;
/* Settings text: a label is enough; whatever needs explaining is in the "?" help (assets/help.js). The settings are a full screen
   (.sheet.full in base.css): a bar with the title, "?" and close, the content that scrolls, and Start (or Klaar) with the warning at the bottom. */
const SEC={
letters:`<div class="pills" id="lpre">${KLEIN?'<button data-p="a i m o s">a i m o s</button>':''}${LPRE}</div>
  <div class="chips" id="chips"></div>`,
words:`<div class="seg" id="src"><button data-s="gen">Woorden maken</button><button data-s="list">Eigen woorden</button></div>
  <div id="srcList">
    <textarea id="words" spellcheck="false" autocapitalize="off" aria-label="Eigen woorden" placeholder="Eén woord per regel (of gescheiden door komma's). Minstens 2."></textarea>
    <div class="pills" id="wpre">
      <button data-w="maan,boom,kat,vis,roos,deur,huis,bal,pop,zon">korte woorden</button>
      <button data-w="ijs,trein,koe,boek,oud,auto,fout,hout,blauw,pauw,schoen,muis">met ij oe ou au</button>
      <button data-w="bed,dak,bad,dop,bord,deeg,boot,dier">b en d</button>
    </div>
  </div>
  <div id="srcGen">
    <div class="pills" id="gpre">${LPRE}</div>
    <p class="note">Lang duwen = moet in elk woord (★)</p>
    <div class="chips" id="genChips"></div>
    <div class="row"><label for="maxLen">Hoogstens</label><select id="maxLen"><option value="2">2 letters</option><option value="3">3 letters</option><option value="4">4 letters</option><option value="5">5 letters</option></select></div>
    <p id="genPrev" class="prev"></p>
  </div>`,
math:`<div class="chips" id="ops"></div>
  <div class="row" id="nRow"><span class="lbl" id="nLbl">Sommen met</span><span class="step" role="group" aria-labelledby="nLbl"><button id="nDown" aria-label="Kleiner getal">−</button><output id="nVal" aria-live="polite"></output><button id="nUp" aria-label="Groter getal">+</button></span></div>
  <div id="mixRow"><p id="mixLbl" style="margin:10px 0 6px;font-weight:600;color:var(--ink)">Oefen</p>
    <div class="seg" id="mix" role="group" aria-labelledby="mixLbl"><button data-m="split">Splitsen</button><button data-m="tot" id="mixTot">Tot 5</button></div></div>
  <p id="nHelp" style="margin-top:6px"></p>
  <div class="row" id="tabRow"><label for="tab">Tafel van</label><input id="tab" type="text" inputmode="numeric" placeholder="6" style="width:150px"></div>
  <p id="tabHelp" style="margin-top:6px">Bv. 2, 5, 10</p>`,
colors:`<div class="pills" id="cpre">
    <button data-p="rood blauw geel groen">4 kleuren</button><button data-p="rood blauw geel groen oranje paars roze">7 kleuren</button>
    <button data-p="${COLS.join(' ')}">alle kleuren</button><button data-p="">Wissen</button>
  </div>
  <div class="chips col" id="cols"></div>`,
count:`<h3 id="totLbl" style="margin-top:4px">Tot hoeveel?</h3>
  <div class="seg" id="tot" role="group" aria-labelledby="totLbl">${TOT.map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>
  <h3 id="watLbl">Wat oefenen we?</h3>
  <div class="seg" id="wat" role="group" aria-labelledby="watLbl"><button data-w="both">Allebei</button><button data-w="num">Getallen</button><button data-w="count">Tellen</button></div>`};
const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const helpId=(document.querySelector('.bar .q')||{dataset:{}}).dataset.help||'klimslim';
$('sheet').classList.add('full');
$('sheet').innerHTML=`<div class="panel">
  <div class="sTop"><div class="sCol"><h2 id="st" tabindex="-1">${esc(document.querySelector('.bar h1').textContent)}</h2>
    <button class="icon q" data-help="${helpId}" aria-label="Uitleg">?</button><button class="icon" id="sClose" aria-label="Sluiten">${X}</button></div></div>
  <div class="sBody" id="sBody"><div class="sCol">
  <div id="keepRow" hidden><p id="keepTxt">Dit is een gedeelde oefening. Wat je hier verandert, geldt alleen nu: je eigen instellingen blijven zoals ze waren.</p>
    <div class="pills" style="margin-top:0"><button id="keepBtn">Bewaar als mijn instellingen</button></div></div>
  ${SEC[GAME]}
  ${!['letters','words'].includes(GAME)?'':`<div class="row"><label for="case">Toon als</label><select id="case"><option value="lower">klein (b)</option><option value="upper">hoofdletter (B)</option><option value="mix">allebei</option></select></div>`}
  ${GAME==='words'?`<p id="playLbl" style="margin:14px 0 6px;font-weight:600;color:var(--ink)">Spel</p>
  <div class="seg" id="play" role="group" aria-labelledby="playLbl"><button data-v="steps">Naar de finish</button><button data-v="minute">1 minuut lezen</button></div>
  <p id="playRec" style="margin-top:6px"></p>`:''}
  <div class="row" id="lenRow"><label for="len">Stappen tot de finish</label><select id="len"><option>5</option><option>8</option><option>10</option><option>15</option></select></div>
  <div class="pills" id="keepPills" style="justify-content:center;margin-top:18px"><button id="saveBtn">Bewaren</button><button id="shareBtn">Delen</button></div>
  <p id="shareMsg" style="text-align:center;margin:0"></p>
  </div></div>
  <div class="sFoot"><div class="sCol"><div class="warn" id="warn" role="alert"></div><button class="done" id="done">Start</button></div></div>
</div>`;

/* Rekenen used to have "Uitkomst van min tot max" (until v25); now one number the + and − sums are built on.
   Old settings and old links carry max: that becomes the number (2 to 20). */
function oldMax(s){if(s&&typeof s==='object'&&!('getal' in s)&&Number.isInteger(s.max))s.getal=Math.min(20,Math.max(2,s.max));return s}
/* settings from storage or from a shared link: keep only values the game understands */
function norm(s){
  const c=Object.assign({},DEF,s&&typeof s==='object'?oldMax(Object.assign({},s)):{});
  c.letters=Array.isArray(c.letters)?ALL.filter(l=>c.letters.includes(l)):[];if(c.letters.length<2)c.letters=[...DEF.letters];
  c.ops=Array.isArray(c.ops)?OPS.filter(o=>c.ops.includes(o)):[];if(!c.ops.length)c.ops=['+'];
  c.tabs=Array.isArray(c.tabs)?[...new Set(c.tabs.filter(n=>Number.isInteger(n)&&n>=1&&n<=100))]:[];if(!c.tabs.length)c.tabs=[2];
  c.words=Array.isArray(c.words)?[...new Set(c.words.filter(w=>typeof w==='string').map(w=>w.trim().slice(0,30)).filter(Boolean))].slice(0,300):[];if(c.words.length<2)c.words=[...DEF.words];
  if(![5,8,10,15].includes(c.steps))c.steps=DEF.steps;
  if(!['lower','upper','mix'].includes(c.case))c.case='lower';
  if(!(Number.isInteger(c.getal)&&c.getal>=2&&c.getal<=20))c.getal=DEF.getal;
  if(!['split','tot'].includes(c.mix))c.mix='split'; // old 'mix' (Gemengd, removed), missing or unknown: Splitsen, the closest
  delete c.min;delete c.max;
  delete c.showAns; // there used to be 'Toon het antwoord klein (voor de ouder)'
  if(!['steps','minute'].includes(c.play))c.play='steps'; // Woorden: 'minute' = read as many words as you can in 1 minute
  delete c.who; // Rekenen used to have "Ouder tikt" next to "Kind typt"; the child now always types
  if(!['list','gen'].includes(c.src))c.src='gen';
  c.gen=Array.isArray(c.gen)?ALL.filter(l=>c.gen.includes(l)):[];if(!c.gen.length)c.gen=[...DEF.gen];
  c.must=Array.isArray(c.must)?ALL.filter(l=>c.must.includes(l)&&c.gen.includes(l)):[];
  if(![2,3,4,5].includes(c.maxLen))c.maxLen=4;
  c.colors=Array.isArray(c.colors)?COLS.filter(k=>c.colors.includes(k)):[];if(c.colors.length<2)c.colors=[...DEF.colors];
  if(!TOT.includes(c.tot))c.tot=DEF.tot;
  if(!WAT.includes(c.wat))c.wat='both';
  c.game=GAME;
  return c;
}
let cfg;
// older versions kept the first three games under one key ('klimslim-letters', before that 'bdhill'); the games for the youngest never used it
try{const s=JSON.parse(localStorage.getItem(KEY)||(KLEIN||GAME==='colors'||GAME==='count'?null:localStorage.getItem('klimslim-letters')||localStorage.getItem('bdhill'))||'null');if(s&&s.mode&&!s.case)s.case=s.mode;if(s)delete s.mode;cfg=norm(s)}catch(e){cfg=norm(null)}
/* a shared or saved exercise is played without touching this device's own settings, until the parent keeps it (#keepBtn).
   savedEx: the saved exercise being played ({id, name}, from ?bewaard=<id> or after Bewaren); its rounds are logged under its id */
let shared=false,savedEx=null;
const save=()=>{if(shared)return;try{localStorage.setItem(KEY,JSON.stringify(cfg));
  if((GAME==='letters'&&!KLEIN)||(GAME==='words'&&cfg.src==='gen'))localStorage.setItem(LSET,JSON.stringify(GAME==='letters'?cfg.letters:cfg.gen))}catch(e){}};

const app=$('app'),card=$('card'),letter=$('letter'),hint=$('hint'),yes=$('yes'),no=$('no');
const hill=Reward($('hill'),CH?{steps:cfg.steps,game:'sneeuwbal'}:{steps:cfg.steps}); // the challenge plays in its winter world, whatever the date
let busy=false,ready=false,last='',timer=0;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const reel=()=>letter.firstElementChild;
const ASK={letters:'Welke letter is dit?',words:'Lees het woord!',math:'Hoeveel is het?',colors:'Welke kleur is dit?'};
const thing=t=>t[0]==='◍'?t.slice(1).split('|'):null; // a things card: [kind, how many]
const ask=t=>GAME!=='count'?ASK[GAME]:thing(t)?`Hoeveel ${Dingen.name(thing(t)[0],2)} zie je?`:'Welk getal is dit?';
const probe=document.createElement('span');probe.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;font-weight:700;font-size:100px;font-family:var(--read)';document.body.appendChild(probe);
const fz={};
/* font size that fits the card; cached per text and card size (the height changes on its own in the wide layout) */
function size(t){const k=t+'|'+card.clientWidth+'|'+letter.clientHeight;if(fz[k])return fz[k];probe.textContent=t;const mw=Math.max(1,probe.getBoundingClientRect().width);return fz[k]=Math.min(letter.clientHeight*.6,(card.clientWidth-40)*100/mw)}
/* a splitsbeen card, as on the school worksheets: N on top, two lines down to two boxes, one part given, one box empty.
   Its text is "⑂8|3|_" (top|left|right, _ = the empty box), so it spins, repeats and compares like any other card */
function tree(t){
  const [n,l,r]=t.slice(1).split('|'),box=(x,y,w,h,v)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="${v==='_'?'tb gapbox':'tb'}"/>`+`<text x="${x+w/2}" y="${y+h/2}"${v==='_'?' class="typed">':`>${esc(v)}`}</text>`;
  return `<svg class="tree" viewBox="0 0 300 210" role="img" aria-label="${esc(n)} splitsen in ${l==='_'?'iets':esc(l)} en ${r==='_'?'iets':esc(r)}"><path d="M130 82L70 128M170 82L230 128" class="tl"/>${box(105,6,90,76,n)}${box(18,128,104,76,l)}${box(178,128,104,76,r)}</svg>`;
}
/* Kind typt: a plain sum gets "= □", the (invisible) place on the card where the typed answer appears (the splitsbeen has its empty box) */
const pad=$('pad'),typing=()=>GAME==='math'&&!!pad;
/* 1 minuut lezen (Woorden): words come without the spinning reel; Juist counts and moves the scene, Fout only shows the next word.
   The finish of the scene is the record on this device ('klimslim-woorden-record'): reaching it means the record is matched. */
const speed=()=>GAME==='words'&&cfg.play==='minute';
const REC='klimslim-woorden-record';
const best=()=>{try{const n=+localStorage.getItem(REC);return Number.isInteger(n)&&n>0&&n<1000?n:0}catch(e){return 0}};
const target=()=>best()?Math.min(40,Math.max(5,best())):10;
const eq=t=>typing()&&t[0]!=='⑂'&&/\d/.test(t)&&!t.includes('□')?t+' = □':t;
/* one cell of the reel: text, a splitsbeen, a blob of paint (Kleuren) or things to count (Tellen). data-t keeps what it shows */
const cell=t=>GAME==='colors'&&Object.hasOwn(COL,t)?`<div data-t="${t}"><i class="blob" role="img" aria-label="${t}" style="background:${COL[t]}"></i></div>`
  :thing(t)?`<div data-t="${esc(t)}">${Dingen.svg(thing(t)[0],+thing(t)[1])}</div>`
  :t[0]==='⑂'?`<div data-t="${esc(t)}">${tree(t)}</div>`:`<div data-t="${esc(t)}" style="font-size:${size(eq(t).replace('□','000'))}px">${esc(eq(t)).replace('□','<span class="gap"></span>')}</div>`;
const shown=()=>{const e=reel().lastElementChild;return e.dataset.t??e.textContent};
function setBtns(on){yes.disabled=no.disabled=!on;drawPad()}
function setL(t){letter.classList.remove('land');const r=reel();r.style.transition='none';r.style.transform='translateY(0)';r.innerHTML=cell(t);if(typed)fill()}
/* Rekenen only: the pad (#pad in rekenen.html) takes the place of Juist and Fout.
   typed is the answer so far, shown in the empty box of the card; tries counts the wrong answers on this card. */
let typed='',tries=0,checkT=0;
/* no OK button: as soon as there are as many digits as the answer has, it is checked, after a short moment to see the number (auto()) */
const full=()=>!!cur&&typed.length>=String(cur.r).length;
function auto(){clearTimeout(checkT);if(ready&&typing()&&full())checkT=setTimeout(answer,350)}
function drawPad(){if(pad)for(const b of pad.children)b.disabled=!ready||(b.dataset.k==='del'?!typed:full())}
function fill(v=typed,right=false){
  const e=reel().lastElementChild,b=e&&e.querySelector('.gap,.typed');if(!b)return;
  b.textContent=v;b.classList.toggle('right',right);
  if(b.tagName==='SPAN')e.style.fontSize=size(eq(e.dataset.t).replace('□',v.length>2?v+'0':'000'))+'px';
}
function cased(t){if(GAME==='colors')return t;if(GAME==='count')return t[0]==='◍'?'◍'+Dingen.random()+'|'+t.slice(1):t;const m=cfg.case==='mix'?(Math.random()<.5?'lower':'upper'):cfg.case;return m==='upper'?t.toLocaleUpperCase('nl'):t}
/* Rekenen. × and ÷: the chosen tables, 1 to 10. + and −: sums built on one number N (cfg.getal), the way the
   first grade learns one number at a time. No part is ever 0. cfg.mix says what is practised, for N = 7:
   - 'split' (Splitsen): a splitsbeen as on the school worksheets (tree() above): 7 on top, one part given in a box
     (left or right), the other box empty; the child says the missing part. Each part once before any repeats (splitTree()).
   - 'tot' (Tot 7): plain sums where no number is above 7: 2 + 3, 6 − 4. The result (+) or start (−) is spread evenly
     over 3 to 7 (2 to N when N is below 5), so 1 + 1 never comes when N is 5 or more. No gaps: a □ on N looked just like Splitsen.
   There used to be a third choice, 'mix' (Gemengd); it felt the same as Splitsen and was removed: norm() reads it as 'split'.
   The sums of N come from a shuffled deck: each once before any repeats; never the same sum twice in a row,
   not 4 + 3 right after 3 + 4. A Fout comes back later (retry in pick()). */
const pmOps=()=>cfg.ops.filter(o=>o==='+'||o==='−'),tbOps=()=>cfg.ops.filter(o=>o==='×'||o==='÷');
const split=(op,n,a)=>op==='+'?{t:`${a} + ${n-a}`,r:n,a,b:n-a,op,n}:{t:`${n} − ${a}`,r:n-a,a,b:n-a,op,n};
function table(){const op=tbOps()[ri(0,tbOps().length-1)],n=cfg.tabs[ri(0,cfg.tabs.length-1)],k=ri(1,10);return op==='×'?{t:`${n} × ${k}`,r:n*k}:{t:`${n*k} ÷ ${n}`,r:k}}
function anySum(n=cfg.getal){const o=pmOps();return split(o[ri(0,o.length-1)],n,ri(1,n-1))}
function gap(x){
  if(x.op==='+')return Math.random()<.5?{t:`${x.a} + □ = ${x.n}`,r:x.b}:{t:`□ + ${x.b} = ${x.n}`,r:x.a};
  return {t:`${x.n} − □ = ${x.b}`,r:x.a};
}
/* a gap card on N itself: for + sometimes the splitshuis (7 = 3 + □) */
function gapN(x){return x.op==='+'&&Math.random()<1/3?{t:`${x.n} = ${x.a} + □`,r:x.b}:gap(x)}
/* Tot N: a sum with no number above N; the result (+) or start (−) evenly from lo to N */
function totSum(){
  const N=cfg.getal,o=pmOps(),lo=N>=5?3:2,hi=N;
  for(let n=0;n<6;n++){
    const c=ri(lo,hi);
    const x=split(o[ri(0,o.length-1)],c,ri(1,c-1)),p=recent[recent.length-1];
    // not one of the last few (a small set like tot 3: at least not the last one), not 4 + 3 right after 3 + 4
    if((n<3?recent.some(y=>y.t===x.t):p&&p.t===x.t)||(p&&x.op==='+'&&p.op==='+'&&p.n===x.n&&x.a===p.b))continue;
    return x;
  }
  return split(o[0],hi,ri(1,hi-1));
}
let sums=[],dealt=0;const recent=[];
function fromDeck(){
  for(let n=0;n<3;n++){
    if(!sums.length)sums=shuffle(pmOps().flatMap(op=>Array.from({length:cfg.getal-1},(_,i)=>split(op,cfg.getal,i+1))));
    const x=sums.shift(),p=recent[recent.length-1];
    // not the same sum twice in a row, and not 4 + 3 right after 3 + 4
    if(sums.length&&p&&(x.t===p.t||(x.op==='+'&&p.op==='+'&&x.a===p.b))){sums.push(x);continue}
    return x;
  }
  return sums.shift()||anySum();
}
/* Splitsen: a splitsbeen on N, one part given (left or right), the child says the other part */
let trees=[];
function splitTree(){
  const N=cfg.getal,p=recent[recent.length-1];
  for(let n=0;n<3;n++){
    if(!trees.length)trees=shuffle(Array.from({length:N-1},(_,i)=>i+1));
    const a=trees.shift(),left=Math.random()<.5,t=left?`⑂${N}|${a}|_`:`⑂${N}|_|${a}`;
    if(trees.length&&p&&p.t===t){trees.push(a);continue}
    return {t,r:N-a};
  }
  const a=ri(1,N-1);return {t:`⑂${N}|${a}|_`,r:N-a};
}
function sum(){
  const tb=tbOps().length,pm=pmOps().length;
  if(!pm||(tb&&Math.random()<tb/(tb+pm)))return table();
  const roll=Math.random(),early=dealt<2;let x;
  x=cfg.mix==='tot'?totSum():splitTree(); // Tot N: only plain sums (a □ on N looked just like splitsen)
  recent.push(x);if(recent.length>4)recent.shift();
  return x;
}
/* Woorden maken: real words (assets/woorden-nl.js, earliest learned first) that use only the chosen
   letters and sounds. A word is read in sounds: aa, ee, oo, uu, ie, oe, eu, ui, ij, ei, ou, au count as one,
   so "maan" needs m, aa and n. Words with ch, ng or nk are skipped: those sounds are not in the letter list.
   must (★, long press on a chip): every word has at least one of them. With more than one ★ a word with all of them
   is rare, so up to a quarter of the list is kept for those (b and d: "bed", "dab" next to "bal", "das"). */
const GEN_MAX=40;
function genWords(letters,maxLen,must=[]){
  const known=new Set(letters),all=[],some=[];
  for(const w of Object.keys(window.WOORDEN_NL||{})){
    if(w.length>maxLen)continue;
    let ok=true;const seen=new Set();
    for(let i=0;i<w.length&&ok;){
      const two=w.slice(i,i+2);
      if(two==='ch'||two==='ng'||two==='nk')ok=false;
      else if(DUO.includes(two)){ok=known.has(two);seen.add(two);i+=2}
      else{ok=known.has(w[i]);seen.add(w[i]);i++}
    }
    if(!ok)continue;
    if(must.every(l=>seen.has(l)))all.push(w);else if(must.some(l=>seen.has(l)))some.push(w);
  }
  if(must.length<2)return all.slice(0,GEN_MAX);
  const a=all.slice(0,Math.max(GEN_MAX/4,GEN_MAX-some.length)),keep=new Set([...a,...some.slice(0,GEN_MAX-a.length)]);
  return Object.keys(window.WOORDEN_NL).filter(w=>keep.has(w)); // earliest learned first, as before
}
/* one letter set for Letters and Woorden maken ('klimslim-letterset'). The first time it is made from what
   Woorden maken had (if that was in use), else from Letters. Woorden only takes it when it gives at least 2 words;
   otherwise it keeps its own letters (words() also falls back to the own words). */
const LSET='klimslim-letterset';
{let set=null;
  try{set=JSON.parse(localStorage.getItem(LSET)||'null')}catch(e){}
  if(!Array.isArray(set))try{
    const w=JSON.parse(localStorage.getItem('klimslim-woorden')||'null')||{},l=JSON.parse(localStorage.getItem('klimslim-letters')||'null')||{};
    set=w.src==='gen'&&Array.isArray(w.gen)?w.gen:Array.isArray(l.letters)?l.letters:Array.isArray(w.gen)?w.gen:null;
  }catch(e){}
  if(Array.isArray(set)){
    set=ALL.filter(l=>set.includes(l));
    if(GAME==='letters'&&!KLEIN&&set.length>=2)cfg.letters=set;
    if(GAME==='words'){const m=cfg.must.filter(l=>set.includes(l));if(genWords(set,cfg.maxLen,m).length>=2){cfg.gen=set;cfg.must=m}}
  }
}
/* a challenge round: its own options (through norm(), like a shared link), never saved; always "Naar de finish" */
if(CH){cfg=norm(Object.assign({},cfg,CH.c?oldMax(Object.assign({},CH.c)):{}));cfg.play='steps';if(CH.steps)cfg.steps=CH.steps;shared=true}
let genCache=null;
const words=()=>{if(cfg.src!=='gen')return cfg.words;const k=cfg.gen.join()+'|'+cfg.maxLen+'|'+cfg.must.join();if(!genCache||genCache.k!==k)genCache={k,w:genWords(cfg.gen,cfg.maxLen,cfg.must)};return genCache.w.length>=2?genCache.w:cfg.words}; // too few words: the own words
/* Tellen: every number once as a number and once as things (or only one of the two) before any repeats */
const counts=()=>{const n=Array.from({length:cfg.tot},(_,i)=>String(i+1));return [...(cfg.wat==='count'?[]:n),...(cfg.wat==='num'?[]:n.map(x=>'◍'+x))]};
const pool=()=>GAME==='words'?words():GAME==='colors'?cfg.colors:GAME==='count'?counts():cfg.letters;
function one(){
  if(GAME==='math')return pmOps().length?anySum():table(); // the spinning reel only: does not touch the deck
  const p=pool();return {t:cased(p[ri(0,p.length-1)])};
}
/* shuffled deck: every letter or word comes once before any repeats; the spinning reel still shows random ones */
let deck=[];
/* a missed card comes back two or three cards later (game contract rule 2); cur is the card on screen */
let retry=[],cur=null;
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pick(){
  let x;
  for(const r of retry)r.wait--;
  const due=retry.findIndex(r=>r.wait<=0);
  if(due>=0)x=retry.splice(due,1)[0].x;
  else if(GAME==='math'){let n=0;do{x=sum()}while(x.t.toLowerCase()===last&&++n<4);dealt++}
  else{
    if(!deck.length){deck=shuffle(pool());if(deck.length>1&&deck[0].toLowerCase()===last)deck.push(deck.shift())}
    x={t:cased(deck.shift())};
  }
  last=x.t.toLowerCase();cur=x;return x;
}
function spin(msg){
  if(busy||app.classList.contains('won')||(!speed()&&goal>=hill.steps))return; // the finish is reached, the rabbit is still on its way
  if(speed()){if(!run)return;const fin=pick();setL(fin.t);void letter.offsetWidth;letter.classList.add('land');ready=true;setBtns(true);return}
  clearTimeout(timer);clearTimeout(checkT);busy=true;ready=false;typed='';tries=0;setBtns(false);hint.textContent=typeof msg==='string'?msg:'…';letter.classList.remove('land');
  const items=[shown()];for(let i=0;i<9;i++)items.push(one().t);
  const fin=pick();items.push(fin.t);
  const r=reel();r.style.transition='none';r.style.transform='translateY(0)';
  r.innerHTML=items.map(cell).join('');
  void r.offsetHeight;
  const dur=matchMedia('(prefers-reduced-motion: reduce)').matches?0:750;
  r.style.transition=`transform ${dur}ms cubic-bezier(.2,.7,.25,1.05)`;
  r.style.transform=`translateY(-${(items.length-1)*letter.clientHeight}px)`;
  setTimeout(()=>{setL(fin.t);letter.classList.add('land');hint.textContent=fin.t[0]==='⑂'?'Wat komt in het lege vakje?':ask(fin.t);
    busy=false;ready=true;setBtns(true)},dur+30);
}
const next=msg=>{timer=setTimeout(()=>spin(msg),150)};
/* Faster pace: the reward scene moves in a queue of its own while the next card already spins,
   so the parent can judge the next answer before the rabbit has landed. goal is where the scene
   will be once the queue is done; the round ends when goal reaches the finish. */
let goal=0,moves=0,chain=Promise.resolve();
function move(fn){moves++;const p=chain.then(fn).catch(()=>{}).then(()=>{moves--});chain=p;return p}
/* score of this round, kept in the history (assets/saves.js) when the finish is reached */
let score={right:0,wrong:0,t0:0};
function info(c=cfg){
  if(GAME==='math'){const pm=c.ops.some(o=>o==='+'||o==='−');
    return c.ops.join(' ')+(pm?` · ${c.mix==='tot'?'tot':'met'} ${c.getal}${c.mix==='tot'?'':' · splitsen'}`:'')+(c.ops.some(o=>o==='×'||o==='÷')?` · tafel ${c.tabs.join(', ')}`:'')}
  if(GAME==='letters')return c.letters.join(' ');
  if(GAME==='colors')return c.colors.join(' ');
  if(GAME==='count')return {both:'getallen en tellen',num:'getallen',count:'tellen'}[c.wat]+' tot '+c.tot;
  const w=c===cfg?words():c.src==='gen'?genWords(c.gen,c.maxLen,c.must):c.words;
  return (c.src==='gen'?'met '+c.gen.join(' ')+(c.must.length?' (met '+c.must.join(' of ')+')':'')+': ':'')+w.slice(0,6).join(', ')+(w.length>6?'…':'');
}
/* missed: the last answer was Fout. A Fout right after a Fout costs no step, so a child who gets
   half wrong still reaches the finish (one step back after Juist, then the rabbit waits) */
let missed=false;
async function walk(){
  if(speed()){if(!ready||!run)return;ready=false;setBtns(false);score.right++;goal=Math.min(hill.steps,goal+1);move(()=>hill.up());tick();timer=setTimeout(spin,60);return}
  if(!ready)return;ready=false;setBtns(false);if(!score.t0)score.t0=Date.now();score.right++;missed=false;
  goal=Math.min(hill.steps,goal+1);if(CH)CH.step(goal);const done=move(()=>hill.up());
  if(goal>=hill.steps){await done;win()}else next(typing()?'Goed zo!':undefined);
}
/* a Fout: counted, the card comes back later; true when it cost no step (a Fout right after a Fout) */
function miss(){
  if(!score.t0)score.t0=Date.now();score.wrong++;
  if(cur)retry.push({x:cur,wait:2+ri(0,1)});
  if(missed)return true;
  missed=true;goal=Math.max(0,goal-1);move(()=>hill.down());return false;
}
async function fall(){
  if(speed()){if(!ready||!run)return;ready=false;setBtns(false);score.wrong++;if(cur)retry.push({x:cur,wait:2+ri(0,1)});timer=setTimeout(spin,60);return}
  if(!ready)return;ready=false;setBtns(false);
  if(miss())next('Die komt straks nog eens.');else next();
}
/* Kind typt: checks what was typed (see auto()). Right: as Juist. Wrong: as Fout (once per card, like Aanwijzen), the box is cleared
   and the child tries again; a second wrong answer shows the right one, then the next card */
function answer(){
  if(!ready||!typed||!cur)return;
  if(+typed===cur.r)return walk();
  if(!tries++){miss();typed='';fill();drawPad();letter.classList.remove('nope');void letter.offsetWidth;letter.classList.add('nope');hint.textContent='Probeer nog eens.';return}
  ready=false;setBtns(false);fill(String(cur.r),true);hint.textContent=`Het is ${cur.r}. Die komt straks nog eens.`;
  timer=setTimeout(spin,1800);
}
if(pad)pad.addEventListener('click',e=>{
  const b=e.target.closest('button'),k=b&&b.dataset.k;if(!k||b.disabled||!ready)return;
  typed=k==='del'?typed.slice(0,-1):typed+k;fill();drawPad();auto();
});
let run=null,cd=[];
/* the clock of the minute stands still while the page is in the background (no timer runs there) */
function clockOn(){if(!run||run.iv)return;
  if(document.hidden){run.left??=Math.max(0,run.end-Date.now());return}
  if(run.left!=null){run.end=Date.now()+run.left;run.left=null}
  run.iv=setInterval(tick,250);tick()}
document.addEventListener('visibilitychange',()=>{if(!run)return;
  if(document.hidden){clearInterval(run.iv);run.iv=0;run.left??=Math.max(0,run.end-Date.now())}else clockOn()});
function stopRun(){if(run){clearInterval(run.iv);run=null}cd.forEach(clearTimeout);cd=[]}
function tick(){if(!run)return;const left=Math.max(0,Math.ceil((run.end-Date.now())/1000));
  hint.textContent=`Nog ${left} s · ${score.right} ${score.right===1?'woord':'woorden'} gelezen`;if(Date.now()>=run.end)endRun()}
/* 3, 2, 1, then one minute of words */
function startRun(){
  if(run||cd.length||app.classList.contains('won'))return;
  busy=true;setBtns(false);hint.textContent='Klaar om te lezen?';
  const show=t=>{setL(t);void letter.offsetWidth;letter.classList.add('land')};
  ['3','2','1'].forEach((t,i)=>cd.push(setTimeout(()=>show(t),i*800)));
  cd.push(setTimeout(()=>{cd=[];busy=false;score.t0=Date.now();run={end:score.t0+60000,iv:0};spin();clockOn();tick()},2400));
}
function endRun(){
  const n=score.right,b=best(),rec=n>b;stopRun();clearTimeout(timer);ready=false;busy=false;setBtns(false);
  if(rec)try{localStorage.setItem(REC,String(n))}catch(e){}
  // the end of the round (assets/round.js); the party waits until the scene has done its last step
  Round.end({app,reward:hill,cheer:rec?'Record!':'Hoera!',after:chain,
    play:n+score.wrong?{game:savedEx?savedEx.id:SLUG[GAME],name:savedEx?savedEx.name:null,kind:GAME,ms:60000,right:n,wrong:score.wrong,skip:0,info:'1 minuut: '+n+' gelezen · '+info()}:null});
  setL(n===1?'1 woord':n+' woorden');
  hint.textContent=rec?(b?`Nieuw record! Vorige keer ${b}.`:'Je eerste record!'):b?`Goed gelezen! Je record is ${b}.`:'Tik op Nog eens om het opnieuw te proberen.';
}
const go=()=>speed()?startRun():spin(); // Start and Nog eens: the first card comes right away
/* the finish: logged and the party (assets/round.js). A challenge round logs nothing of its own */
function win(){
  Round.end({app,reward:hill,play:!CH&&score.t0?{game:savedEx?savedEx.id:SLUG[GAME],name:savedEx?savedEx.name:null,kind:GAME,ms:Date.now()-score.t0,right:score.right,wrong:score.wrong,skip:0,info:info()}:null});
  setL('Hoera!');hint.textContent='Je bent er!';
  if(CH)CH.done({right:score.right,wrong:score.wrong,ms:score.t0?Date.now()-score.t0:0,info:info()}); // a challenge round: its snowballs (the challenge logs once, at its end)
}
function reset(){stopRun();app.classList.toggle('typing',typing());typed='';tries=0;goal=0;sums=[];dealt=0;recent.length=0;score={right:0,wrong:0,t0:0};retry=[];cur=null;missed=false;clearTimeout(timer);clearTimeout(checkT);app.classList.remove('won');hill.setSteps(speed()?target():cfg.steps);hill.reset();ready=false;busy=false;setBtns(false);setL('?');hint.textContent=speed()?'Tik om te starten':'Tik om te draaien'}

/* settings */
let d={};
const on=id=>!!$(id);
function drawSheet(){
  if(GAME==='math'){
    const tb=d.ops.includes('×')||d.ops.includes('÷'),pm=d.ops.includes('+')||d.ops.includes('−');
    $('tabRow').style.display=$('tabHelp').style.display=tb?'':'none';$('nRow').style.display=$('nHelp').style.display=$('mixRow').style.display=pm?'':'none';
    const N=d.getal,a=Math.ceil(N/2),P=d.ops.includes('+'),M=d.ops.includes('−');$('nVal').textContent=N;$('nDown').disabled=N<=2;$('nUp').disabled=N>=20;
    $('mixTot').textContent='Tot '+N;for(const b of $('mix').children){b.classList.toggle('on',b.dataset.m===d.mix);b.setAttribute('aria-pressed',b.dataset.m===d.mix)}
    const lo=Math.max(1,N-3),ex=[];
    if(d.mix==='split')ex.push(`${N} = ${N-a} + ${a}`);
    else if(d.mix==='tot'){if(P)ex.push(`${Math.max(1,lo-2)} + ${Math.max(1,Math.min(lo,N-lo))}`);if(M)ex.push(`${Math.max(2,N-1)} − ${Math.max(1,Math.min(N-2,lo))}`)}
    $('nHelp').textContent=ex.join(', ');
    $('ops').innerHTML=OPS.map(o=>`<button data-o="${o}" class="${d.ops.includes(o)?'on':''}" aria-pressed="${d.ops.includes(o)}">${o}</button>`).join('');
  }
  if(GAME==='words'){
    for(const b of $('play').children){b.classList.toggle('on',b.dataset.v===d.play);b.setAttribute('aria-pressed',b.dataset.v===d.play)}
    $('lenRow').style.display=d.play==='minute'?'none':'';
    $('playRec').textContent=d.play==='minute'&&best()?`Record: ${best()} ${best()===1?'woord':'woorden'}`:'';$('playRec').hidden=!$('playRec').textContent;
    for(const b of $('src').children)b.classList.toggle('on',b.dataset.s===d.src);
    $('srcList').style.display=d.src==='list'?'':'none';$('srcGen').style.display=d.src==='gen'?'':'none';
    $('genChips').innerHTML=ALL.map(l=>{const m=d.must.includes(l);return `<button data-l="${l}" class="${l.length>1?'two ':''}${d.gen.includes(l)?'on':''}${m?' must':''}" aria-pressed="${d.gen.includes(l)}"${m?` aria-label="${l}, moet erin"`:''}>${l}</button>`}).join('');
  }
  if(GAME==='colors')$('cols').innerHTML=COLS.map(k=>`<button data-k="${k}" class="${d.colors.includes(k)?'on':''}" aria-pressed="${d.colors.includes(k)}"><i style="background:${COL[k]}"></i>${k}</button>`).join('');
  if(GAME==='count'){
    for(const b of $('tot').children){b.classList.toggle('on',+b.dataset.n===d.tot);b.setAttribute('aria-pressed',+b.dataset.n===d.tot)}
    for(const b of $('wat').children){b.classList.toggle('on',b.dataset.w===d.wat);b.setAttribute('aria-pressed',b.dataset.w===d.wat)}
  }
  if(GAME==='letters')$('chips').innerHTML=ALL.map(l=>`<button data-l="${l}" class="${l.length>1?'two ':''}${d.letters.includes(l)?'on':''}" aria-pressed="${d.letters.includes(l)}">${l}</button>`).join('');
  check();
}
const parseWords=()=>on('words')?[...new Set($('words').value.split(/[\n,;]+/).map(w=>w.trim()).filter(Boolean).map(w=>w.slice(0,30)))]:[];
const parseTabs=()=>on('tab')?[...new Set(($('tab').value.match(/\d+/g)||[]).map(Number).filter(n=>n>=1&&n<=100))]:[];
function check(){
  let msg='';
  if(GAME==='letters'&&d.letters.length<2)msg='Kies minstens 2 letters';
  if(GAME==='colors'&&d.colors.length<2)msg='Kies minstens 2 kleuren';
  if(GAME==='words'&&d.src==='list'&&parseWords().length<2)msg='Typ minstens 2 woorden';
  if(GAME==='words'&&d.src==='gen'){
    const g=genWords(d.gen,+$('maxLen').value,d.must);
    $('genPrev').textContent=g.length?(g.length>=GEN_MAX?GEN_MAX+' woorden of meer':`${g.length} ${g.length===1?'woord':'woorden'}`):(d.must.length?'Nog geen woorden met deze letters en '+d.must.join(' of ')+' erin.':'Nog geen woorden met deze letters.');
    if(g.length<2)msg=d.must.length?'Kies meer letters, langere woorden of meer ★-letters: er moeten minstens 2 woorden zijn':'Kies meer letters of langere woorden: er moeten minstens 2 woorden zijn';
  }
  if(GAME==='math'){
    if(!d.ops.length)msg='Kies minstens 1 bewerking';
    else if((d.ops.includes('×')||d.ops.includes('÷'))&&!parseTabs().length)msg='Typ een tafel, bv. 6';
  }
  $('warn').textContent=msg;$('done').disabled=$('shareBtn').disabled=$('saveBtn').disabled=!!msg;
}
const clickOn=(id,fn)=>{if(on(id))$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b)fn(b)})};
clickOn('chips',b=>{const l=b.dataset.l;d.letters=d.letters.includes(l)?d.letters.filter(x=>x!==l):[...d.letters,l];drawSheet()});
clickOn('nRow',b=>{d.getal=Math.min(20,Math.max(2,d.getal+(b.id==='nUp'?1:-1)));drawSheet()});
clickOn('ops',b=>{const o=b.dataset.o;d.ops=d.ops.includes(o)?d.ops.filter(x=>x!==o):[...d.ops,o];drawSheet()});
clickOn('cols',b=>{const k=b.dataset.k;d.colors=d.colors.includes(k)?d.colors.filter(x=>x!==k):[...d.colors,k];drawSheet()});
clickOn('cpre',b=>{d.colors=b.dataset.p.split(' ').filter(Boolean);drawSheet()});
clickOn('tot',b=>{d.tot=+b.dataset.n;drawSheet()});
clickOn('wat',b=>{d.wat=b.dataset.w;drawSheet()});
clickOn('lpre',b=>{d.letters=b.dataset.p.split(' ').filter(Boolean);drawSheet()});
clickOn('wpre',b=>{$('words').value=b.dataset.w.split(',').join('\n');check()});
clickOn('src',b=>{d.src=b.dataset.s;drawSheet()});
clickOn('mix',b=>{d.mix=b.dataset.m;drawSheet()});
clickOn('play',b=>{d.play=b.dataset.v;drawSheet()});
clickOn('genChips',b=>{if(pressed){pressed=false;return}const l=b.dataset.l;if(d.gen.includes(l)){d.gen=d.gen.filter(x=>x!==l);d.must=d.must.filter(x=>x!==l)}else d.gen=[...d.gen,l];drawSheet()});
clickOn('gpre',b=>{d.gen=b.dataset.p.split(' ').filter(Boolean);d.must=d.must.filter(l=>d.gen.includes(l));drawSheet()});
/* long press on a Woorden maken chip: the letter must be in every word (it is also switched on); again: no longer a must.
   The click that follows the press is swallowed (pressed). */
let pressed=false,pt=0,p0=null;
if(on('genChips')){
  const gc=$('genChips'),stop=()=>{clearTimeout(pt);p0=null};
  gc.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;stop();pressed=false;p0={x:e.clientX,y:e.clientY};
    pt=setTimeout(()=>{p0=null;pressed=true;const l=b.dataset.l;
      if(d.must.includes(l))d.must=d.must.filter(x=>x!==l);else{d.must=[...d.must,l];if(!d.gen.includes(l))d.gen=[...d.gen,l]}
      if(navigator.vibrate)navigator.vibrate(15);drawSheet()},500)});
  gc.addEventListener('pointermove',e=>{if(p0&&Math.hypot(e.clientX-p0.x,e.clientY-p0.y)>10)stop()});
  for(const t of ['pointerup','pointercancel','pointerleave'])gc.addEventListener(t,stop);
  gc.addEventListener('contextmenu',e=>e.preventDefault());
}
if(on('maxLen'))$('maxLen').addEventListener('change',check);
for(const id of ['words','tab'])if(on(id))$(id).addEventListener('input',check);
function openSheet(){
  if(run||cd.length){stopRun();reset()} // the minute stops; Start begins a new one
  if(busy||moves||hill.busy)return;clearTimeout(timer);clearTimeout(checkT);d={letters:[...cfg.letters],ops:[...cfg.ops],src:cfg.src,gen:[...cfg.gen],must:[...cfg.must],getal:cfg.getal,mix:cfg.mix,play:cfg.play,colors:[...cfg.colors],tot:cfg.tot,wat:cfg.wat};
  if(on('maxLen'))$('maxLen').value=String(cfg.maxLen);
  if(on('words'))$('words').value=cfg.words.join('\n');
  if(on('case'))$('case').value=cfg.case;
  if(on('tab')){$('tab').value=cfg.tabs.join(', ')}
  $('len').value=String(cfg.steps);
  drawSheet();$('sheet').classList.add('on');$('sBody').scrollTop=0;histOpen();
  $('st').focus({preventScroll:true}); // the title, not Start: no focus ring around Start when the screen opens by touch
}
$('gear').addEventListener('click',openSheet);
/* closing (X, Escape, the back button) changes nothing; a challenge round's options go back to the challenge */
function closeSheet(){if(CH&&CH.kies)return CH.cancel();$('sheet').classList.remove('on');histClose();$('gear').focus({preventScroll:true});auto()}
$('sClose').addEventListener('click',closeSheet);
/* The Android back button closes the settings first: opening them adds a step to the history, closing them takes it away again.
   Not for a challenge round's options: that page is only the settings, its back goes to the challenge.
   setUrl: a new address (?bewaard=) goes on the game's own step, after the settings' step is gone. */
let histUp=false,histPop=false,histUrl=null;
if(history.state&&history.state.ksSheet)history.replaceState(null,''); // reloaded with the settings open
function histOpen(){if(histUp||(CH&&CH.kies))return;try{history.pushState({ksSheet:1},'');histUp=true}catch(e){}}
function histClose(){if(!histUp)return;histUp=false;histPop=true;history.back()}
const setUrl=u=>{if(histUp||histPop)histUrl=u;else history.replaceState(null,'',u)};
addEventListener('popstate',()=>{
  if(histPop){histPop=false;if(histUrl!=null){history.replaceState(null,'',histUrl);histUrl=null}return}
  if(histUp){histUp=false;if($('sheet').classList.contains('on'))closeSheet()}
});
function apply(c=cfg){
  c.letters=ALL.filter(l=>d.letters.includes(l));c.ops=OPS.filter(o=>d.ops.includes(o));
  const w=parseWords();if(w.length>=2)c.words=w;
  if(GAME==='words'){c.play=d.play;c.src=d.src;c.gen=ALL.filter(l=>d.gen.includes(l));c.must=ALL.filter(l=>d.must.includes(l)&&c.gen.includes(l));c.maxLen=+$('maxLen').value}
  if(GAME==='math'){c.getal=d.getal;c.mix=d.mix}
  if(GAME==='colors')c.colors=COLS.filter(k=>d.colors.includes(k));
  if(GAME==='count'){c.tot=d.tot;c.wat=d.wat}
  const t=parseTabs();if(t.length)c.tabs=t;
  if(on('case'))c.case=$('case').value;
  c.steps=+$('len').value;
}
/* Delen: the settings as they are in the sheet now, packed, locked and uploaded (assets/share.js).
   The device's own settings do not change. meta.a stays 'letters' for every flash game, so old links keep working.
   Only what this game (and this kind of Woorden) needs goes along: no typed word list when sharing letters or sums.
   The receiver's norm() fills in the rest with defaults. */
const linked=c=>oldMax(Object.assign({},c));
function shareable(c){
  const own=GAME==='letters'?['letters']:GAME==='colors'?['colors']:GAME==='count'?['tot','wat']:GAME==='math'?['ops','getal','mix','tabs']:c.src==='list'?['play','src','words']:['play','src','gen','must','maxLen'];
  const o={};for(const k of ['game','case','steps',...own])if(k in c)o[k]=c[k];return o;
}
$('shareBtn').addEventListener('click',async()=>{
  const b=$('shareBtn');if(b.disabled)return;b.disabled=true;b.textContent='Even…';$('shareMsg').textContent='';
  try{
    const c=norm(JSON.parse(JSON.stringify(cfg)));apply(c);
    const {url,days}=await Share.upload(await Share.pack({a:'letters',c:shareable(norm(c))}),location.pathname);
    Share.dialog(url,days);
  }catch(e){$('shareMsg').textContent=Share.message(e)}
  finally{b.textContent='Delen';check()}
});
/* Bewaren: the settings as they are in the sheet, kept on this device under a name (Saves, store games: {kind, cfg}).
   Only this game's settings, as with Delen. Then that exercise is played, without touching the own settings. */
const NAME={letters:'Letters',words:'Woorden',math:'Rekenen',colors:'Kleuren',count:'Tellen'};
function playing(g){ // play a saved exercise from now on
  savedEx={id:g.id,name:g.name};shared=true;
  $('keepTxt').textContent=`Dit is de bewaarde oefening „${g.name}”. Wat je hier verandert, geldt alleen nu (of tik Bewaren): je eigen instellingen blijven zoals ze waren.`;
  $('keepRow').hidden=false;document.title=`${g.name} · ${NAME[GAME]} · Huiswerk Konijn`;
}
$('saveBtn').addEventListener('click',async()=>{
  if($('saveBtn').disabled||!window.Saves)return;
  const c=norm(JSON.parse(JSON.stringify(cfg)));apply(c);const keep=shareable(norm(c));
  const r=await Saves.ask({title:'Oefening bewaren',
    text:'Geef ze een naam. Ze blijft op dit toestel; je vindt ze terug bij Bewaard op de startpagina, met de scores van elke keer.',
    value:savedEx?savedEx.name:(GAME==='words'?(c.src==='list'?'Eigen woorden':'Woorden met '+c.gen.join(' ')):GAME==='count'?'Tellen tot '+c.tot:`${NAME[GAME]} ${info(norm(c))}`).slice(0,60),ok:'Bewaren',alt:savedEx?'Als nieuwe bewaren':null});
  if(!r)return;
  try{
    const id=await Saves.put({id:r.alt||!savedEx?undefined:savedEx.id,name:r.name,kind:GAME,cfg:keep});
    cfg=norm(Object.assign({},cfg,keep));playing({id,name:r.name});
    setUrl(location.pathname+'?bewaard='+encodeURIComponent(id));
    closeSheet();last='';deck=[];reset();hint.textContent=`Bewaard als „${r.name}”. Tik om te ${speed()?'starten':'draaien'}`;
  }catch(e){$('shareMsg').textContent='Bewaren lukte niet. Is het toestel vol?'}
});
$('done').addEventListener('click',()=>{if($('done').disabled)return;
  if(CH&&CH.kies){const c=norm(JSON.parse(JSON.stringify(cfg)));apply(c);const n=norm(c);CH.keep(shareable(n),info(n));return} // a challenge round's options: only there
  apply();save();closeSheet();last='';deck=[];reset();go()});
$('keepBtn').addEventListener('click',()=>{
  if($('done').disabled)return;shared=false;savedEx=null;$('keepRow').hidden=true;document.title=`${NAME[GAME]} · Huiswerk Konijn`;apply();save();
  setUrl(location.pathname); // the link (or ?bewaard=) is no longer needed
  closeSheet();last='';deck=[];reset();go();
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sheet').classList.contains('on'))closeSheet()});
card.addEventListener('click',()=>speed()?startRun():spin());yes.addEventListener('click',walk);no.addEventListener('click',fall);$('again').addEventListener('click',()=>{if(CH)return CH.next();reset();go()});
addEventListener('resize',()=>{if(!busy)setL(shown())});
app.classList.toggle('typing',typing());reset();
/* opened from a shared link: play it, without touching this device's own saved settings.
   Links made before the split all open letters.html; send them on to the right game. */
const fromLink=CH?null:Share.fromHash(); // #d= (Delen, locked online) or an old #h= link (the bytes in the link itself)
const LINK_ERR={gone:'Deze gedeelde oefening is verlopen. Tik om te draaien',offline:'Gedeelde oefening niet opgehaald: ben je online?',
  full:'Gedeelde oefeningen openen lukt vandaag niet meer. Probeer het morgen opnieuw. Tik om te draaien',
  busy:'Even te veel tegelijk geopend. Probeer het over een minuutje opnieuw.'};
if(!fromLink&&/^#[dh]=/.test(location.hash))hint.textContent='Gedeelde link kapot. Tik om te draaien';
if(fromLink)(fromLink.bytes?Promise.resolve(fromLink.bytes):Share.download(fromLink)).then(Share.unpack).then(({meta})=>{
  if(meta.a!=='letters')throw 0;
  const g=meta.c&&meta.c.game;
  if(g&&g!==GAME&&PAGE[g]){location.replace(PAGE[g]+location.hash);return}
  shared=true;$('keepRow').hidden=false;
  cfg=norm(Object.assign({},cfg,meta.c&&typeof meta.c==='object'?linked(meta.c):{}));last='';deck=[];reset(); // a link carries only its own game's settings; the rest stays this device's
  hint.textContent='Gedeelde oefening. Tik om te draaien';openSheet();
}).catch(e=>{hint.textContent=LINK_ERR[e&&e.message]||'Gedeelde link kapot. Tik om te draaien'});
/* opened from Bewaard (?bewaard=<id>): play that saved exercise, the same way as a shared link */
const savedId=!fromLink&&!CH&&new URLSearchParams(location.search).get('bewaard');
if(savedId&&window.Saves)Saves.get(savedId).then(g=>{
  if(!g||!g.cfg||typeof g.cfg!=='object'||!PAGE[g.kind])throw 0;
  if(g.kind!==GAME){location.replace(PAGE[g.kind]+location.search);return}
  cfg=norm(Object.assign({},cfg,linked(g.cfg)));playing(g);last='';deck=[];reset();
  hint.textContent=`Bewaarde oefening: ${g.name}. Tik om te draaien`;openSheet();
}).catch(()=>{hint.textContent='Deze bewaarde oefening staat niet (meer) op dit toestel.';openSheet()});
/* the page opens with the settings: check them, tap Start, play (a link or saved exercise opens them once it is loaded) */
if(CH)CH.start(go,openSheet); // a challenge: its round starts after the card between rounds (or its options sheet opens)
else if(!fromLink&&!savedId)openSheet();
if(document.fonts)document.fonts.ready.then(()=>{for(const k in fz)delete fz[k];if(!busy)setL(shown())});
}
