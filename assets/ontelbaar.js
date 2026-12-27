/* Ontelbaar (ontelbaar.html): 10 of these make 1 of those, from 1 wortel to een miljard in 82 taps, and then zero after zero to a googol
   and past it. The numbers, names and storage: assets/ontelbaar-data.js. The picture: assets/ontelbaar-prent.js.
   Differences from the game contract, all on purpose:
   - no steps, no settings, no levels, no Juist/Fout from the parent: the child taps, and three questions (at duizend, miljoen, miljard) give right and wrong;
   - its own picture instead of a reward scene, so fight.js and snowball.js are not loaded;
   - no Delen and no Bewaren (share.js is not loaded): there is nothing to set, and the record stays on this device;
   - the round ends at een miljard (score and wortels once, S = 5, so 10 at most), but the child plays on: Klaar ends the game itself.
     Before een miljard Klaar pays and logs nothing.
   A game stays on the device until Klaar, so 82 taps are not lost by a reload or Terug. q = 3 is saved before the wortels are paid, so the same
   game never pays twice. The purple wortels of the pile are play wortels: only Round.end below touches the counter, never a tap. */
{
const $ = id => document.getElementById(id), O = Ontelbaar;
const app = $('app'), plus = $('plus'), keuze = $('keuze'), knoppen = [...keuze.children];
const stil = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const prent = OntelbaarPrent.create($('beeld'));
const DUBBEL = 450; // ms: a tap this soon after the buttons changed was meant for the button that was there before

/* fase: 'tik' (the big button), 'wacht' (the zoom before a question, the party), 'vraag', 'einde'. ronde: old timers stop when it changes */
let g, had, fase = '', sinds = 0, laatst = 0, ronde = 0, wie = '', goed = '', nieuwRecord = false;
const nu = f => { fase = f; sinds = performance.now() };
const mag = f => fase === f && performance.now() - sinds >= DUBBEL;
const straks = (ms, f) => { const r = ronde; setTimeout(() => { if (r === ronde) f() }, ms) };

const BIJ = ['', 'Kijk! Mijn eerste bos!', 'Een hele kist? Voor mij?', 'Pfoe! Een kar vol!', 'Een bestelwagen? Waar laat ik die?', 'Stop! Het is te veel!', 'Help! Ik zit vast in de wortels!', 'Mmpf! Nog een boot?', 'Mmmmpf!', 'Blub! Het schip zinkt bijna!'];
const NOG = 'Nee hoor, dit heeft nog een naam!';

function getal() {
  const naam = O.naam(g), c = O.cijfers(g), { u, m } = O.pil(g.t), n = $('naam');
  n.textContent = naam; n.classList.toggle('lang', naam.length > 21);
  $('cijfers').textContent = c; $('cijfers').dataset.maat = c.length < 20 ? 0 : c.length < 45 ? 1 : c.length < 84 ? 2 : 3;
  app.classList.toggle('ver', g.z > 9);
  const e = O.EENHEID[u];
  $('rij').textContent = g.z > 9 ? O.rij(g.z) : u >= 6 && m === 1 ? 'Op een rij: ' + O.rij(u) : !g.t ? '' : u ? `${m} ${m === 1 ? e.een : e.meer}${u > 1 ? ' vol' : ''} wortels` : m === 1 ? 'wortel' : 'wortels';
}
function tip() {
  const { u, m } = O.pil(g.t), e = O.EENHEID;
  $('tip').textContent = !g.t ? 'Tik op de grote knop!' : g.n ? 'Er komt er altijd nog één bij.' : g.z === O.MAXZ ? 'Een 1 met 100 nullen!' :
    houd() ? (g.z > 9 ? 'Hou de knop vast!' : 'Kun jij tot ontelbaar?') : m === 1 && u ? `10 ${e[u - 1].meer} = ${e[u].nog.replace('een', '1')}!` :
    `Nog ${10 - m} ${10 - m === 1 ? e[u].een : e[u].meer}, dan heb je ${e[u + 1].nog}.`;
}
/* the big button: what one tap adds, and a drawing of it */
function knop() {
  if (O.open(g) >= 0 && plus.dataset.staat) return; // a new button only after the question
  const { u } = O.pil(g.t), deel2 = g.t === O.MAXT, gek = deel2 && g.z < O.MAXZ, tekst = gek ? 'ONTELBAAR!' : O.knop(g), was = plus.dataset.staat, staat = deel2 ? (gek ? 'gek' : 'een') : 'u' + u;
  if (was !== staat) {
    plus.dataset.staat = staat; plus.dataset.kleur = deel2 ? 0 : u % 4; plus.classList.toggle('gek', gek); plus.classList.toggle('hou', deel2);
    const [w, h] = [OntelbaarPrent.UNITS[u].w, OntelbaarPrent.UNITS[u].h];
    plus.innerHTML = deel2 ? `<b>${tekst}</b><span>${gek ? 'nog een nul erbij' : 'nog één wortel erbij'}</span>` :
      `<svg viewBox="${-w / 2} ${-h} ${w} ${h}" aria-hidden="true"><use href="#oM${u}"/></svg><b${tekst.length > 8 ? ' class="lang"' : ''}>${tekst}</b>${u ? `<span>${O.EENHEID[u].nog}</span>` : ''}`;
  }
}
function toon(beweeg) { getal(); tip(); knop(); prent.zet(g, beweeg); $('klaar').disabled = !g.t }

/* ---- one tap ---- */
function tik() {
  if (fase !== 'tik') return false;
  const na = O.tik(g); if (!na) return false;
  const t = Date.now(); na.ms = Math.min(864e5, g.ms + (laatst ? Math.min(t - laatst, 30000) : 0)); laatst = t; // a break counts for half a minute at most
  const was = g; g = na;
  if (O.verder(g, had) > 0) nieuwRecord = true;
  O.bewaar(g); toon(true);
  const { u, m } = O.pil(g.t);
  if (g.t < O.MAXT || g.z === 9) prent.zeg(m > 3 ? '' : BIJ[u]);
  else if (g.n) prent.zeg('Er is er altijd nog één!');
  else prent.zeg(g.z === O.MAXZ ? NOG + ' Een googol!' : O.heeftNaam(g.z) ? NOG : 'Tel jij de nullen nog?');
  if (g.z === O.MAXZ && was.z < O.MAXZ) { stop(); nu('wacht'); straks(900, () => nu('tik')) } // the button is another one now
  if (O.open(g) >= 0) { nu('wacht'); plus.disabled = true; straks(stil() ? 500 : 1300, vraag) }
  return true;
}
/* Holding (only in part 2): on and on, faster and faster, until the finger goes up, the page is hidden or Klaar */
let houT = 0, vinger = null;
function stop() { clearTimeout(houT); houT = 0; vinger = null; plus.classList.remove('in') }
const houd = () => g.t === O.MAXT && g.q === 3;
plus.addEventListener('pointerdown', e => {
  if (!houd() || fase !== 'tik' || e.button || vinger !== null) return;
  vinger = e.pointerId; try { plus.setPointerCapture(vinger) } catch (x) { }
  plus.classList.add('in'); tik();
  let pauze = 330;
  const door = () => { houT = 0; if (vinger === null || document.hidden || !tik()) return; if (vinger === null) return; pauze = Math.max(65, pauze * .9); houT = setTimeout(door, pauze) };
  if (vinger !== null) houT = setTimeout(door, 480);
});
for (const s of ['pointerup', 'pointercancel', 'lostpointercapture']) plus.addEventListener(s, e => { if (e.pointerId === vinger) stop() });
document.addEventListener('visibilitychange', () => { if (document.hidden) stop() });
addEventListener('blur', stop); addEventListener('pagehide', stop);
plus.addEventListener('contextmenu', e => e.preventDefault()); // a long press on Android
let muis = false; // part 2 with a finger was done at pointerdown: its click is not another tap; a click from the keyboard is
plus.addEventListener('pointerdown', () => { muis = houd() }, true);
plus.addEventListener('click', e => { if (houd() && muis && e.detail) return; muis = false; tik() });

/* ---- the three questions: 'Wat is het meest?' ---- */
function vraag() {
  const v = O.vraag(O.open(g)); goed = v.goed;
  v.keuzes.forEach((k, i) => { knoppen[i].textContent = k; knoppen[i].className = '' });
  plus.classList.add('weg'); $('vraag').classList.remove('weg'); $('tip').textContent = 'Een vraagje!'; nu('vraag');
  $('vraagT').focus({ preventScroll: true });
}
keuze.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !mag('vraag')) return;
  const juist = b.textContent === goed; g = O.antwoord(g, juist);
  if (!juist) {
    O.bewaar(g); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 500);
    $('tip').textContent = 'Probeer nog eens.'; return;
  }
  const opgeslagen = O.spel(), dubbel = opgeslagen && opgeslagen.q >= g.q; // the same game in another tab got here first
  b.classList.add('goed'); $('tip').textContent = 'Goed zo!'; O.bewaar(g); nu('wacht');
  const klaar = g.q === 3;
  if (klaar && !dubbel) miljard();
  straks(klaar ? 1500 : 700, verder);
});
function verder() { plus.disabled = false; plus.classList.remove('weg'); $('vraag').classList.add('weg'); tip(); knop(); nu('tik'); if (houd()) prent.zeg('Ontelbaar? Probeer maar!') }
/* een miljard: the round is finished, once per game. No app: the class won would end the game, and the child plays on */
function miljard() {
  Round.end({ reward: { win: t => Reward.party($('beeld'), t) }, cheer: 'Een miljard!', pay: { steps: 5, right: g.right, wrong: g.wrong },
    play: { game: 'ontelbaar', name: null, kind: 'ontelbaar', ms: g.ms, right: g.right, wrong: g.wrong, skip: 0, info: 'tot een miljard' } });
}

