/* The money of the Familiewinkel (assets/wortels.js + assets/winkel.js), without a browser: node tests/winkel.test.js
   No npm: only node's own assert. A fake localStorage stands in for the phone's. */
const assert = require('assert');
const data = new Map();
globalThis.localStorage = { getItem: k => data.has(k) ? data.get(k) : null, setItem: (k, v) => data.set(k, String(v)), removeItem: k => data.delete(k) };
const W = require('../assets/wortels.js');
const S = require('../assets/winkel.js');

let n = 0;
function test(name, fn) { data.clear(); fn(); n++; console.log('ok', name) }
const st = () => W.state();
const w = name => st().list.find(p => p.name === name).w;
const sum = () => st().list.reduce((t, p) => t + p.w, st().loose);
const set = (list, cur, pot, loose) => localStorage.setItem(W.KEY, JSON.stringify({ v: 1, list, cur, pot, loose: loose || 0 }));
const fam = (a, b, c, pot = 'samen', cur = 'a') => set([{ id: 'a', name: 'Anna', w: a }, { id: 'b', name: 'Ben', w: b }, { id: 'c', name: 'Cas', w: c }], cur, pot);

test('prices come from RONDE', () => {
  const want = { knuffel: 20, sneeuwballen: 40, boek: 60, dansje: 80, koekje: 100, spel: 120, bedtijd: 200, film: 300, frietjes: 400, ijsjes: 600 };
  assert.deepStrictEqual(Object.fromEntries(S.WAREN.map(x => [x.id, S.price(x)])), want);
  assert.strictEqual(S.price(S.find('koekje')), 10 * W.RONDE);
});

test('Samen: the buyer first, then the one with the most', () => {
  fam(40, 20, 80);
  const r = S.buy('koekje'); // 100: Anna 40, then Cas (80) 60, Ben untouched
  assert.strictEqual(r.kind, 'treat');
  assert.deepStrictEqual(r.buy.from, [{ id: 'a', w: 40 }, { id: 'c', w: 60 }]);
  assert.deepStrictEqual([w('Anna'), w('Ben'), w('Cas')], [0, 20, 20]);
  assert.strictEqual(r.buy.who, 'Anna');
  assert.strictEqual(S.state().open.length, 1);
});

test('Samen: a tie keeps the list order', () => {
  fam(0, 60, 60);
  assert.deepStrictEqual(S.buy('dansje').buy.from, [{ id: 'b', w: 60 }, { id: 'c', w: 20 }]);
});

test('Elk apart: only the buyer pays, and not more than she has', () => {
  fam(60, 200, 200, 'apart');
  assert.ok(S.buy('koekje').error);
  assert.deepStrictEqual([w('Anna'), w('Ben'), w('Cas')], [60, 200, 200]);
  assert.strictEqual(S.state().open.length, 0);
  const r = S.buy('boek');
  assert.deepStrictEqual(r.buy.from, [{ id: 'a', w: 60 }]);
  assert.deepStrictEqual([w('Anna'), w('Ben'), w('Cas')], [0, 200, 200]);
});

test('not enough in the family pot: nothing changes', () => {
  fam(20, 20, 20);
  assert.ok(S.buy('koekje').error);
  assert.strictEqual(sum(), 60);
});

test('Gekregen takes it off the list and keeps the wortels spent', () => {
  fam(400, 0, 0);
  const b = S.buy('film').buy;
  assert.ok(S.given(b.id));
  assert.strictEqual(S.state().open.length, 0);
  assert.strictEqual(sum(), 100);
  assert.strictEqual(S.undo(b.id), null); // given: it cannot be undone any more
  assert.strictEqual(sum(), 100);
});

test('undo gives back exactly what each player paid', () => {
  fam(40, 20, 80);
  const b = S.buy('koekje').buy;
  W.earn(10); // Anna plays on in between
  assert.ok(S.undo(b.id));
  assert.deepStrictEqual([w('Anna'), w('Ben'), w('Cas')], [50, 20, 80]);
  assert.strictEqual(S.state().open.length, 0);
  assert.strictEqual(S.undo(b.id), null); // a second tap gives nothing twice
  assert.strictEqual(sum(), 150);
});

