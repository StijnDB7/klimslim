/* Uitdaging (challenge): the parent puts 2 to 5 rounds together (uitdaging.html), each a flash-card game with its own options.
   Every right answer that gets the child further than before in a round earns a snowball; at the end the child throws them
   at the fox (assets/jacht.js). This file is the part both sides share:
   - the stored challenge ('klimslim-uitdaging': per age view {len, rounds:[{g, c, info}]}, the last one put together),
     the challenge being played ('klimslim-uitdaging-spel', so a closed or reloaded page can go on) and the records
     ('klimslim-uitdaging-record', per age view, number of rounds and length: a longer challenge is not compared with a shorter one);
   - the hook for flash.js (Uitdaging.flash): letters.html?uitdaging=spel plays the current round, ?uitdaging=kies&ronde=<i>
     only picks the options of one round (uitdaging.html opens it in a frame over its list, with &in=1: then it tells the list
     with a message when it is drawn ('open'), kept ('klaar') or closed ('dicht')). Neither touches the game's own settings, saves or scores;
   - sum(): the one line in the list that says what a round will ask.
   A round's options c are what that game's Delen sends (flash.js shareable()); null means "as this game is set on this device".
   They always go through the game's own norm() in flash.js. Nothing here leaves the device; a challenge has no Delen. */