/* ---- Klaar and a new game ---- */
$('klaar').addEventListener('click', () => {
  if (!g.t || fase === 'einde') return;
  stop(); ronde++; O.bewaar(null); nu('einde');
  $('eindT').textContent = `Je telde tot ${O.naam(g)}!`;
  $('eindR').textContent = (g.z > 9 ? 'Ontelbaar? Er is er altijd nog één meer. ' : '') + (nieuwRecord ? (had ? 'Nieuw record!' : 'Dat is je eerste record!') : `Record: ${O.naam(had)}.`);
  app.classList.add('klaar'); $('eindT').focus({ preventScroll: true });
});
function start() {
  ronde++; stop(); wie = O.wie(); had = O.record(); g = O.spel() || O.nieuw(); laatst = 0;
  nieuwRecord = false; Reward.clearParty($('beeld')); app.classList.remove('klaar');
  plus.disabled = false; plus.classList.remove('weg'); $('vraag').classList.add('weg'); plus.dataset.staat = '';
  prent.zeg(''); toon(false); nu('tik');
  if (g.t) { $('tip').textContent = 'Je was hier gebleven. Tik maar verder!'; if (O.open(g) >= 0) vraag() }
}
$('again').addEventListener('click', () => { if (mag('einde')) start() });
/* the browser kept this page: somebody else may play now, or this game went on in another page */
addEventListener('pageshow', e => { if (e.persisted && (fase !== 'einde' || O.wie() !== wie)) start() });
start();
}
