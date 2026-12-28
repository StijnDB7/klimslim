/* Gekke zinnen: French and English for the first grade. The parent reads a silly sentence aloud (its Dutch translation stands small
   below it), the child taps who does it and then what, where or with whom, in about 1 in 4 sentences also the action, and the scene plays.
   The words, sentences and rounds are assets/gekke-data.js, the drawings and scenes assets/gekke-prent.js.
   A round is 5 sentences: a small story, or a mix with the words this player should see again.
   Differences from the game contract: the game checks itself (no Juist/Fout); a wrong tap only shakes and the reward scene never steps
   back, so a mistake is never fun to make and a round always ends; the settings have only the language, no steps (a round is always 5
   sentences), so there is nothing to share or keep: no Delen, no Bewaren. It is not one of the rounds of the Uitdaging.
   Kept on this device: Gekke.KEY ('klimslim-gekkezinnen') with, per player and per language, the words (Gekke.norm). The language is a setting:
   a player's own is {taal} under the same key in assets/instel.js; the one next to the words is the shared one, for who has not chosen yet. */
{
const $=id=>document.getElementById(id);
const G=Gekke,app=$('app'),N=5,LANG={fr:'Frans',en:'Engels'};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let mem=null; // when storage fails, this page still remembers
function load(){try{const t=localStorage.getItem(G.KEY);if(t!=null)return G.norm(JSON.parse(t))}catch(e){}return G.norm(mem)}
function save(s){mem=s;try{localStorage.setItem(G.KEY,JSON.stringify(s))}catch(e){}}
/* change what this player knows in the language of the round; read again each time, another tab may have played too */
function learn(fn){const s=load();if(!s.p[who])s.p[who]=G.norm({p:{[who]:{}}}).p[who];fn(s.p[who][taal]);save(s)}
const known=()=>{const s=load();return s.p[who]?s.p[who][taal]:G.normP(null)};

const myTaal=()=>{try{const t=Instel.get(G.KEY);if(t!=null)return G.norm(JSON.parse(t)).taal}catch(e){}return load().taal};
let taal=myTaal(),who='-',round=0,R=null,i=0,qs=[],q=null,wrong=[],clean=true,busy=true,since=0,score,hints=0,timer=0,chain=Promise.resolve();
const reward=Reward($('hill'),{steps:N,compact:true});

const ASK={who:'Wie doet het?',obj:'Wat?',of:'Van wie?',at:'En wie nog?',act:'Wat gebeurt er?'};
const ask=()=>q.slot==='at'&&!G.isChar(q.right.id)?(G.ACTS[R.z[i].act].char&&R.z[i].act!=='hide'?'Wat?':'Waar?'):ASK[q.slot];

function start(){
  round++;clearTimeout(timer);app.classList.remove('won');reward.setSteps(N);reward.reset();chain=Promise.resolve();
  const p=Wortels.player();who=p?p.id:'-';
  score={right:0,t0:0};R=G.ronde(known());i=0;sentence();
}
function sentence(){
  const z=R.z[i];
  $('naam').textContent=`${R.name} · ${i+1} van ${N}`;
  const t=G.tekst(z,taal);$('tekst').lang=taal;$('tekst').textContent=t;$('tekst').className=t.length>40?'lang':''; // a long one smaller: always two lines, so nothing jumps
  $('nl').textContent=G.tekst(z,'nl');
  $('toneel').hidden=true;$('toneel').innerHTML='';$('next').hidden=true;$('keuze').hidden=false;
  qs=G.vragen(z,known(),R.ask.includes(i));clean=true;question();
}
/* what a picture is, for a screen reader */
function label(o,k){
  if(o.z)return 'Prentje '+(k+1);
  if(G.isChar(o.id))return G.CHARS[o.id].nl[1];
  const t=G.THINGS[o.id],n=o.n||1;return [n>1?G.NUM.nl[n]:'',o.col?G.COLORS[o.col].nl:'',n>1&&t.nl[2]||t.nl[1]].filter(Boolean).join(' ');
}
function question(){
  q=qs.shift();wrong=[];
  const box=$('keuze'),isNew=!known().w[q.slot==='act'?R.z[i].act:q.right.id];
  $('vraag').textContent=ask();
  box.className=(q.opts.length===3?'drie':'')+(q.slot==='act'?' doen':'');
  box.replaceChildren(...q.opts.map((o,k)=>{
    const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',label(o,k));
    b.innerHTML=o.z?Prent.scene(o.z).html:Prent.pic(o);b.addEventListener('click',()=>tap(b,o));return b;
  }));
  busy=false;since=performance.now();hints=0;hint(isNew?9000:16000); // the parent reads first
}
/* the child hesitates: the right picture wiggles, a few times at most */
function hint(ms){
  clearTimeout(timer);const r=round,now=q;
  timer=setTimeout(()=>{
    if(r!==round||now!==q||busy||hints>=4)return;
    hints++;const b=$('keuze').children[q.opts.indexOf(q.right)];
    b.classList.remove('wiebel');void b.offsetWidth;b.classList.add('wiebel');hint(7000);
  },ms);
}
async function tap(b,o){
  if(busy||performance.now()-since<350)return; // a double tap never answers the next question
  if(!score.t0)score.t0=Date.now();
  if(o!==q.right){
    clean=false;if(!wrong.includes(o))wrong.push(o);
    b.classList.remove('nope','wiebel');void b.offsetWidth;b.classList.add('nope');
    hint(wrong.length>1?2500:9000);return;
  }
  busy=true;clearTimeout(timer);const r=round,z=R.z[i];
  b.classList.remove('wiebel');b.classList.add('ok');$('keuze').classList.add('klaar');
  const l=G.geleerd(z,q,wrong);learn(p=>{for(const w in l)G.mark(p,w,l[w])});
  await wait(650);
  if(r!==round)return;
  if(qs.length)question();else show(z,r);
}
/* the sentence happens: 1 to 2 seconds, then the picture stays until Volgende zin */
async function show(z,r){
  learn(p=>G.words(z).forEach(w=>G.mark(p,w,null))); // the words that were not asked are seen
  if(clean)score.right++;
  const s=Prent.scene(z),last=i===N-1,t=$('toneel');
  $('vraag').textContent='';$('keuze').hidden=true;t.hidden=false;t.innerHTML=s.html;$('next').hidden=last;$('next').disabled=true;
  await Prent.play(t.firstElementChild,s.anim);
  if(r!==round)return;
  $('vraag').textContent='Goed zo!';
  chain=chain.then(()=>r===round?reward.up():null).catch(()=>{});
  if(last)finish(r);else{$('next').disabled=false}
}
$('next').addEventListener('click',()=>{if($('next').disabled)return;i++;sentence()});
function finish(r){
  const {right,t0}=score,bad=N-right;
  learn(p=>G.klaar(p,R.id));
  Round.end({app,reward,play:{game:'gekkezinnen',name:null,kind:'gekkezinnen',ms:Date.now()-t0,right,wrong:bad,skip:0,info:`${LANG[taal]} · ${R.name}`},
    pay:{steps:N,right,wrong:bad},wait:chain,alive:()=>r===round});
}
$('again').addEventListener('click',start);

/* settings: only the language */
let d=taal;
const drawSheet=()=>{for(const b of $('taal').children){const on=b.dataset.t===d;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}};
const SHEET=Help.sheet($('sheet'));
function openSheet(){d=taal;drawSheet();SHEET.open()}
$('gear').addEventListener('click',openSheet);
$('taal').addEventListener('click',e=>{const b=e.target.closest('button');if(b){d=b.dataset.t;drawSheet()}});
$('done').addEventListener('click',()=>{taal=d;if(Instel.player())Instel.set(G.KEY,JSON.stringify({taal}));else{const s=load();s.taal=d;save(s)}SHEET.close();start()});
start();openSheet();
}
