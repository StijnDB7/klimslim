/* The settings per player (assets/instel.js + assets/wortels.js), without a browser: node tests/instel.test.js
   A fake localStorage stands in for the phone's; page() is a page that opens: it looks who plays. */
const assert = require('assert'), fs = require('fs'), path = require('path');
const data = new Map();
let full = false, blocked = false;
globalThis.localStorage = {
  getItem: k => { if (blocked) throw 0; return data.has(k) ? data.get(k) : null },
  setItem: (k, v) => { if (full || blocked) throw new Error('QuotaExceededError'); data.set(k, String(v)) },
  removeItem: k => { if (blocked) throw 0; data.delete(k) }
};
const W = require('../assets/wortels.js');
const page = () => { delete require.cache[require.resolve('../assets/instel.js')]; return globalThis.Instel = require('../assets/instel.js') };

let n = 0;
function test(name, fn) { data.clear(); full = blocked = false; W.state().list.forEach(p => W.remove(p.id)); data.clear(); page(); fn(); n++; console.log('ok', name) }
const L = 'klimslim-letters', M = 'klimslim-rekenen', RUN = 'klimslim-uitdaging-spel';
const stored = () => JSON.parse(data.get('klimslim-instel') || '{"p":{}}').p;

test('nobody added: exactly the old keys', () => {
  data.set(L, 'old');
  assert.strictEqual(Instel.get(L), 'old');
  assert.strictEqual(Instel.get(M), null);
  assert.ok(Instel.set(L, 'new'));
  assert.deepStrictEqual([...data], [[L, 'new']]);
  Instel.remove(L); assert.strictEqual(data.size, 0);
  assert.strictEqual(Instel.player(), null);
});

test('two players: each their own, the shared settings are the start and stay', () => {
  data.set(L, 'shared');
  const a = W.add('Speler A').id; let I = page();
  assert.strictEqual(I.get(L), 'shared');
  I.set(L, 'a'); I.set(M, '7');
  const b = W.add('Speler B').id; I = page();
  assert.strictEqual(I.get(L), 'shared'); assert.strictEqual(I.get(M), null);
  I.set(L, 'b'); I.set(M, '9');
  W.choose(a); I = page();
  assert.deepStrictEqual([I.get(L), I.get(M), I.player().name], ['a', '7', 'Speler A']);
  W.choose(b); I = page();
  assert.deepStrictEqual([I.get(L), I.get(M)], ['b', '9']);
  assert.strictEqual(data.get(L), 'shared'); assert.ok(!data.has(M));
});

test('another name keeps the settings', () => {
  const a = W.add('Speler A').id; page().set(L, 'a');
  W.rename(a, 'Speler Z');
  assert.strictEqual(page().get(L), 'a');
});

test('a deleted player: only those settings go', () => {
  data.set(L, 'shared');
  const a = W.add('Speler A').id; page().set(L, 'a');
  const b = W.add('Speler B').id; page().set(L, 'b');
  W.remove(b);
  assert.deepStrictEqual(Object.keys(stored()), [a]);
  assert.strictEqual(page().get(L), 'a');
  W.remove(a);
  assert.deepStrictEqual(stored(), {});
  assert.strictEqual(page().get(L), 'shared');
});

test('an open page stays with its player; deleted meanwhile: nothing is written', () => {
  const a = W.add('Speler A').id, I = page(), b = W.add('Speler B').id; // B is chosen in another tab
  I.set(L, 'a'); assert.deepStrictEqual(stored(), { [a]: { [L]: 'a' } });
  assert.strictEqual(I.fresh(), true); assert.strictEqual(I.get(L), null); assert.strictEqual(I.fresh(), false);
  W.remove(b); assert.strictEqual(I.set(L, 'b'), false);
  assert.deepStrictEqual(Object.keys(stored()), [a]); assert.ok(!data.has(L));
});

test('take: the shared running challenge goes to one player, once', () => {
  data.set(RUN, 'run');
  W.add('Speler A'); let I = page();
  assert.strictEqual(I.take(RUN), 'run'); assert.ok(!data.has(RUN));
  assert.strictEqual(I.take(RUN), 'run');
  I.remove(RUN); assert.strictEqual(I.take(RUN), null);
  data.set(RUN, 'run2'); W.add('Speler B'); page().take(RUN);
  W.choose(W.state().list[0].id); assert.strictEqual(page().take(RUN), null);
});

test('a full or blocked storage never throws', () => {
  data.set(L, 'shared'); W.add('Speler A'); const I = page(); I.set(L, 'a');
  full = true; assert.strictEqual(I.set(L, 'b'), false); assert.strictEqual(I.get(L), 'a');
  blocked = true; assert.strictEqual(I.get(L), null); assert.strictEqual(I.set(L, 'b'), false); I.remove(L); I.take(RUN); I.forget('x');
});

test('norm: only known keys, texts, sane ids', () => {
  const { norm } = Instel, ok = { p: { abc: { [L]: 'x' } } };
  for (const bad of [null, 5, 'x', [], { p: [] }, { p: { abc: null } }, { p: { 'A B': { [L]: 'x' } } }, { p: { abc: { [L]: 5, beloning: 'x', 'klimslim-spelers': 'x' } } }, { p: { abc: { [L]: 'x'.repeat(250001) } } }])
    assert.deepStrictEqual(norm(bad), { v: 1, p: {} });
  assert.deepStrictEqual(norm(ok), { v: 1, ...ok });
  W.add('Speler A'); data.set('klimslim-instel', '{broken'); data.set(L, 'shared');
  assert.strictEqual(page().get(L), 'shared');
});

test('a key that is not in KEYS stays one per device', () => {
  W.add('Speler A'); page().set('klimslim-iets', 'x');
  assert.strictEqual(data.get('klimslim-iets'), 'x');
});

test('no page reads or writes a setting past Instel, and every page that uses it loads it after wortels.js', () => {
  const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
  const html = fs.readdirSync(root).filter(f => f.endsWith('.html')), js = fs.readdirSync(path.join(root, 'assets')).filter(f => f.endsWith('.js')).map(f => 'assets/' + f);
  for (const f of [...html, ...js]) for (const k of Instel.KEYS) assert(!read(f).includes(`localStorage.getItem('${k}'`) && !read(f).includes(`localStorage.setItem('${k}'`), f + ' ' + k);
  for (const f of html) {
    const src = [...read(f).matchAll(/<script src="([^"]+)"/g)].map(m => m[1]), at = src.indexOf('assets/instel.js');
    const uses = /\bInstel\./.test(read(f)) || src.some(s => s !== 'assets/instel.js' && ['assets/flash.js', 'assets/gekke.js', 'assets/uitdaging.js'].includes(s));
    if (uses) assert(at > 0, f + ' does not load instel.js');
    if (at >= 0) assert.strictEqual(src[at - 1], 'assets/wortels.js', f);
  }
});
console.log(n, 'tests ok');
