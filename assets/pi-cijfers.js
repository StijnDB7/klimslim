/* The numbers of the game Pi (pi.html): 1000 decimals of pi in pairs, the four choices of a question and the record per player.
   No DOM, so tests/pi.test.js runs it in node (it also calculates the decimals again and compares them).
   Pairs are always text: '07' stays '07'. Stone n (1 to MAX) is reached with pair n - 1; stone 0 is the start, '3,'.

   Pi.PAREN            the 500 pairs, Pi.MAX their number
   Pi.keuzes(i, rnd)   the four choices for pair i, in random order: the right one once, three believable wrong ones
   Pi.volgende(i)      the 3 pairs shown after a mistake on pair i, the missed one first (fewer at the very end)
   Pi.terug(pos)       the stone after a mistake: 3 back, never before the start
   Pi.spel()           what counts in one game: {ok: stones reached without a hint, lamp: stones reached with a hint, not counted yet}
   Pi.raak(g, n, hint) the child reached stone n; true when it counts now for the first time. With a hint it does not count yet
                       (it gets a light bulb); passing it again without a hint counts it, once and takes the bulb away
   Pi.score(g)         the stones that count = what the end screen, the record and the wortels use (never more than the stones reached)
   Pi.record()         the furthest stone of the player who plays now; Pi.haal(n) keeps n when it is further -> the record
                       (localStorage 'klimslim-pi' = {v: 1, best: {<player id, or '-' for nobody>: n}}, only on this device).
                       A record from before the first name goes to the first player, as the loose wortels do. */
(function () {
  const CIJFERS =
    '1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679' +
    '8214808651328230664709384460955058223172535940812848111745028410270193852110555964462294895493038196' +
    '4428810975665933446128475648233786783165271201909145648566923460348610454326648213393607260249141273' +
    '7245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094' +
    '3305727036575959195309218611738193261179310511854807446237996274956735188575272489122793818301194912' +
    '9833673362440656643086021394946395224737190702179860943702770539217176293176752384674818467669405132' +
    '0005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235' +
    '4201995611212902196086403441815981362977477130996051870721134999999837297804995105973173281609631859' +
    '5024459455346908302642522308253344685035261931188171010003137838752886587533208381420617177669147303' +
    '5982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989';
  const PAREN = CIJFERS.match(/../g), MAX = PAREN.length, TERUG = 3;
  const shuffle = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };

  function keuzes(i, rnd) {
    rnd = rnd || Math.random;
    const p = PAREN[i], a = +p[0], b = +p[1], ok = d => d >= 0 && d <= 9;
    const swap = [p[1] + p[0]];
    const near = [[a, b - 1], [a, b + 1], [a - 1, b], [a + 1, b]].filter(x => x.every(ok)).map(x => x.join('')); // one digit off
    const later = PAREN.slice(i + 1, i + 7);
    const out = [p], add = list => { const x = shuffle(list, rnd).find(v => !out.includes(v)); if (x) out.push(x) };
    // one of each kind; a kind that has nothing new (11 swapped, the end of the digits) is filled up with 'one digit off'
    add(swap); add(near); add(later);
    while (out.length < 4) add(near.some(v => !out.includes(v)) ? near : Array.from({ length: 10 }, (_, d) => p[0] + d));
    return shuffle(out, rnd);
  }
  const volgende = i => PAREN.slice(i, i + 3);
  const terug = pos => Math.max(0, pos - TERUG);

  const spel = () => ({ ok: new Set(), lamp: new Set() });
  function raak(g, n, hint) {
    if (hint) { if (!g.ok.has(n)) g.lamp.add(n); return false }
    g.lamp.delete(n);
    if (g.ok.has(n)) return false;
    g.ok.add(n); return true;
  }
  const score = g => g.ok.size;

  const KEY = 'klimslim-pi';
  function norm(s) {
    const best = {}, o = s && typeof s === 'object' && s.best && typeof s.best === 'object' ? s.best : {};
    for (const [k, n] of Object.entries(o)) if (/^(-|[a-z0-9]{1,16})$/.test(k) && Number.isInteger(n) && n > 0 && n <= MAX) best[k] = n;
    return { v: 1, best };
  }
  let mem = null; // when storage fails, the record of this page still counts
  function load() {
    try { const t = localStorage.getItem(KEY); if (t != null) return norm(JSON.parse(t)) } catch (e) { }
    return norm(mem);
  }
  function save(s) { mem = s; try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (e) { } }
  const W = () => typeof window !== 'undefined' ? window.Wortels : module.exports.Wortels;
  const wie = () => { const p = W() && W().player(); return p ? p.id : '-' };
  function record() {
    const s = load(), id = wie();
    if (id !== '-' && s.best['-']) { s.best[id] = Math.max(s.best[id] || 0, s.best['-']); delete s.best['-']; save(s) }
    return s.best[id] || 0;
  }
  function haal(n) {
    const had = record();
    if (!(n > had)) return had;
    const s = load(); s.best[wie()] = n; save(s); return n;
  }

  const api = { CIJFERS, PAREN, MAX, KEY, keuzes, volgende, terug, spel, raak, score, norm, record, haal, wie };
  if (typeof window !== 'undefined') window.Pi = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
