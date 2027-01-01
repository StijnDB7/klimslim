/* FlashCfg: the settings of the five flash-card games in one place, no DOM, no storage.
   Used by assets/flash.js (the games), assets/uitdaging.js (the line in a challenge's list) and bewaard.html (saved exercises).
   - def(game, klein): the defaults. klein = Letters of the 3-4 view (letters.html?leeftijd=3).
   - norm(s, game, klein): valid settings from anything (old versions, broken storage, a shared link, a saved exercise).
     It still reads every old format: 'max' (Rekenen, until v25), 'mode' (old name of 'case'), 'mix' = 'mix' (removed), min, showAns, who.
   - fromUrl(search, game, klein): the settings a plain link asks for, or null (letters.html?letters=b,d; woorden.html?letters=b,d).
   - genWords(letters, maxLen, must): the words "Woorden maken" finds in assets/woorden-nl.js (window.WOORDEN_NL, load it first).
   - level(word), ladder(words, n): how hard a word is to read, and the words in n groups from easy to hard (one round).
   - describe(game, c): the one short line that says what a round asks ('b d p q', '+ − · tot 10'). c is read through norm(). */
window.FlashCfg=(()=>{
const ABC='abcdefghijklmnopqrstuvwxyz'.split('');
const DUO=['aa','ee','oo','uu','ie','oe','eu','ui','ij','ei','ou','au'];
const ALL=[...ABC,...DUO];
const OPS=['+','−','×','÷'];
/* the colours of Kleuren: the Dutch name is also the id (the colour values themselves are in flash.js) */
const COLS=['rood','blauw','geel','groen','oranje','paars','roze','bruin','zwart','wit','grijs'];
const TOT=[3,5,10],WAT=['both','num','count'];
const GAMES=['letters','words','math','colors','count'];

function def(game,klein){
  const d={src:'gen',gen:['m','a','aa','n','s','i','k','r','p','oo','ee','t'],maxLen:4,letters:['b','d'],words:['maan','boom','kat','vis','roos','deur','huis','bal'],case:'lower',steps:8,getal:5,mix:'split',ops:['+','−'],tabs:[2],must:[],play:'steps',colors:['rood','blauw','geel','groen'],tot:5,wat:'both'};
  if(klein)d.letters=['a','i','m','o','s'];
  if(klein||game==='colors'||game==='count')d.steps=5; // the youngest: a short round
  return d;
}
/* Rekenen used to have "Uitkomst van min tot max" (until v25); now one number the + and − sums are built on.
   Old settings and old links carry max: that becomes the number (2 to 20). */
function oldMax(s){if(s&&typeof s==='object'&&!('getal' in s)&&Number.isInteger(s.max))s.getal=Math.min(20,Math.max(2,s.max));return s}
/* settings from storage or from a shared link: keep only values the game understands */
function norm(s,game,klein){
  game=GAMES.includes(game)?game:'letters';
  const DEF=def(game,klein);
  const c=Object.assign({},DEF,s&&typeof s==='object'&&!Array.isArray(s)?oldMax(Object.assign({},s)):{});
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
  c.game=game;
  return c;
}

/* a plain link that opens a game at once with its own letters (the buttons on lezen-oefenen-1ste-leerjaar.html):
   letters.html?letters=b,d plays only those letters; woorden.html?letters=b,d plays words with at least one of them (★), made with
   those letters and the default set. The rest (length, small letters) is the default, never what this device keeps. Everything goes
   through norm(); null when the link names fewer than 2 letters we know, or no word game. Only the keys that count, like Delen. */
function fromUrl(search,game,klein){
  if(game!=='letters'&&game!=='words')return null;
  const asked=(new URLSearchParams(search).get('letters')||'').toLowerCase().split(/[\s,]+/),l=ALL.filter(x=>asked.includes(x));
  if(l.length<2)return null;
  const c=norm(game==='letters'?{letters:l}:{src:'gen',gen:[...def(game).gen,...l],must:l},game,klein),o={};
  for(const k of ['case','steps',...(game==='letters'?['letters']:['play','src','gen','must','maxLen'])])o[k]=c[k];
  return o;
}

/* How hard a word is to read, by its shape (the age in woorden-nl.js only says when a child knows it):
   1 = one syllable, single consonants (ik, vis, maan); 2 = one cluster (stap, melk) or a vowel like aai, ooi, oei, eeu, ieu;
   3 = one syllable with more clusters (krant, sterk); 4 = two syllables or more (water, appel). */
function level(w){
  let syl=0,extra=0,run=0;
  for(let i=0;i<w.length;){
    const tri=/^(aai|ooi|oei|eeu|ieu)/.test(w.slice(i)),v=tri?3:DUO.includes(w.slice(i,i+2))?2:/[aeiouy]/.test(w[i])?1:0;
    if(v){syl++;run=0;if(tri)extra++;i+=v}else{if(run++)extra++;i++}
  }
  return syl>1?4:Math.min(3,1+extra);
}
/* Woorden maken: every word of assets/woorden-nl.js that uses only the chosen letters (b, ee, ...), easiest shape first,
   then earliest learned. must (★, long press on a chip): every word has at least one of them. */
function genWords(letters,maxLen,must=[]){
  const known=new Set(letters),out=[];
  for(const w of Object.keys(window.WOORDEN_NL||{})){
    if(w.length>maxLen)continue;
    let ok=true;const seen=new Set();
    for(let i=0;i<w.length&&ok;){
      const two=w.slice(i,i+2);
      if(two==='ch'||two==='ng'||two==='nk')ok=false;
      else if(DUO.includes(two)){ok=known.has(two);seen.add(two);i+=2}
      else{ok=known.has(w[i]);seen.add(w[i]);i++}
    }
    if(ok&&(!must.length||must.some(l=>seen.has(l))))out.push(w);
  }
  return out.sort((a,b)=>level(a)-level(b)); // a stable sort: within a level the order of the file, earliest learned first
}
/* A round of Woorden maken climbs: the words of genWords in n groups, one per step, card 1 from the first and so on.
   At most about a third of the steps are level 1, when there are enough harder words. null = too few words to climb with. */
const HARDER=20;
function ladder(words,n){
  if(words.length<3*n)return null;
  const cut=(l,k)=>Array.from({length:k},(_,i)=>l.slice(Math.floor(i*l.length/k),Math.floor((i+1)*l.length/k)));
  const easy=words.filter(w=>level(w)===1),hard=words.filter(w=>level(w)>1),e=Math.min(Math.ceil(n/3),easy.length);
  return hard.length>=HARDER?[...cut(easy,e),...cut(hard,n-e)]:cut(words,n);
}

/* the one line that says what a round asks. c may be anything: it goes through norm() first */
function describe(game,c,klein){
  c=norm(c,game,klein);
  const cs=c.case==='upper'?' · hoofdletters':c.case==='mix'?' · klein en groot':'';
  if(game==='letters')return c.letters.join(' ')+cs;
  if(game==='words'){
    if(c.src==='list')return c.words.slice(0,6).join(', ')+(c.words.length>6?'…':'')+cs;
    return c.gen.join(' ')+(c.must.length?' · ★ '+c.must.join(' '):'')+` · tot ${c.maxLen} letters`+cs;
  }
  if(game==='math'){
    const pm=c.ops.filter(o=>o==='+'||o==='−'),tb=c.ops.filter(o=>o==='×'||o==='÷');
    return [pm.length?pm.join(' ')+(c.mix==='tot'?' · tot ':' · splitsen ')+c.getal:'',tb.length?tb.join(' ')+' · tafel '+c.tabs.join(', '):''].filter(Boolean).join(' · ');
  }
  if(game==='colors')return c.colors.length===COLS.length?'alle kleuren':c.colors.join(' ');
  return {num:'getallen',count:'tellen'}[c.wat]?{num:'getallen',count:'tellen'}[c.wat]+' tot '+c.tot:'getallen en tellen tot '+c.tot;
}

return {ABC,DUO,ALL,OPS,COLS,TOT,WAT,GAMES,def,oldMax,norm,fromUrl,level,genWords,ladder,describe};
})();
