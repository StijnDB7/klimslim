/* The game Ontelbaar (assets/ontelbaar-data.js, the wortels in assets/wortels.js), without a browser: node tests/ontelbaar.test.js
   No npm: only node's own assert. A fake localStorage stands in for the phone's. */
const assert = require('assert');
const data = new Map();
globalThis.localStorage = { getItem: k => data.has(k) ? data.get(k) : null, setItem: (k, v) => data.set(k, String(v)), removeItem: k => data.delete(k) };
const W = require('../assets/wortels.js');
const O = require('../assets/ontelbaar-data.js');
O.Wortels = W; // in the browser: window.Wortels

let n = 0;
function test(name, fn) { data.clear(); data.set(O.KEY, '{}'); data.set(W.KEY, '{}'); fn(); n++; console.log('ok', name) }
/* tap until there are t taps, every question right */
function tot(t, g = O.nieuw()) { while (g.t < t) { while (O.open(g) >= 0) g = O.antwoord(g, true); g = O.tik(g) } return g }
function deel2(z, m = 0) { let g = tot(82); while (O.open(g) >= 0) g = O.antwoord(g, true); while (g.z < z) g = O.tik(g); for (let i = 0; i < m; i++) g = O.tik(g); return g }

const NAMEN = `één twee drie vier vijf zes zeven acht negen
tien twintig dertig veertig vijftig zestig zeventig tachtig negentig
honderd tweehonderd driehonderd vierhonderd vijfhonderd zeshonderd zevenhonderd achthonderd negenhonderd
duizend tweeduizend drieduizend vierduizend vijfduizend zesduizend zevenduizend achtduizend negenduizend
tienduizend twintigduizend dertigduizend veertigduizend vijftigduizend zestigduizend zeventigduizend tachtigduizend negentigduizend
honderdduizend tweehonderdduizend driehonderdduizend vierhonderdduizend vijfhonderdduizend zeshonderdduizend zevenhonderdduizend achthonderdduizend negenhonderdduizend
een_miljoen twee_miljoen drie_miljoen vier_miljoen vijf_miljoen zes_miljoen zeven_miljoen acht_miljoen negen_miljoen
tien_miljoen twintig_miljoen dertig_miljoen veertig_miljoen vijftig_miljoen zestig_miljoen zeventig_miljoen tachtig_miljoen negentig_miljoen
honderd_miljoen tweehonderd_miljoen driehonderd_miljoen vierhonderd_miljoen vijfhonderd_miljoen zeshonderd_miljoen zevenhonderd_miljoen achthonderd_miljoen negenhonderd_miljoen
een_miljard`.split(/\s+/).map(x => x.replace('_', ' '));

test('82 taps from 0 to een miljard: the name, the digits and the button at every tap', () => {
  let g = O.nieuw(), som = 0n;
  assert.strictEqual(O.naam(g), 'nul'); assert.strictEqual(O.cijfers(g), '0');
  assert.strictEqual(NAMEN.length, 82);
  for (let t = 1; t <= 82; t++) {
    while (O.open(g) >= 0) { assert.strictEqual(O.tik(g), null, 'a question waits: no tap'); g = O.antwoord(g, true) }
    const stap = BigInt(O.knop(g).replace(/[+ ]/g, ''));
    g = O.tik(g); som += stap;
    assert.strictEqual(O.waarde(g), som, 'the button adds what it says, tap ' + t);
    assert.strictEqual(O.naam(g), NAMEN[t - 1]);
    assert.strictEqual(O.cijfers(g).replace(/ /g, ''), String(som));
    assert.ok(/^\d{1,3}( \d{3})*$/.test(O.cijfers(g)));
  }
  assert.strictEqual(som, 1000000000n);
  assert.strictEqual(O.cijfers(tot(57)), '3 000 000');
  for (const [t, v] of [[10, 10n], [19, 100n], [28, 1000n], [55, 1000000n], [82, 1000000000n]]) assert.strictEqual(O.waarde(tot(t)), v);
  assert.deepStrictEqual([0, 9, 10, 18, 19, 27, 28].map(t => O.knop(t === 28 ? tot(28) : tot(t))), ['+1', '+1', '+10', '+10', '+100', '+100', '+1 000']);
  assert.strictEqual(O.EENHEID.length, 10);
  assert.strictEqual(O.EENHEID.map(e => e.een).join(), 'wortel,bos,kist,kar,bestelwagen,vrachtwagen,goederentrein,boot,groot schip,reuzenschip');
});

