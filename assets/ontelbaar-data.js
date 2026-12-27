/* The numbers of the game Ontelbaar (ontelbaar.html): what a tap does, the names, the digits, the questions, the record and the game
   being played. No DOM, so tests/ontelbaar.test.js runs it in node. Dutch names on the long scale (miljoen, miljard, biljoen, biljard, ...).

   A game: {t, z, n, q, right, wrong, ms}
     t  taps in part 1, 0 to MAXT (82). t = 9 u + m: m (1 to 9) things of unit u, so the pile is m x 10^u: 1000 after 28 taps, a million after 55, a miljard after 82
     z  part 2: the number of zeros, 9 (een miljard) to MAXZ (100, een googol); n: the ones counted after the googol
     q  questions answered, 0 to 3 (at VRAAG_BIJ). q = 3 also means: this game has paid its wortels (saved before they are paid, so a reload never pays twice)
     right, wrong   the answers to the questions; ms: the time played
   Above a biljard nothing is a normal number: only zeros (z), BigInt or text.

   Ontelbaar.nieuw()       a new game            Ontelbaar.tik(g)     one tap -> the game after it, or null (a question is open first)
   Ontelbaar.pil(t)        {u, m}                Ontelbaar.open(g)    the question that waits for an answer (0, 1, 2) or -1
   Ontelbaar.antwoord(g, goed)                   -> the game after an answer
   Ontelbaar.vraag(i, rnd) {goed, keuzes}: 3 names in random order, goed is the biggest
   Ontelbaar.naam(g), waarde(g) (BigInt), cijfers(g) ('3 000 000'), knop(g) ('+1 000', or 'x10')
   Ontelbaar.nullen(z)     the name of a 1 with z zeros; heeftNaam(z): false for the numbers of zeros without one
   Ontelbaar.getal(n)      any whole number up to 999 miljoen in words (after the googol)
   Ontelbaar.rij(z)        how far 10^z wortels of 20 cm reach in a row, in one short line ('' under a million)
   Ontelbaar.record(), spel(), bewaar(g or null)   per player, in localStorage 'klimslim-ontelbaar' =
     {v: 1, best: {<player id, or '-' for nobody>: {t, z, n}}, spel: {<the same>: a game}}, only on this device, never sent anywhere.
     What was played before the first name goes to the first player, as the loose wortels do. */