test('the switch changes between buying and undoing', () => {
  fam(40, 20, 80);
  const b = S.buy('koekje').buy; // Samen: Anna 40, Cas 60
  W.setPot('apart');
  S.undo(b.id);
  assert.deepStrictEqual([w('Anna'), w('Ben'), w('Cas')], [40, 20, 80]);
  W.setPot('samen'); W.choose('b');
  const c = S.buy('boek').buy; // Ben 20, Cas 40
  assert.deepStrictEqual(c.from, [{ id: 'b', w: 20 }, { id: 'c', w: 40 }]);
  W.setPot('apart'); W.choose('c');
  assert.ok(S.buy('knuffel').buy); // Cas pays her own 20 of her 40
  W.setPot('samen');
  S.undo(c.id);
  assert.deepStrictEqual([w('Anna'), w('Ben'), w('Cas')], [40, 20, 60]);
  for (const p of st().list) assert.ok(p.w >= 0);
});

test('a deleted player: with Samen to the one who plays, with Elk apart to the family pot (loose)', () => {
  fam(0, 0, 120);
  const b = S.buy('koekje').buy; // Cas 100
  assert.deepStrictEqual(b.from, [{ id: 'c', w: 100 }]);
  W.remove('c'); // Samen: Cas's 20 go to Anna (who plays)
  assert.strictEqual(w('Anna'), 20);
  S.undo(b.id);
  assert.strictEqual(w('Anna'), 120);
  assert.strictEqual(sum(), 120);

  fam(0, 0, 120, 'apart', 'c');
  const d = S.buy('koekje').buy;
  W.remove('c'); // Elk apart: Cas's 20 go with her
  S.undo(d.id);
  assert.deepStrictEqual([w('Anna'), w('Ben')], [0, 0]);
  assert.strictEqual(st().loose, 100); // not lost, not given to another child
});

test('without players: from loose and back', () => {
  set([], null, 'samen', 70);
  const b = S.buy('boek').buy;
  assert.deepStrictEqual(b.from, [{ id: null, w: 60 }]);
  assert.strictEqual(b.who, '');
  S.undo(b.id);
  assert.strictEqual(st().loose, 70);
});

test('snowballs go into the buyer\'s bag, not on the list; the hunt uses them', () => {
  fam(100, 60, 0);
  const r = S.buy('sneeuwballen');
  assert.strictEqual(r.kind, 'balls');
  assert.strictEqual(S.state().open.length, 0);
  assert.strictEqual(S.balls('a'), 10);
  W.choose('b'); S.buy('sneeuwballen'); S.buy('sneeuwballen');
  assert.deepStrictEqual([S.balls('a'), S.balls('b')], [10, 20]);
  S.useBalls('b', 3); assert.strictEqual(S.balls('b'), 17);
  S.useBalls('b', 99); assert.strictEqual(S.balls('b'), 0);
  assert.deepStrictEqual([w('Anna'), w('Ben')], [40, 0]); // Anna 40 for hers; Ben's 60 and then 20 from Anna for his two
});

test('snowballs bought before the first name go to the first player', () => {
  set([], null, 'samen', 40);
  S.buy('sneeuwballen');
  assert.strictEqual(S.balls(), 10);
  W.add('Anna');
  assert.strictEqual(S.balls(), 10);
  assert.strictEqual(S.state().balls['-'], undefined);
});

test('never below 0, whatever the order', () => {
  for (let k = 0; k < 300; k++) {
    data.clear();
    fam(Math.floor(Math.random() * 120), Math.floor(Math.random() * 120), Math.floor(Math.random() * 120), Math.random() < .5 ? 'samen' : 'apart', 'abc'[k % 3]);
    const start = sum(), ids = [];
    for (let i = 0; i < 12; i++) {
      const x = Math.random();
      if (x < .45) { const r = S.buy(S.WAREN[Math.floor(Math.random() * S.WAREN.length)].id); if (r.buy) ids.push(r.buy.id) }
      else if (x < .6) W.setPot(Math.random() < .5 ? 'samen' : 'apart');
      else if (x < .75) W.choose('abc'[Math.floor(Math.random() * 3)]);
      else if (x < .9 && ids.length) S.undo(ids.splice(Math.floor(Math.random() * ids.length), 1)[0]);
      else if (ids.length) S.given(ids.pop());
      for (const p of st().list) assert.ok(Number.isInteger(p.w) && p.w >= 0, 'below 0');
      assert.ok(st().loose >= 0);
    }
    ids.forEach(id => S.undo(id));
    const balls = Object.values(S.state().balls).reduce((t, v) => t + v, 0) / 10 * 40; // snowballs are never given back
    const kept = sum() + balls;
    assert.ok(kept <= start, 'wortels made out of nothing');
  }
});