test('part 2: the names by zeros, only Dutch ones, no invented names, a googol', () => {
  const T = { 9: 'miljard', 12: 'biljoen', 15: 'biljard', 18: 'triljoen', 21: 'triljard', 24: 'quadriljoen', 27: 'quadriljard', 30: 'quintiljoen', 33: 'quintiljard', 36: 'sextiljoen', 39: 'sextiljard',
    42: 'septiljoen', 45: 'septiljard', 48: 'octiljoen', 51: 'octiljard', 54: 'noniljoen', 57: 'noniljard', 60: 'deciljoen', 63: 'deciljard' };
  let g = deel2(9);
  for (let z = 9; z <= 100; z++) {
    if (z > 9) { assert.strictEqual(O.knop(g), 'x10'); g = O.tik(g) }
    const b = z - z % 3, want = z === 100 ? 'een googol' : T[b] ? ['een ', 'tien ', 'honderd '][z % 3] + T[b] : `een 1 met ${z} nullen`;
    assert.strictEqual(g.z, z); assert.strictEqual(O.naam(g), want); assert.strictEqual(O.nullen(z), want);
    assert.strictEqual(O.cijfers(g).replace(/ /g, ''), '1' + '0'.repeat(z));
    assert.strictEqual(O.heeftNaam(z), z === 100 || !!T[b]);
    assert.ok(O.rij(z));
  }
  assert.strictEqual(O.nullen(6), 'een miljoen');
});

test('after the googol: one by one, always one more', () => {
  let g = deel2(100);
  assert.strictEqual(O.knop(g), '+1');
  for (const w of ['één', 'twee', 'drie']) { g = O.tik(g); assert.strictEqual(O.naam(g), 'googol en ' + w) }
  assert.strictEqual(O.waarde(g), 10n ** 100n + 3n);
  assert.ok(O.cijfers(g).endsWith('000 003'));
  for (const [k, w] of [[11, 'elf'], [21, 'eenentwintig'], [22, 'tweeëntwintig'], [33, 'drieëndertig'], [48, 'achtenveertig'], [80, 'tachtig'], [100, 'honderd'], [101, 'honderdeen'], [125, 'honderdvijfentwintig'],
    [999, 'negenhonderdnegenennegentig'], [1000, 'duizend'], [1234, 'duizend tweehonderdvierendertig'], [2002, 'tweeduizend twee'], [1000000, 'een miljoen'], [2000003, 'twee miljoen drie']]) assert.strictEqual(O.getal(k), w);
});

test('the row of wortels: 20 cm each', () => {
  const km = z => 2 * 10 ** (z - 4), zeg = (z, x) => assert.ok(O.rij(z).startsWith(x), O.rij(z));
  assert.strictEqual(O.rij(5), '');
  zeg(6, km(6) + ' km'); assert.ok(/Limburg/.test(O.rij(6)));
  assert.strictEqual(km(9), 200000); zeg(9, '200 000 km, 5 keer'); assert.strictEqual(Math.round(km(9) / 40000), 5);
  assert.strictEqual(Math.round(km(10) / 384400), 5); assert.strictEqual(Math.round(km(11) / 384400), 52);
  assert.ok(km(12) > 1.496e8 && km(13) > 1.66e9 && km(14) > 7.5e9 && km(22) > 1e18 && km(28) > 8.8e23);
});

test('the questions: 3 different names, one the biggest, at duizend, een miljoen and een miljard', () => {
  const val = { tien: 1e1, honderd: 1e2, vijfhonderd: 500, negenhonderd: 900, duizend: 1e3, tienduizend: 1e4, honderdduizend: 1e5, negenhonderdduizend: 9e5, 'een miljoen': 1e6, 'tien miljoen': 1e7, 'honderd miljoen': 1e8, 'een miljard': 1e9 };
  ['duizend', 'een miljoen', 'een miljard'].forEach((goed, i) => {
    const plaats = [0, 0, 0];
    for (let k = 0; k < 3000; k++) {
      const v = O.vraag(i); assert.strictEqual(v.goed, goed); assert.strictEqual(new Set(v.keuzes).size, 3); assert.ok(v.keuzes.every(x => val[x]));
      assert.strictEqual(v.keuzes.reduce((a, b) => val[b] > val[a] ? b : a), goed); plaats[v.keuzes.indexOf(goed)]++;
    }
    assert.ok(plaats.every(p => p > 850), 'not random: ' + plaats);
  });
  for (let t = 0; t <= 82; t++) { const g = tot(t); assert.strictEqual(O.open(g), [28, 55, 82].indexOf(t)) }
  let g = tot(28); g = O.antwoord(O.antwoord(g, false), true); assert.deepStrictEqual([g.q, g.right, g.wrong], [1, 1, 1]);
  assert.strictEqual(O.antwoord(g, true), g, 'no question, no answer');
});