(function () {
  const MAXT = 82, MAXZ = 100, MILJARD = 9, VRAAG_BIJ = [28, 55, 82], MAXN = 999999999;
  /* 10 of these make 1 of the next. nog: with its article */
  const EENHEID = [
    ['wortel', 'wortels', 'een wortel'], ['bos', 'bossen', 'een bos'], ['kist', 'kisten', 'een kist'], ['kar', 'karren', 'een kar'],
    ['bestelwagen', 'bestelwagens', 'een bestelwagen'], ['vrachtwagen', 'vrachtwagens', 'een vrachtwagen'], ['goederentrein', 'goederentreinen', 'een goederentrein'],
    ['boot', 'boten', 'een boot'], ['groot schip', 'grote schepen', 'een groot schip'], ['reuzenschip', 'reuzenschepen', 'een reuzenschip']
  ].map(([een, meer, nog]) => ({ een, meer, nog }));

  const nieuw = () => ({ t: 0, z: MILJARD, n: 0, q: 0, right: 0, wrong: 0, ms: 0 });
  const pil = t => { if (!t) return { u: 0, m: 0 }; const u = Math.floor((t - 1) / 9); return { u, m: t - 9 * u } };
  const open = g => g.q < 3 && g.t >= VRAAG_BIJ[g.q] ? g.q : -1;
  function tik(g) {
    if (open(g) >= 0) return null;
    if (g.t < MAXT) return { ...g, t: g.t + 1 };
    if (g.z < MAXZ) return { ...g, z: g.z + 1 };
    return { ...g, n: Math.min(MAXN, g.n + 1) };
  }
  function antwoord(g, goed) {
    if (open(g) < 0) return g;
    return goed ? { ...g, q: g.q + 1, right: g.right + 1 } : { ...g, wrong: g.wrong + 1 };
  }

  /* names */
  const TOT20 = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
  const TIENTAL = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
  function woord(n) {
    if (n < 20) return TOT20[n];
    if (n < 100) { const e = n % 10, t = TIENTAL[(n - e) / 10]; return e ? TOT20[e] + (e === 2 || e === 3 ? 'ën' : 'en') + t : t }
    if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h > 1 ? TOT20[h] : '') + 'honderd' + (r ? woord(r) : '') }
    const [deel, naam] = n < 1e6 ? [1000, 'duizend'] : [1e6, ' miljoen'], k = Math.floor(n / deel), r = n % deel;
    return (k === 1 && deel === 1000 ? '' : woord(k)) + naam + (r ? ' ' + woord(r) : '');
  }
  const getal = n => n === 1 ? 'één' : woord(n);
  const GROOT = { 6: 'miljoen', 9: 'miljard', 12: 'biljoen', 15: 'biljard', 18: 'triljoen', 21: 'triljard', 24: 'quadriljoen', 27: 'quadriljard', 30: 'quintiljoen', 33: 'quintiljard',
    36: 'sextiljoen', 39: 'sextiljard', 42: 'septiljoen', 45: 'septiljard', 48: 'octiljoen', 51: 'octiljard', 54: 'noniljoen', 57: 'noniljard', 60: 'deciljoen', 63: 'deciljard' };
  /* 1 with z zeros. After honderd deciljard only the number of zeros (no invented names), until the googol */
  function nullen(z) {
    if (z === MAXZ) return 'een googol';
    if (z < 6) return getal(10 ** z);
    const b = z - z % 3;
    return GROOT[b] ? ['een', 'tien', 'honderd'][z % 3] + ' ' + GROOT[b] : `een 1 met ${z} nullen`;
  }
  const heeftNaam = z => z === MAXZ || z < 66;
  function naam(g) {
    if (g.t < MAXT) {
      const { u, m } = pil(g.t);
      return u < 6 ? getal(m * 10 ** u) : `${woord(m * 10 ** (u % 3))} ${GROOT[u - u % 3]}`;
    }
    return g.z === MAXZ && g.n ? 'googol en ' + getal(g.n) : nullen(g.z);
  }

  /* digits */
  function waarde(g) {
    if (g.t < MAXT) { const { u, m } = pil(g.t); return BigInt(m) * 10n ** BigInt(u) }
    return 10n ** BigInt(g.z) + BigInt(g.z === MAXZ ? g.n : 0);
  }
  const groep = b => String(b).replace(/\B(?=(\d{3})+$)/g, ' ');
  const cijfers = g => groep(waarde(g));
  const stap = g => 10n ** BigInt(pil(g.t).u);
  const knop = g => g.t < MAXT ? '+' + groep(stap(g)) : g.z < MAXZ ? 'x10' : '+1';

  /* 20 cm each: 10^z wortels are 2 x 10^(z - 4) km. Every line is true (tests/ontelbaar.test.js checks the numbers it can) */
  const RIJ = [
    [6, '200 km, van de zee tot Limburg'], [7, '2 000 km, tot in Zuid-Spanje'], [8, '20 000 km, half rond de aarde'],
    [9, '200 000 km, 5 keer rond de aarde'], [10, '2 miljoen km, 5 keer tot bij de maan'], [11, '20 miljoen km, 50 keer tot bij de maan'],
    [12, '200 miljoen km, verder dan de zon'], [13, '2 miljard km, verder dan Saturnus'], [14, '20 miljard km, verder dan Pluto'], [15, '200 miljard km, ver voorbij Pluto'],
    [16, 'nog lang niet bij de volgende ster'], [17, 'halfweg naar de dichtste ster'], [18, 'ver voorbij de dichtste ster'], [19, 'voorbij duizenden sterren'], [21, 'door een groot stuk van de Melkweg'],
    [22, 'langer dan onze hele Melkweg'], [23, 'bijna bij het volgende grote sterrenstelsel'], [24, 'voorbij het volgende grote sterrenstelsel'], [25, 'voorbij heel veel sterrenstelsels'],
    [27, 'bijna halfweg tot het verste wat we zien'], [28, 'langer dan alles wat we in de ruimte zien']
  ];
  const rij = z => { let r = ''; for (const [van, tekst] of RIJ) if (z >= van) r = tekst; return r };

  /* 'Wat is het meest?': the new name and two smaller ones */
  const VRAGEN = [['duizend', 'tien', 'honderd', 'vijfhonderd', 'negenhonderd'], ['een miljoen', 'duizend', 'tienduizend', 'honderdduizend', 'negenhonderdduizend'], ['een miljard', 'honderdduizend', 'een miljoen', 'tien miljoen', 'honderd miljoen']];
  const schud = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
  function vraag(i, rnd) {
    rnd = rnd || Math.random;
    const [goed, ...fout] = VRAGEN[i];
    return { goed, keuzes: schud([goed, ...schud(fout, rnd).slice(0, 2)], rnd) };
  }

  /* storage */
  const KEY = 'klimslim-ontelbaar';
  const heel = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  const punt = o => { // a place in the count: {t, z, n}, or null
    if (!o || typeof o !== 'object' || !heel(o.t, 0, MAXT)) return null;
    const z = o.t === MAXT && heel(o.z, MILJARD, MAXZ) ? o.z : MILJARD;
    return { t: o.t, z, n: z === MAXZ && heel(o.n, 0, MAXN) ? o.n : 0 };
  };
  function normSpel(o) {
    const p = punt(o); if (!p || !p.t) return null;
    const max = VRAAG_BIJ.filter(b => p.t >= b).length; // questions met so far; every tap after one means it was answered
    const min = VRAAG_BIJ.filter(b => p.t > b).length;
    const q = heel(o.q, min, max) ? o.q : min;
    if (q < 3) { p.z = MILJARD; p.n = 0 } // part 2 only after the last question
    return { ...p, q, right: q, wrong: heel(o.wrong, 0, 999) ? o.wrong : 0, ms: heel(o.ms, 0, 864e5) ? o.ms : 0 };
  }
  function norm(s) {
    const uit = { v: 1, best: {}, spel: {} }, o = s && typeof s === 'object' ? s : {};
    for (const [veld, f] of [['best', punt], ['spel', normSpel]])
      if (o[veld] && typeof o[veld] === 'object') for (const [k, v] of Object.entries(o[veld])) if (/^(-|[a-z0-9]{1,16})$/.test(k)) { const x = f(v); if (x && x.t) uit[veld][k] = x }
    return uit;
  }
  let mem = null; // when storage fails, this page still knows
  function laad() {
    try { const t = localStorage.getItem(KEY); if (t != null) return norm(JSON.parse(t)) } catch (e) { }
    return norm(mem);
  }
  function schrijf(s) { mem = s; try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (e) { } }
  const W = () => typeof window !== 'undefined' ? window.Wortels : module.exports.Wortels;
  const wie = () => { const p = W() && W().player(); return p ? p.id : '-' };
  const verder = (a, b) => !b ? 1 : a.t - b.t || a.z - b.z || a.n - b.n; // > 0: a is further than b
  function van() { // the stored state, with what nobody played before given to the first player
    const s = laad(), id = wie();
    if (id !== '-' && (s.best['-'] || s.spel['-'])) {
      if (s.best['-'] && verder(s.best['-'], s.best[id]) > 0) s.best[id] = s.best['-'];
      if (s.spel['-'] && !s.spel[id]) s.spel[id] = s.spel['-'];
      delete s.best['-']; delete s.spel['-']; schrijf(s);
    }
    return { s, id };
  }
  const record = () => { const { s, id } = van(); return s.best[id] || null };
  const spel = () => { const { s, id } = van(); return s.spel[id] || null };
  /* one write per tap: the game and, when it is further than ever, the record */
  function bewaar(g) {
    const { s, id } = van();
    if (g && g.t) { s.spel[id] = normSpel(g); const p = punt(g); if (verder(p, s.best[id]) > 0) s.best[id] = p }
    else delete s.spel[id];
    schrijf(s);
  }

  const api = { MAXT, MAXZ, VRAAG_BIJ, EENHEID, KEY, nieuw, pil, open, tik, antwoord, getal, nullen, heeftNaam, naam, waarde, cijfers, stap, knop, rij, vraag, norm, verder, record, spel, bewaar, wie };
  if (typeof window !== 'undefined') window.Ontelbaar = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