test('norm: broken or strange storage', () => {
  for (const bad of [null, 5, 'x', [], { open: 'x', balls: [] }, { open: [{ id: 'A!', item: 'koekje', from: [{ id: 'a', w: 5 }] }] }, { open: [{ id: 'ok', item: 'koekje', from: [] }] }, { balls: { '<b>': 4, a: -1, b: 1.5, c: 1e7 } }])
    assert.deepStrictEqual(S.norm(bad), { v: 1, open: [], balls: {} });
  const x = S.norm({ open: [{ id: 'k1', item: 'weg', name: '  Oude   prijs ', who: 'Anna', at: 5, from: [{ id: 'a', w: 30 }, { id: null, w: 2 }, { id: 'b', w: 0 }] }, { id: 'k1', item: 'koekje', from: [{ id: 'a', w: 1 }] }], balls: { a: 3, '-': 2 } });
  assert.deepStrictEqual(x, { v: 1, open: [{ id: 'k1', item: 'weg', name: 'Oude prijs', who: 'Anna', at: 5, from: [{ id: 'a', w: 30 }, { id: null, w: 2 }] }], balls: { a: 3, '-': 2 } });
  localStorage.setItem(S.KEY, '{not json');
  assert.deepStrictEqual(S.state().open, []);
});

test('the old klimslim-spelers data is read as before', () => {
  const old = { v: 1, list: [{ id: 'a', name: 'Anna', w: 12 }], cur: 'a', pot: 'samen', loose: 0 };
  localStorage.setItem(W.KEY, JSON.stringify(old));
  assert.deepStrictEqual(W.state(), old);
});

test('own things: add, price, buy, edit, remove', () => {
  fam(100, 0, 0);
  assert.strictEqual(S.customized(), false);
  const it = S.saveItem({ name: '  Naar het zwembad ', w: '35' });
  assert.strictEqual(it.name, 'Naar het zwembad');
  assert.strictEqual(S.price(it), 35);
  assert.ok(/^[a-z]{10}$/.test(it.id));
  assert.strictEqual(S.shelf().length, S.WAREN.length + 1); // the standard shelf stays, the new thing is added
  const r = S.buy(it.id);
  assert.strictEqual(r.kind, 'treat');
  assert.strictEqual(w('Anna'), 65);
  S.saveItem({ id: it.id, name: 'Zwembad', w: 40 });
  assert.strictEqual(S.price(S.find(it.id)), 40);
  assert.strictEqual(S.shelf().length, S.WAREN.length + 1);
  S.removeItem(it.id);
  assert.ok(S.buy(it.id).error); // off the shelf: cannot be bought any more
  assert.strictEqual(S.state().open.length, 1);
  assert.strictEqual(S.state().open[0].name, 'Naar het zwembad'); // still on 'Nog te krijgen', and it can be undone
  S.undo(r.buy.id);
  assert.strictEqual(w('Anna'), 100);
});

test('own things: a standard thing can change price or go; reset brings the standard shelf back', () => {
  fam(100, 0, 0);
  S.saveItem({ id: 'koekje', name: 'Koekje', w: 7 });
  assert.strictEqual(S.buy('koekje').price, 7);
  S.removeItem('film');
  assert.ok(!S.shelf().some(x => x.id === 'film'));
  assert.ok(S.find('film')); // still known, for the list
  const sn = S.shelf().find(x => x.id === 'sneeuwballen');
  assert.strictEqual(sn.balls, 10); // the snowballs keep what they are
  S.resetShelf();
  assert.strictEqual(S.customized(), false);
  assert.strictEqual(S.price(S.find('koekje')), 100);
  assert.ok(S.shelf().some(x => x.id === 'film'));
});

test('own things: refused input and strange storage', () => {
  assert.ok(S.saveItem({ name: '', w: 5 }).error);
  assert.ok(S.saveItem({ name: 'x', w: 0 }).error);
  assert.ok(S.saveItem({ name: 'x', w: 1.5 }).error);
  assert.ok(S.saveItem({ name: 'x', w: 10000 }).error);
  assert.strictEqual(S.customized(), false);
  const x = S.norm({ shelf: [{ id: 'a', name: 'Een', w: 3 }, { id: 'a', name: 'Dubbel', w: 3 }, { id: 'B!', name: 'Slecht', w: 3 }, { id: 'c', name: '', w: 3 }, { id: 'd', name: 'Gratis', w: 0 }, { id: 'e', name: 'Bol', w: 4, pic: 'x1', balls: 'veel' }] });
  assert.deepStrictEqual(x.shelf, [{ id: 'a', name: 'Een', w: 3 }, { id: 'e', name: 'Bol', w: 4 }]);
  assert.strictEqual('shelf' in S.norm({ shelf: 'x' }), false);
  assert.deepStrictEqual(S.norm({ shelf: [] }).shelf, []); // an empty shelf is allowed
});

console.log(`${n} tests ok`);
