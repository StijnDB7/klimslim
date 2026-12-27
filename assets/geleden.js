/* Hoe lang geleden?: an event with its picture, the child taps how long ago it was, and then the time line shows it: always to scale, so for a
   long time ago the line zooms out, and the line before is a small piece at 'nu'. The buttons under it go back to a shorter line.
   The third question of a round is a comparison (Wie zit dichter?): guess first, then the line.
   The events, choices and all numbers of the line: assets/geleden-data.js; the line: assets/geleden-lijn.js; the drawings: assets/geleden-prent.js.
   A round is 5 questions. Differences from the game contract: the game checks itself (no Juist/Fout); a wrong tap only shakes and the reward
   scene never steps back; there is nothing to set (the choices come closer by themselves after 3 right in a row), so no settings screen, no
   Delen and no Bewaren. It is not one of the rounds of the Uitdaging.
   Kept on this device: Geleden.KEY ('klimslim-geleden'), per player what was played (Geleden.norm). */
{
const $=id=>document.getElementById(id);
const G=Geleden,app=$('app'),wait=ms=>new Promise(r=>setTimeout(r,ms)),still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let mem=null; // when storage fails, this page still remembers
function load(){try{const t=localStorage.getItem(G.KEY);if(t!=null)return G.norm(JSON.parse(t))}catch(e){}return G.norm(mem)}
function save(s){mem=s;try{localStorage.setItem(G.KEY,JSON.stringify(s))}catch(e){}}
/* read again each time: another tab may have played too */
const known=()=>load().p[who]||G.normP(null);
function learn(fn){const s=load();if(!s.p[who])s.p[who]=G.normP(null);fn(s.p[who]);save(s)}

let who='-',round=0,R=[],i=0,q=null,clean=true,busy=true,since=0,score,played=[],ids=[],show=0,chain=Promise.resolve();
const reward=Reward($('hill'),{steps:G.N,compact:true}),line=GeledenLijn.create($('lijn'));

function start(){
  round++;app.classList.remove('won');reward.setSteps(G.N);reward.reset();chain=Promise.resolve();
  const p=Wortels.player();who=p?p.id:'-';
  R=G.ronde(known());i=0;played=[];ids=[];score={right:0,t0:0,hard:G.moeilijk(known())};question();
}
function button(html,label,fn){const b=document.createElement('button');b.type='button';b.innerHTML=html;if(label)b.setAttribute('aria-label',label);b.addEventListener('click',()=>fn(b));return b}
const groot=n=>{const [a,b]=G.delen(n);return `<b>${a}</b>${b}`};
function question(){
  q=R[i];clean=true;show++;line.stop();
  app.classList.remove('klaar');app.classList.toggle('duel',!!q.cmp);
  $('teller').textContent=`${i+1} van ${G.N}`;$('tijd').hidden=true;$('next').hidden=true;$('stappen').replaceChildren();$('uitleg').textContent='';
  const k=$('keuze');k.hidden=false;k.className=q.cmp?'twee':'';
  if(q.cmp){
    const c=q.cmp;$('prent').innerHTML=GeledenPrent.pic(c.pic);$('naam').textContent='';$('vraag').textContent=c.q;
    k.replaceChildren(...c.opts.map(([id,t],n)=>button((id?GeledenPrent.pic(id):'')+(id?t:`<b>${t}</b>`),'',b=>tap(b,n===c.right))));
  }else{
    const {opts,right}=G.keuzes(q.e,G.moeilijk(known()));
    $('prent').innerHTML=GeledenPrent.pic(q.e.id);$('naam').textContent=q.e.name;$('vraag').textContent='Hoe lang geleden?';
    k.replaceChildren(...opts.map((n,j)=>button(groot(n),G.tekst(n),b=>tap(b,j===right))));
  }
  busy=false;since=performance.now();
}
async function tap(b,ok){
  if(busy||performance.now()-since<350)return; // a double tap never answers the next question
  if(!score.t0)score.t0=Date.now();
  if(!ok){clean=false;b.classList.add('fout');b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');return}
  busy=true;const r=round;b.classList.add('ok');
  if(clean)score.right++;
  if(q.cmp)learn(p=>G.vergeleken(p,q.cmp.id));else{ids.push(q.e.id);learn(p=>G.klaar(p,q.e.id,clean,ids))}
  chain=chain.then(()=>r===round?reward.up():null).catch(()=>{});
  await wait(600);
  if(r===round)answer(r);
}
/* the answer: the line, then Verder (after the last one: the finish) */
async function answer(r){
  const last=i===G.N-1,me=++show;
  $('keuze').hidden=true;$('prent').innerHTML='';$('tijd').hidden=false;app.classList.add('klaar');
  $('next').hidden=last;$('next').classList.add('wacht');
  if(q.cmp){$('naam').textContent='';$('vraag').textContent=q.cmp.zeg;await line.kloof(q.cmp)}
  else{
    $('vraag').textContent=G.tekst(G.rond(q.e))+' geleden';
    const age=G.jaren(q.e),n=G.stappen(age).length,ev={e:q.e,age,more:played.slice()};
    buttons(n);played.push({e:q.e,age});
    await line.stap(null,0,ev);mark(0);
    for(let k=1;k<n&&me===show;k++){
      await wait(still()?1100:k===1?900:500); // the first line stays a moment longer: jij, opa en oma
      if(me!==show)break;
      mark(k);await line.stap(line.span,k);
    }
  }
  if(r!==round)return;
  if(last){await wait(900);if(r===round)finish(r)}
  else $('next').classList.remove('wacht');
}
/* a button per line: tap one to see that line again (also while it still zooms out) */
function buttons(n){
  $('stappen').replaceChildren(...G.STEPS.slice(0,n).map((s,k)=>{
    const b=button(groot(s).replace(/(miljoen|miljard).jaar/,'$1'),'De lijn van '+G.tekst(s),()=>{show++;mark(k);line.stap(line.span,k)});b.style.setProperty('--k',GeledenLijn.KLEUR[k]);return b;
  }));
}
function mark(k){
  [...$('stappen').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
  $('uitleg').textContent=k?`Deze lijn is ${G.STEPS[k]/G.STEPS[k-1]} keer zo lang.`:'Een lijn van 100 jaar.';
}
$('next').addEventListener('click',()=>{if($('next').classList.contains('wacht'))return;i++;question()});
function finish(r){
  const {right,t0,hard}=score,bad=G.N-right;
  Round.end({app,reward,play:{game:'hoelanggeleden',name:null,kind:'hoelanggeleden',ms:Date.now()-t0,right,wrong:bad,skip:0,info:hard?'de keuzes dicht bij elkaar':'de keuzes ver uit elkaar'},
    pay:{steps:G.N,right,wrong:bad},wait:chain,alive:()=>r===round});
}
$('again').addEventListener('click',start);
start();
}