test('the wortels: S = 5, 10 at most', () => {
  assert.strictEqual(W.ronde({ steps: 5, right: 3, wrong: 0 }), 10);
  for (let f = 0; f < 50; f++) { const w = W.ronde({ steps: 5, right: 3, wrong: f }); assert.ok(w >= 5 && w <= 10) }
});

test('storage: the game goes on after a reload, a paid game never waits for its last question again, Klaar clears it', () => {
  assert.strictEqual(O.spel(), null); assert.strictEqual(O.record(), null);
  for (const t of [1, 10, 28, 40, 55, 82]) { const g = tot(t); O.bewaar(g); assert.deepStrictEqual(O.spel(), g) }
  let g = O.antwoord(O.spel(), true); O.bewaar(g);
  assert.strictEqual(O.spel().q, 3); assert.strictEqual(O.open(O.spel()), -1);
  for (g = deel2(100, 7), O.bewaar(g); g.n < 9; g = O.tik(g)) assert.strictEqual(O.open(O.spel()), -1);
  O.bewaar(null); assert.strictEqual(O.spel(), null);
  assert.deepStrictEqual(O.record(), { t: 82, z: 100, n: 7 }, 'the record stays');
  O.bewaar(tot(12)); assert.deepStrictEqual(O.record(), { t: 82, z: 100, n: 7 }, 'a smaller number is no record');
  assert.strictEqual(W.pot(), 0, 'the pile never changes the counter');
});

test('storage: the record per player; the first player gets what was played before a name', () => {
  O.bewaar(tot(30));
  const a = W.add('Ana').id; assert.strictEqual(O.record().t, 30); assert.strictEqual(O.spel().t, 30);
  const b = W.add('Bo').id; assert.strictEqual(O.record(), null); assert.strictEqual(O.spel(), null);
  O.bewaar(tot(5)); W.choose(a); assert.strictEqual(O.record().t, 30); W.choose(b); assert.strictEqual(O.record().t, 5);
});

test('storage: norm makes something valid of anything', () => {
  const leeg = { v: 1, best: {}, spel: {} };
  for (const x of [null, 1, 'x', [], {}, { best: 3, spel: 'a' }, { best: { a: null, b: { t: -1 }, c: { t: 83 }, d: { t: 1.5 }, 'x y': { t: 3 }, e: { t: 0 } }, spel: { a: 7, b: { t: '5' } } }]) assert.deepStrictEqual(O.norm(x), leeg);
  assert.deepStrictEqual(O.norm({ best: { a: { t: 50, z: 40, n: 4 }, b: { t: 82, z: 40, n: 4 }, c: { t: 82, z: 101 } } }).best, { a: { t: 50, z: 9, n: 0 }, b: { t: 82, z: 40, n: 0 }, c: { t: 82, z: 9, n: 0 } });
  // a game cannot be past a question it did not answer, nor have answered one it did not meet; part 2 only after all three
  const sp = o => O.norm({ spel: { a: o } }).spel.a;
  assert.strictEqual(sp({ t: 40, q: 0 }).q, 1); assert.strictEqual(sp({ t: 20, q: 3 }).q, 0);
  assert.deepStrictEqual(sp({ t: 82, z: 50, n: 0, q: 2, right: 9, wrong: 1, ms: 5 }), { t: 82, z: 9, n: 0, q: 2, right: 2, wrong: 1, ms: 5 });
  data.set(O.KEY, '{broken'); assert.strictEqual(O.record(), null); O.bewaar(tot(3)); assert.strictEqual(O.record().t, 3);
});

console.log(n + ' tests ok');