window.Uitdaging = (() => {
  const SETUP = 'klimslim-uitdaging', RUN = 'klimslim-uitdaging-spel', REC = 'klimslim-uitdaging-record';
  /* the games a round can be (flash.js GAME ids), their page and their entry in Help.GAMES */
  const GAMES = {
    letters: { name: 'Letters', page: 'letters.html', help: 'letters' },
    words: { name: 'Woorden', page: 'woorden.html', help: 'woorden' },
    math: { name: 'Rekenen', page: 'rekenen.html', help: 'rekenen' },
    colors: { name: 'Kleuren', page: 'kleuren.html', help: 'kleuren' },
    count: { name: 'Tellen', page: 'tellen.html', help: 'tellen' }
  };
  const OFFER = { 3: ['letters', 'colors', 'count'], 5: ['letters', 'words', 'math', 'colors', 'count'] };
  const START = { 3: ['colors', 'count', 'letters'], 5: ['letters', 'words', 'math'] };
  const LENS = [5, 8, 10], MIN = 2, MAX = 5;
  const BONUS = wrong => wrong === 0 ? 3 : wrong <= 2 ? 1 : 0; // a round without mistakes: +3, with one or two: +1

  const load = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch (e) { return null } };
  const keep = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } };
  const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
  const text = (v, n) => typeof v === 'string' ? v.slice(0, n) : null;
  const ageOf = v => +v === 3 ? 3 : 5;

  /* one round: a game this age view offers, its options (checked again by flash.js norm()) and a line to recognise them */
  function normRound(r, age) {
    if (!r || typeof r !== 'object' || !OFFER[age].includes(r.g)) return null;
    let c = r.c && typeof r.c === 'object' && !Array.isArray(r.c) ? r.c : null;
    try { if (c && JSON.stringify(c).length > 20000) c = null } catch (e) { c = null }
    return { g: r.g, c, info: c ? text(r.info, 160) : null };
  }
  function normSetup(s, age) {
    const o = s && typeof s === 'object' ? s : {};
    let rounds = Array.isArray(o.rounds) ? o.rounds.map(r => normRound(r, age)).filter(Boolean).slice(0, MAX) : [];
    if (rounds.length < MIN) rounds = START[age].map(g => ({ g, c: null, info: null }));
    return { len: LENS.includes(o.len) ? o.len : 5, rounds };
  }
  const setup = age => normSetup((load(SETUP) || {})[age], age);
  const saveSetup = (age, s) => { const all = load(SETUP); const o = all && typeof all === 'object' && !Array.isArray(all) ? all : {}; o[age] = normSetup(s, age); keep(SETUP, o) };

  /* the challenge being played: at = the round now (rounds.length: the fox hunt), got = what each finished round earned,
     hunt = the fox hunt so far (null before it starts) */
  function normRun(r) {
    if (!r || typeof r !== 'object' || r.v !== 1) return null;
    const age = ageOf(r.age), s = normSetup({ len: r.len, rounds: r.rounds }, age);
    if (!Array.isArray(r.rounds) || s.rounds.length !== r.rounds.length) return null;
    const got = Array.isArray(r.got) ? r.got.slice(0, s.rounds.length).map(x => x && typeof x === 'object' ? {
      balls: int(x.balls, 0, 10) ? x.balls : 0, bonus: int(x.bonus, 0, 3) ? x.bonus : 0,
      right: int(x.right, 0, 9999) ? x.right : 0, wrong: int(x.wrong, 0, 9999) ? x.wrong : 0, ms: int(x.ms, 0, 864e5) ? x.ms : 0, info: text(x.info, 160) || ''
    } : null) : [];
    if (got.some(x => !x) || !int(r.at, 0, s.rounds.length) || got.length !== r.at) return null;
    const total = got.reduce((n, x) => n + x.balls + x.bonus, 0);
    let hunt = null;
    if (r.at === s.rounds.length && r.hunt && typeof r.hunt === 'object') {
      const h = r.hunt;
      hunt = { left: int(h.left, 0, total) ? h.left : total, score: int(h.score, 0, 1e6) ? h.score : 0, throws: int(h.throws, 0, total) ? h.throws : 0,
        hits: int(h.hits, 0, total) ? h.hits : 0, streak: int(h.streak, 0, total) ? h.streak : 0 };
    }
    return { v: 1, age, len: s.len, rounds: s.rounds, at: r.at, got, hunt, t0: int(r.t0, 0, 9e15) ? r.t0 : Date.now(), logged: r.logged === true };
  }
  const run = () => normRun(load(RUN));
  const saveRun = r => keep(RUN, r);
  const newRun = age => { const s = setup(age); const r = { v: 1, age, len: s.len, rounds: s.rounds, at: 0, got: [], hunt: null, t0: Date.now(), logged: false }; saveRun(r); return r };
  const balls = r => r.got.reduce((n, x) => n + x.balls + x.bonus, 0);

  const q = n => n === 3 ? '?leeftijd=3' : '';
  const home = age => 'uitdaging.html' + q(age);
  /* the page of the round now; letters for the 3-4 view is Letters with its own easy letters (letters.html?leeftijd=3) */
  /* sum(g, c, age): one line that says what a round will ask ('b d p q', '+ − · tot 10'): its own options c over this device's
     settings for that game, as flash.js does, read with the same keys and defaults. Only for showing: flash.js norm() decides */
  const ALL = [...'abcdefghijklmnopqrstuvwxyz', 'aa', 'ee', 'oo', 'uu', 'ie', 'oe', 'eu', 'ui', 'ij', 'ei', 'ou', 'au'];
  const OPS = ['+', '−', '×', '÷'], COLS = ['rood', 'blauw', 'geel', 'groen', 'oranje', 'paars', 'roze', 'bruin', 'zwart', 'wit', 'grijs'];
  const SLUG = { letters: 'letters', words: 'woorden', math: 'rekenen', colors: 'kleuren', count: 'tellen' };
  function own(g, age) {
    const klein = g === 'letters' && age === 3;
    let s = load('klimslim-' + SLUG[g] + (klein ? '-klein' : ''));
    if (!s && !klein && ['letters', 'words', 'math'].includes(g)) s = load('klimslim-letters') || load('bdhill'); // older versions
    s = s && typeof s === 'object' && !Array.isArray(s) ? Object.assign({}, s) : {};
    if (!('getal' in s) && Number.isInteger(s.max)) s.getal = Math.min(20, Math.max(2, s.max));
    if (s.mode && !s.case) s.case = s.mode;
    const set = load('klimslim-letterset'); // Letters and Woorden maken share one letter set (LSET in flash.js)
    if (Array.isArray(set) && !klein) {
      const l = ALL.filter(x => set.includes(x)), max = [2, 3, 4, 5].includes(s.maxLen) ? s.maxLen : 4, m = Array.isArray(s.must) ? s.must.filter(x => l.includes(x)) : [];
      if (g === 'letters' && l.length >= 2) s.letters = l;
      if (g === 'words' && nWords(l, max, m) >= 2) { s.gen = l; s.must = m } // as flash.js: only when the set gives at least 2 words
    }
    return s;
  }
  /* how many words of assets/woorden-nl.js (loaded on uitdaging.html) Woorden maken finds with these letters; as genWords() in flash.js */
  function nWords(letters, max, must) {
    const W = window.WOORDEN_NL; if (!W) return 2; // no word list here: take the set, as most often
    const known = new Set(letters), duo = ALL.filter(x => x.length > 1); let n = 0;
    for (const w of Object.keys(W)) {
      if (w.length > max) continue;
      let ok = true; const seen = new Set();
      for (let i = 0; i < w.length && ok;) {
        const two = w.slice(i, i + 2);
        if (two === 'ch' || two === 'ng' || two === 'nk') ok = false;
        else if (duo.includes(two)) { ok = known.has(two); seen.add(two); i += 2 }
        else { ok = known.has(w[i]); seen.add(w[i]); i++ }
      }
      if (ok && (must.length < 2 ? must.every(l => seen.has(l)) : must.some(l => seen.has(l))) && ++n >= 2) return n;
    }
    return n;
  }
  function sum(g, c, age) {
    const s = Object.assign(own(g, age), c && typeof c === 'object' ? c : {});
    const pick = (v, ok) => Array.isArray(v) ? ok.filter(x => v.includes(x)) : [];
    const cs = s.case === 'upper' ? ' · hoofdletters' : s.case === 'mix' ? ' · klein en groot' : '';
    if (g === 'letters') { const l = pick(s.letters, ALL); return (l.length >= 2 ? l : age === 3 ? ['a', 'i', 'm', 'o', 's'] : ['b', 'd']).join(' ') + cs }
    if (g === 'words') {
      if (s.src === 'list') { const w = Array.isArray(s.words) ? s.words.filter(x => typeof x === 'string' && x.trim()).map(x => x.trim()) : []; return (w.length >= 2 ? w : ['maan', 'boom', 'kat', 'vis', 'roos', 'deur', 'huis', 'bal']).join(', ') + cs }
      let gen = pick(s.gen, ALL); if (!gen.length) gen = pick(['m', 'a', 'aa', 'n', 's', 'i', 'k', 'r', 'p', 'oo', 'ee', 't'], ALL);
      const must = pick(s.must, gen), max = [2, 3, 4, 5].includes(s.maxLen) ? s.maxLen : 4;
      return gen.join(' ') + (must.length ? ' · ★ ' + must.join(' ') : '') + ` · tot ${max} letters` + cs;
    }
    if (g === 'math') {
      let ops = pick(s.ops, OPS); if (!ops.length) ops = ['+'];
      const pm = ops.filter(o => o === '+' || o === '−'), tb = ops.filter(o => o === '×' || o === '÷'), n = int(s.getal, 2, 20) ? s.getal : 5;
      let tabs = Array.isArray(s.tabs) ? [...new Set(s.tabs.filter(x => int(x, 1, 100)))] : []; if (!tabs.length) tabs = [2];
      return [pm.length ? pm.join(' ') + (s.mix === 'tot' ? ' · tot ' : ' · splitsen ') + n : '', tb.length ? tb.join(' ') + ' · tafel ' + tabs.join(', ') : ''].filter(Boolean).join(' · ');
    }
    if (g === 'colors') { let k = pick(s.colors, COLS); if (k.length < 2) k = COLS.slice(0, 4); return k.length === COLS.length ? 'alle kleuren' : k.join(' ') }
    const tot = [3, 5, 10].includes(s.tot) ? s.tot : 5;
    return ({ num: 'getallen', count: 'tellen' }[s.wat] || 'getallen en tellen') + ' tot ' + tot;
  }

  const page = r => { const g = r.rounds[r.at].g; return GAMES[g].page + (r.age === 3 ? '?leeftijd=3&' : '?') + 'uitdaging=spel' };
  const kiesPage = (age, i, g) => GAMES[g].page + (age === 3 ? '?leeftijd=3&' : '?') + 'uitdaging=kies&ronde=' + i;

  /* the record of this kind of challenge (age view, number of rounds and length) */
  const recKey = r => `${r.age}-${r.rounds.length}x${r.len}`;
  const record = r => { const o = load(REC); const n = o && typeof o === 'object' ? o[recKey(r)] : 0; return int(n, 1, 1e6) ? n : 0 };
  const setRecord = (r, n) => { const o = load(REC); const x = o && typeof o === 'object' && !Array.isArray(o) ? o : {}; x[recKey(r)] = n; keep(REC, x) };

  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

  /* the snowball basket: always in view while a challenge is played, with a counter */
  const BASKET = `<svg viewBox="0 0 40 34" aria-hidden="true"><g stroke="#1d2b3a" stroke-width="1.4"><circle cx="13" cy="11" r="6.5" fill="#fff"/><circle cx="26" cy="10" r="7" fill="#fff"/><circle cx="20" cy="6.5" r="6" fill="#fff"/></g>
    <path d="M3 13h34l-4 18H7z" fill="#c98a4b" stroke="#1d2b3a" stroke-width="1.6" stroke-linejoin="round"/><path d="M5.6 19h28.8M6.8 25h26.4M13 13l1 18M20 13v18M27 13l-1 18" stroke="#8a5a35" stroke-width="1.4" fill="none"/><path d="M3 13h34" stroke="#1d2b3a" stroke-width="2.4"/></svg>`;
  const BALL = '<svg viewBox="-10 -10 20 20" aria-hidden="true"><circle r="8.6" fill="#fff" stroke="#9fb6d4" stroke-width="1.4"/><circle cx="-2.6" cy="-2.6" r="2.6" fill="#e3eefa"/></svg>';
  const CSS = `
.mand{display:flex;align-items:center;gap:3px;height:46px;padding:0 11px 0 7px;border-radius:23px;background:var(--card);color:var(--ink);box-shadow:0 3px 0 rgba(0,0,0,.08);font:700 21px/1 var(--ui);flex:none}
.mand svg{width:34px;height:29px;flex:none}
.mand.bump{animation:mandBump .32s cubic-bezier(.2,1.6,.4,1)}
@keyframes mandBump{40%{transform:scale(1.18)}}
.uit-bal{position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;z-index:25;pointer-events:none}
.uit-bal svg{width:100%;height:100%;display:block}
.uit #gear{display:none}
.uit .bar h1{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.uit .bar h1 small{display:block;font:500 13px/1.2 var(--ui);color:var(--muted)}
@media (max-width:379px){.uit .bar{gap:6px}.uit .bar .icon{width:42px;height:42px}.uit .bar h1{font-size:18px}.mand{padding:0 8px 0 5px;height:42px;font-size:18px}.mand svg{width:26px;height:22px}}
@media (max-width:399px){.uit-spel .wb{display:none}} /* a phone: the basket takes the place of the wortels (assets/spelers.js; a round pays nothing of its own) */
.uit-kies #app{visibility:hidden}
.uit-kies #lenRow,.uit-kies #keepPills,.uit-kies #shareMsg,.uit-kies #keepRow,.uit-kies #play,.uit-kies #playLbl,.uit-kies #playRec{display:none!important}
/* between two rounds: a card with the round, the game and the snowballs so far */
.tussen{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(10,20,35,.55)}
.tussen[hidden]{display:none}
.tussen .card{width:100%;max-width:400px;padding:22px 20px 20px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;border:2.5px solid var(--wood);box-shadow:0 6px 0 var(--wood)}
.tussen .rn{font:600 17px var(--ui);color:var(--muted)}
.tussen .ic{width:76px;height:76px;border-radius:22px;display:grid;place-items:center;color:#fff;font:700 30px var(--read)}
.tussen .ic svg{width:46px;height:46px}
.tussen h2{margin:0;font:700 30px/1.1 var(--ui)}
.tussen p{margin:0;color:var(--muted);font-size:16px}
.tussen .got{display:flex;align-items:center;gap:6px;font:600 19px var(--ui);color:var(--ink)}
.tussen .got svg{width:34px;height:29px}
.tussen .big{width:100%;margin-top:8px}`;
  function css() {
    if (document.getElementById('uitdaging-css')) return;
    const s = document.createElement('style'); s.id = 'uitdaging-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  /* a basket element; set(n) shows the count, bump() makes it jump when a snowball lands */
  function basket(label) {
    const el = document.createElement('div');
    el.className = 'mand'; el.setAttribute('role', 'status'); el.innerHTML = BASKET + '<b>0</b>';
    let n = 0;
    const show = () => { el.querySelector('b').textContent = n; el.setAttribute('aria-label', `${n} ${n === 1 ? 'sneeuwbal' : 'sneeuwballen'}${label ? ' ' + label : ''}`) };
    show();
    return {
      el, get n() { return n },
      set(v) { n = v; show() },
      bump() { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump') }
    };
  }
  /* a snowball flies in an arc from a point on the screen into the basket; resolves when it lands (at once with reduced motion) */
  function fly(x0, y0, target, delay) {
    return new Promise(res => {
      const r = target.getBoundingClientRect(), x1 = r.left + 22, y1 = r.top + r.height / 2;
      if (reduce() || !document.body.animate) { res(); return }
      const b = document.createElement('i'); b.className = 'uit-bal'; b.innerHTML = BALL; document.body.appendChild(b);
      const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 90;
      const a = b.animate([
        { transform: `translate(${x0}px,${y0}px) scale(.6)`, opacity: 0 },
        { transform: `translate(${x0}px,${y0}px) scale(1.1)`, opacity: 1, offset: .12 },
        { transform: `translate(${mx}px,${my}px) scale(1.25)`, offset: .55 },
        { transform: `translate(${x1}px,${y1}px) scale(.7)`, opacity: 1 }
      ], { duration: 720, delay: delay || 0, easing: 'cubic-bezier(.35,.1,.5,1)', fill: 'backwards' });
      a.onfinish = a.oncancel = () => { b.remove(); res() };
    });
  }

  /* flash.js asks this once (before its settings sheet opens). null: a normal game. Otherwise an object for the round
     (play) or for picking a round's options (kies). On a page that does not fit the challenge it moves on and gives a stub. */
  function flash(game, klein) {
    const p = new URLSearchParams(location.search), mode = p.get('uitdaging');
    if (mode !== 'spel' && mode !== 'kies') return null;
    css();
    const inFrame = mode === 'kies' && p.get('in') === '1' && window.parent !== window;
    const tell = a => { try { parent.postMessage({ uitdaging: a }, location.origin) } catch (e) { } };
    const stub = to => { if (inFrame) tell('dicht'); else location.replace(to); return { stub: true, c: null, steps: 0, start() { }, step() { }, done() { }, next() { } } };
    const $ = id => document.getElementById(id);
    if (mode === 'kies') {
      const age = ageOf(p.get('leeftijd')), s = setup(age), i = +p.get('ronde'), r = s.rounds[i];
      if (!r || r.g !== game) return stub(home(age));
      document.body.classList.add('uit', 'uit-kies');
      /* back to the challenge: the browser's own page when we came from there (it re-reads the stored challenge) */
      const back = () => {
        if (inFrame) return tell('dicht');
        let ref = null; try { ref = new URL(document.referrer) } catch (e) { }
        if (ref && ref.origin === location.origin && /\/uitdaging(\.html)?$/.test(ref.pathname) && history.length > 1) history.back();
        else location.replace(home(age));
      };
      return {
        kies: true, c: r.c, steps: 0,
        start(go, openSheet) {
          openSheet();
          $('st').textContent = `Ronde ${i + 1}: ${GAMES[game].name}`;
          $('done').textContent = 'Klaar';
          /* in the frame: tell the list once the screen is drawn (fonts too), so it opens as one screen */
          if (inFrame) Promise.race([document.fonts ? document.fonts.ready : null, new Promise(res => setTimeout(res, 600))])
            .then(() => requestAnimationFrame(() => requestAnimationFrame(() => tell('open'))));
        },
        keep(c, info) { const t = setup(age); if (t.rounds[i] && t.rounds[i].g === game) { t.rounds[i] = { g: game, c, info }; saveSetup(age, t) } if (inFrame) tell('klaar'); else back() },
        cancel: back
      };
    }
    const r = run();
    if (!r || r.at >= r.rounds.length) return stub(r ? home(r.age) + (r.age === 3 ? '&' : '?') + 'jacht=1' : home(klein ? 3 : 5));
    if (r.rounds[r.at].g !== game || (game === 'letters' && klein !== (r.age === 3))) return stub(page(r));
    document.body.classList.add('uit', 'uit-spel');
    const N = r.rounds.length, R = r.at, before = balls(r);
    let best = 0, ended = false;
    /* the bar: back to the challenge (it offers to go on), the round under the title, the basket instead of the settings */
    const bar = document.querySelector('.bar'), h1 = bar.querySelector('h1'), back = bar.querySelector('a.icon');
    back.setAttribute('href', home(r.age)); back.setAttribute('aria-label', 'Terug naar de uitdaging');
    h1.innerHTML = `${esc(GAMES[game].name)}<small>ronde ${R + 1}/${N}</small>`; h1.setAttribute('aria-label', `${GAMES[game].name}, ronde ${R + 1} van ${N}`);
    const bk = basket('in de mand'); bk.set(before); $('gear').after(bk.el);
    document.title = `Uitdaging: ${GAMES[game].name} · Huiswerk Konijn`;
    /* the card between rounds (also the first one, and after a reload: the round starts again, earlier rounds are kept) */
    const g = window.Help && Help.GAMES[GAMES[game].help] || {};
    const ov = document.createElement('div'); ov.className = 'tussen'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'tussenT');
    ov.innerHTML = `<div class="card"><span class="rn">Ronde ${R + 1} van ${N}</span>
      <span class="ic" style="background:${g.color || 'var(--g1)'}" aria-hidden="true">${g.icon || ''}</span>
      <h2 id="tussenT">${esc(GAMES[game].name)}</h2>
      ${R ? `<span class="got">${BASKET}${before} ${before === 1 ? 'sneeuwbal' : 'sneeuwballen'} tot nu</span>` : `<p>Elk goed antwoord is een sneeuwbal. Op het einde gooi je ze naar de vos!</p>`}
      <button class="big" id="tussenGo">Start</button></div>`;
    document.body.appendChild(ov);
    const fromScene = () => { const h = $('hill').getBoundingClientRect(); return [h.left + h.width * .25, h.top + h.height * .55] };
    const msg = t => { const h = $('hint'); if (h) h.textContent = t };
    return {
      c: r.rounds[R].c, steps: r.len,
      start(go) {
        $('tussenGo').addEventListener('click', () => { ov.hidden = true; go() }, { once: true });
        $('tussenGo').focus({ preventScroll: true });
      },
      /* the scene is goal steps far: a snowball only when that is further than before in this round */
      step(goal) {
        if (ended || goal <= best) return;
        best = goal; const n = before + best;
        const [x, y] = fromScene();
        fly(x, y, bk.el, 380).then(() => { bk.set(Math.max(bk.n, n)); bk.bump() });
      },
      /* the finish: the round gives its steps in snowballs, plus a bonus for few mistakes; kept at once */
      done(res) {
        if (ended) return; ended = true;
        const t = run(); if (!t || t.at !== R) return;
        const bonus = BONUS(res.wrong);
        t.got.push({ balls: t.len, bonus, right: res.right, wrong: res.wrong, ms: res.ms, info: String(res.info || '').slice(0, 160) });
        t.at++; saveRun(t);
        const last = t.at >= N, all = before + t.len + bonus;
        $('again').textContent = last ? 'Op vossenjacht!' : 'Volgende ronde';
        msg(bonus === 3 ? 'Geen enkele fout: 3 sneeuwballen extra!' : bonus ? '1 sneeuwbal extra voor bijna geen fouten!' : `${t.len} sneeuwballen verdiend!`);
        const [x, y] = fromScene();
        const extra = []; for (let k = 0; k < bonus; k++)extra.push(fly(x, y, bk.el, 900 + k * 260).then(() => { bk.set(Math.min(all, bk.n + 1)); bk.bump() }));
        Promise.all(extra).then(() => bk.set(all));
      },
      next() { const t = run(); location.replace(!t ? home(r.age) : t.at < t.rounds.length ? page(t) : home(t.age) + (t.age === 3 ? '&' : '?') + 'jacht=1') }
    };
  }

  return { GAMES, OFFER, LENS, MIN, MAX, BONUS, setup, saveSetup, run, saveRun, newRun, balls, page, kiesPage, home, record, setRecord, flash, basket, fly, css, esc, ageOf, sum, BASKET };
})();
