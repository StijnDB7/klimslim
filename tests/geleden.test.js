/* Hoe lang geleden? (assets/geleden-data.js, geleden-lijn.js, geleden-prent.js), without a browser: node tests/geleden.test.js
   No npm: only node's own assert. The line is drawn into a very small fake page, to read the real widths. */
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const G = require('../assets/geleden-data.js');
let n = 0;
function test(name, fn) { const r = fn(); n++; console.log('ok', name); return r }
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; // the same every time
const YEARS = [2026, 2027, 2036, 2066], near = (a, b, m) => assert(Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b)), `${m || ''} ${a} is not ${b}`);
const file = f => fs.readFileSync(path.join(__dirname, '../assets', f), 'utf8');
const win = {}; vm.runInNewContext(file('geleden-prent.js'), { window: win }); const P = win.GeledenPrent;

test('at least 40 events, each with a date, a source and its own drawing', () => {
  assert(G.EVENTS.length >= 40, G.EVENTS.length + ' events');
  assert.strictEqual(new Set(G.EVENTS.map(e => e.id)).size, G.EVENTS.length); assert.strictEqual(new Set(G.EVENTS.map(e => e.name)).size, G.EVENTS.length);
  for (const e of G.EVENTS) {
    assert(/^https:\/\/[^ ]+\.[^ ]+/.test(e.src), 'no source: ' + e.id); assert((e.year == null) !== (e.ago == null), e.id); assert(e.name.length <= 42, e.name);
    assert(P.has(e.id), 'no drawing: ' + e.id); assert(!/undefined|NaN|https?:/.test(P.pic(e.id)), e.id);
    for (const y of YEARS) assert(G.jaren(e, y) > 0 && G.jaren(e, y) <= G.MAX, e.id);
    if (e.toon) assert(Math.abs(e.toon - G.jaren(e, 2026)) / G.jaren(e, 2026) < .035, 'toon is far off: ' + e.id);
  }
});
test('years are counted from today, and there was no year 0', () => {
  assert.strictEqual(G.jaren(G.BY.maan, 2026), 57); assert.strictEqual(G.jaren(G.BY.maan, 2036), 67); assert.strictEqual(G.jaren(G.BY.caesar, 2026), 2082); assert.strictEqual(G.jaren(G.BY.trex, 2036), 67e6);
});
test('what the child reads', () => {
  const t = n => G.tekst(n).replace(/\u00a0/g, ' ');
  for (const [a, b] of [[57, 60], [35, 35], [123, 120], [191, 200], [534, 500], [1005, 1000], [2076, 2000], [3355, 3400]]) assert.strictEqual(G.nice(a), b);
  for (const [a, b] of [[60, '60 jaar'], [6000, '6 000 jaar'], [300000, '300 000 jaar'], [66e6, '66 miljoen jaar'], [3.2e6, '3,2 miljoen jaar'], [4.5e9, '4,5 miljard jaar'], [14e9, '14 miljard jaar']]) assert.strictEqual(t(a), b);
  assert.strictEqual(t(G.rond(G.BY.maan, 2026)), '60 jaar'); assert.strictEqual(t(G.rond(G.BY.trex)), '67 miljoen jaar');
});
test('every line is to scale, and each earlier line is the right piece of it at nu', () => {
  const w = 316, x1 = 334;
  G.STEPS.forEach((span, k) => {
    const parts = G.lijn(span, w, x1); assert.strictEqual(parts.length, k + 1); near(parts[0].w, w);
    parts.forEach((p, i) => { assert.strictEqual(p.k, k - i); assert.strictEqual(p.s, G.STEPS[k - i]); near(p.w / w, G.STEPS[k - i] / span, 'piece'); near(p.x + p.w, x1, 'ends at nu') });
  });
  for (const e of G.EVENTS) { // for each event: lines from short to long, only the last one fits
    const age = G.jaren(e), s = G.stappen(age); assert.deepStrictEqual(s, G.STEPS.slice(0, s.length)); assert(age <= s[s.length - 1]); if (s.length > 1) assert(age > s[s.length - 2], e.id);
    near(G.deel(2 * age, s[0]), 2 * G.deel(age, s[0]), 'twice as far');
  }
  assert.strictEqual(G.stappen(G.jaren(G.BY.oerknal)).length, 7);
  for (const t of [0, .25, .5, 1]) near(G.tussen(100, 1000, t), 100 * 10 ** t);
});
/* the line as it is really drawn: a fake svg that remembers its attributes */
function fake() {
  const els = {}, el = () => ({ a: {}, style: {}, dataset: {}, innerHTML: '', setAttribute(k, v) { this.a[k] = v } });
  const bars = G.STEPS.map((_, k) => Object.assign(el(), { dataset: { k: String(k) } })), pics = [0, 1, 2, 3].map(el), one = s => els[s] || (els[s] = el());
  const svg = Object.assign(el(), { querySelectorAll: s => s === '[data-k]' ? bars : pics });
  const host = { innerHTML: '', querySelector: s => s === 'svg' ? svg : one(s) };
  const box = { window: {}, Geleden: G, GeledenPrent: P, matchMedia: () => ({ matches: true }), Promise, Math };
  vm.runInNewContext(file('geleden-lijn.js'), box);
  return { line: box.window.GeledenLijn.create(host), bars, one, host };
}
async function drawn() {
  for (const e of G.EVENTS) {
    const age = G.jaren(e), k = G.stappen(age).length - 1, f = fake(), more = [{ e: G.BY.maan, age: G.jaren(G.BY.maan) }];
    for (let j = 0; j <= k; j++) {
      await f.line.stap(j ? G.STEPS[j - 1] : null, j, j ? null : { e, age, more });
      f.bars.forEach((b, q) => { if (q > j) assert.strictEqual(b.style.display, 'none'); else { assert(Math.abs(b.a.width / 316 - G.STEPS[q] / G.STEPS[j]) < 1e-5, `${e.id} step ${j} piece ${q}`); assert(Math.abs(+b.a.x + +b.a.width - 334) < .002) } });
      const at = [...f.one('.glStems').innerHTML.matchAll(/cx="([\d.]+)"/g)].map(m => (334 - m[1]) / 316 * G.STEPS[j]);
      for (const a of at) assert([age, more[0].age].some(x => Math.abs(x - a) <= G.STEPS[j] * 1e-5), 'a picture points somewhere else');
      assert.strictEqual(at.length, (j === k ? 1 : 0) + 1, 'the event is on the line that fits, the moon on all of them');
      if (G.STEPS[j] >= 1e8) assert(Math.abs(f.one('.glMens').a.width - 316 * 300000 / G.STEPS[j]) < .001, 'all people');
    }
  }
  for (const c of G.CMP) { // the two gaps
    const f = fake(), z = G.kloof(c); await f.line.kloof(c);
    [0, 1].forEach(i => { const [w1] = f.host.innerHTML.match(new RegExp(`width="([\\d.]+)" height="20" data-l="${i}"`)).slice(1); assert(Math.abs(w1 / 316 - z.gaps[i] / z.span) < 1e-5, c.id); assert(Math.abs(f.one(`[data-g="${i}"]`).a.width - w1) < .002) });
  }
}
test('every event has one right choice between three that are clearly different', () => {
  for (const y of YEARS) for (const e of G.EVENTS) for (const hard of [false, true]) for (let i = 0; i < 30; i++) {
    const { opts, right } = G.keuzes(e, hard, rnd, y), age = G.jaren(e, y), t = e.id + ' ' + opts;
    assert.strictEqual(opts.length, 3); assert.strictEqual(new Set(opts.map(G.tekst)).size, 3, t); assert.strictEqual(opts[right], G.rond(e, y), t);
    assert.deepStrictEqual(opts.map((o, j) => o / age > 1 / 1.35 && o / age < 1.35 ? j : -1).filter(j => j >= 0), [right], 'only one is near: ' + t);
    for (const f of [opts[1] / opts[0], opts[2] / opts[1]]) if (hard) assert(f >= 1.9 && f <= 3.2, t); else near(f, 10, t);
    assert(opts.every(o => o >= 2 && o <= G.MAX), t);
  }
  const at = new Set(); for (let i = 0; i < 60; i++) at.add(G.keuzes(G.BY.piramide, false, rnd).right); assert.strictEqual(at.size, 3, 'the right one is not always in the same place');
});
test('the choices come closer after 3 right in a row, and further apart after a mistake', () => {
  const p = G.normP(null); assert(!G.moeilijk(p));
  ['maan', 'trex'].forEach(id => G.klaar(p, id, true)); assert(!G.moeilijk(p)); G.klaar(p, 'wiel', true); assert(G.moeilijk(p)); G.klaar(p, 'mens', false); assert(!G.moeilijk(p));
});
test('a round: 4 events and 1 comparison, no event twice before all were played', () => {
  for (let player = 0; player < 40; player++) {
    let p = G.normP(null), seen = [];
    for (let r = 0; seen.length + 4 <= G.EVENTS.length; r++) {
      const q = G.ronde(p, rnd); assert.strictEqual(q.length, G.N); assert.strictEqual(q.filter(x => x.cmp).length, 1);
      if (r < G.CMP.length) assert(!p.vs.includes(q[2].cmp.id) || p.vs.length === 1, 'a comparison came back too soon');
      const ids = q.filter(x => x.e).map(x => x.e.id);
      for (const id of ids) { assert(!seen.includes(id), id + ' came twice'); seen.push(id); G.klaar(p, id, true, ids.slice(0, ids.indexOf(id) + 1)) }
      G.vergeleken(p, q[2].cmp.id); p = G.norm({ p: { a: JSON.parse(JSON.stringify(p)) } }).p.a;
    }
    const ids = G.ronde(p, rnd).filter(x => x.e).map(x => x.e.id), rest = G.EVENTS.filter(e => !seen.includes(e.id)).map(e => e.id);
    for (const id of rest) assert(ids.includes(id), 'the last ones come before anything is repeated'); assert.strictEqual(new Set(ids).size, 4);
    ids.forEach((id, i) => G.klaar(p, id, true, ids.slice(0, i + 1))); assert(p.seen.length < 8, 'the pool starts again'); assert.strictEqual(G.ronde(p, rnd).length, 5);
  }
});
test('the T. rex question is the first comparison for a new player', () => {
  for (let i = 0; i < 50; i++) assert.strictEqual(G.ronde(G.normP(null), rnd).find(x => x.cmp).cmp.id, 'trex');
  const p = G.normP(null), got = []; for (let i = 0; i < G.CMP.length; i++) { const c = G.ronde(p, rnd)[2].cmp; got.push(c.id); G.vergeleken(p, c.id) } assert.strictEqual(new Set(got).size, G.CMP.length, 'each once');
});
test('the comparisons: honest gaps, the longest clearly longer, the right answer follows from them', () => {
  for (const y of YEARS) for (const c of G.CMP) {
    const { ages, gaps, lang, span } = G.kloof(c, y); assert(ages[0] > ages[1] && ages[1] > ages[2] && ages[2] >= 0 && ages[0] <= span, c.id);
    near(gaps[0] + gaps[1], ages[0] - ages[2]); assert(gaps[lang] / gaps[1 - lang] >= 1.2, `${c.id} in ${y}: ${gaps}`);
    const kort = c.on[lang === 0 ? 2 : 0]; // the one closest to the middle
    if (c.id === 'mammoet') { assert.strictEqual(c.opts[c.right][1], 'Ja'); assert(ages[0] > ages[1]) } else assert.strictEqual(c.opts[c.right][0], kort, c.id);
    for (const id of c.on) assert(P.has(id)); assert.notStrictEqual(G.kloofTekst(gaps[0]), G.kloofTekst(gaps[1]));
  }
  const g = id => G.kloof(G.CMP.find(c => c.id === id), 2026).gaps; assert.deepStrictEqual(g('trex'), [83e6, 67e6]); assert.strictEqual(g('vliegtuig')[1], 66); assert.deepStrictEqual(g('cleopatra').map(G.kloofTekst).map(t => t.replace(/\u00a0/g, ' ')), ['2 500 jaar', '2 000 jaar']);
});
test('norm: anything in storage gives something valid', () => {
  for (const x of [null, 3, 'x', [], { p: 5 }, { p: { a: null, '__proto__': {}, 'NO!': {} } }, { p: { a: { seen: 'x', vs: [1], n: -4 } } }]) { const s = G.norm(x); assert.strictEqual(s.v, 1); for (const k in s.p) { assert(/^([a-z0-9]{1,16}|-)$/.test(k)); assert.deepStrictEqual(s.p[k], { seen: [], vs: [], n: 0 }) } }
  assert.deepStrictEqual(G.norm({ p: { '-': { seen: ['trex', 'trex', 'draak'], vs: ['trex', 'nee'], n: 2, x: 1 } } }).p['-'], { seen: ['trex'], vs: ['trex'], n: 2 });
});
drawn().then(() => { console.log('ok the drawn line: every piece, every picture and every gap at its true place'); console.log(n + 1, 'tests ok,', G.EVENTS.length, 'events,', G.CMP.length, 'comparisons') }, e => { console.error(e); process.exit(1) });
