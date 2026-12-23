/* The game Pi (assets/pi-cijfers.js, the wortels in assets/wortels.js), without a browser: node tests/pi.test.js
   No npm: only node's own assert. A fake localStorage stands in for the phone's. */
const assert = require('assert');
const data = new Map();
globalThis.localStorage = { getItem: k => data.has(k) ? data.get(k) : null, setItem: (k, v) => data.set(k, String(v)), removeItem: k => data.delete(k) };
const W = require('../assets/wortels.js');
const P = require('../assets/pi-cijfers.js');
P.Wortels = W; // in the browser: window.Wortels

let n = 0;
function test(name, fn) { data.clear(); fn(); n++; console.log('ok', name) }

test('the 1000 decimals are those of pi (Machin: pi = 16 arctan 1/5 - 4 arctan 1/239)', () => {
  const unit = 10n ** 1020n;
  const arctan = x => { let t = unit / x, s = t, sign = -1n; for (let k = 3n; t; k += 2n, sign = -sign) { t /= x * x; s += sign * (t / k) } return s };
  const pi = String(4n * (4n * arctan(5n) - arctan(239n)));
  assert.strictEqual(pi[0], '3');
  assert.strictEqual(P.CIJFERS.length, 1000);
  assert.strictEqual(P.CIJFERS, pi.slice(1, 1001));
  assert.ok(P.CIJFERS.startsWith('1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679'));
  assert.strictEqual(P.MAX, 500);
  assert.strictEqual(P.PAREN.join(''), P.CIJFERS);
});

test('every question: 4 different pairs of two digits, the right one exactly once, in every place', () => {
  const places = [0, 0, 0, 0];
  for (let i = 0; i < P.MAX; i++) for (let k = 0; k < 60; k++) {
    const c = P.keuzes(i);
    assert.strictEqual(c.length, 4);
    assert.strictEqual(new Set(c).size, 4, `pair ${i}: ${c}`);
    assert.ok(c.every(x => typeof x === 'string' && /^\d\d$/.test(x)));
    assert.strictEqual(c.filter(x => x === P.PAREN[i]).length, 1);
    places[c.indexOf(P.PAREN[i])]++;
  }
  for (const p of places) assert.ok(p > 30000 * .23 && p < 30000 * .27, 'the order is not random: ' + places);
});

test('the wrong choices are believable: swapped, one digit off, or a little later in pi', () => {
  for (let i = 0; i < P.MAX - 6; i++) for (let k = 0; k < 10; k++) for (const x of P.keuzes(i)) {
    const p = P.PAREN[i];
    assert.ok(x === p || x === p[1] + p[0] || x[0] === p[0] || x[1] === p[1] || P.PAREN.slice(i + 1, i + 7).includes(x), `${p}: ${x}`);
  }
  assert.ok(P.keuzes(0).includes('41'));
});

test('a mistake: the next 3 pairs, the missed one first; 3 stones back, never before the start', () => {
  assert.deepStrictEqual(P.volgende(0), ['14', '15', '92']);
  assert.deepStrictEqual(P.volgende(2), ['92', '65', '35']);
  assert.strictEqual(P.volgende(P.MAX - 1).length, 1);
  assert.deepStrictEqual([0, 1, 2, 3, 4, 10].map(P.terug), [0, 0, 0, 0, 1, 7]);
});

test('wortels: a logarithmic length, without mistakes', () => {
  const pay = S => W.pi({ steps: S, right: S, wrong: 0 });
  assert.deepStrictEqual([5, 10, 15, 25, 35, 36, 100, 500].map(pay), [10, 16, 20, 26, 30, 30, 30, 30]);
  assert.deepStrictEqual([0, 1, 4].map(pay), [0, 0, 0]);
  assert.strictEqual(W.pi(), 0);
  assert.strictEqual(W.pi({ steps: 15, right: 15, wrong: 15 }), 15); // half right: 0.75 of 20
  for (let s = 5; s < 60; s++) assert.ok(pay(s + 1) >= pay(s));
});

test('wortels: the other games are paid as before', () => {
  for (const S of [1, 5, 8, 10, 15, 40]) for (const J of [0, 5, 10]) for (const F of [0, 3, 10])
    assert.strictEqual(W.ronde({ steps: S, right: J, wrong: F }), Math.round(10 * Math.min(S / 5, 3) * (0.5 + 0.5 * (J + F ? J / (J + F) : 0))));
  assert.strictEqual(W.ronde({}), 5);
});

test('the record: per player, only ever further, kept in storage', () => {
  assert.strictEqual(P.record(), 0);
  assert.strictEqual(P.haal(4), 4); // nobody added yet
  const a = W.add('Anna').id;
  assert.strictEqual(P.record(), 4); // goes to the first player
  assert.strictEqual(P.haal(12), 12);
  assert.strictEqual(P.haal(7), 12);
  const b = W.add('Ben').id;
  assert.strictEqual(P.record(), 0);
  P.haal(3);
  W.choose(a); assert.strictEqual(P.record(), 12);
  assert.deepStrictEqual(JSON.parse(data.get(P.KEY)), { v: 1, best: { [a]: 12, [b]: 3 } });
});

test('hints: a stone reached with a hint does not count until it is passed again without one', () => {
  const g = P.spel();
  assert.strictEqual(P.raak(g, 1, true), false);
  assert.strictEqual(P.score(g), 0);
  assert.deepStrictEqual([...g.lamp], [1]);
  assert.strictEqual(P.raak(g, 2, false), true);
  assert.strictEqual(P.score(g), 1);
  assert.strictEqual(P.raak(g, 1, false), true); // back on stone 1 without a hint: it counts now, the bulb goes
  assert.strictEqual(P.score(g), 2);
  assert.strictEqual(g.lamp.size, 0);
  assert.strictEqual(P.raak(g, 1, false), false); // only once
  assert.strictEqual(P.raak(g, 2, true), false); // a hint on a stone that already counts changes nothing
  assert.strictEqual(P.score(g), 2);
  assert.strictEqual(g.lamp.size, 0);
});

test('hints: a game with only hints gives no record and no wortels; a mixed game counts only the stones without', () => {
  const g = P.spel();
  for (let n = 1; n <= 40; n++) P.raak(g, n, true);
  assert.strictEqual(P.score(g), 0);
  assert.strictEqual(W.pi({ steps: P.score(g), right: 0, wrong: 0 }), 0);
  const h = P.spel();
  for (let n = 1; n <= 12; n++) P.raak(h, n, n % 3 === 0);
  assert.strictEqual(P.score(h), 8);
  assert.strictEqual(P.haal(P.score(h)), Math.max(8, P.record())); // the record only ever goes further
  // a mistake sends the rabbit back: the same stones again never count twice
  for (let n = 10; n <= 12; n++) P.raak(h, n, false);
  assert.strictEqual(P.score(h), 9); // 12 is new, 10 and 11 were counted already
  assert.deepStrictEqual([...h.lamp].sort((x, y) => x - y), [3, 6, 9]);
});

test('norm: broken or strange storage', () => {
  for (const bad of [null, 5, 'x', [], { best: 'x' }, { best: { a: -1, b: 1.5, c: 501, 'D!': 4, e: '9' } }]) assert.deepStrictEqual(P.norm(bad), { v: 1, best: {} });
  data.set(P.KEY, '{not json'); assert.doesNotThrow(() => P.record());
});

console.log(`${n} tests ok`);
