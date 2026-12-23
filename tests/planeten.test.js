/* The three pictures of Planeten (planeten.html, voorbeelden/ruimte-*.svg), without a browser: node tests/planeten.test.js */
const fs = require('fs'), path = require('path'), zlib = require('zlib'), assert = require('assert');
globalThis.window = globalThis;
require('../assets/kaart.js');
const dir = path.join(__dirname, '..', 'voorbeelden');
const LV = { zon: { 1: ['zon', 'aarde', 'maan', 'mars', 'jupiter', 'saturnus'], 2: ['mercurius', 'venus', 'uranus', 'neptunus'] },
  aarde: { 3: ['iss', 'starlink', 'hubble', 'gps', 'weer'] }, ver: { 4: ['webb', 'rover', 'voyager', 'pluto', 'komeet', 'gordel'] } };
let total = 0;
for (const name in LV) {
  const svg = fs.readFileSync(path.join(dir, `ruimte-${name}.svg`), 'utf8');
  total += zlib.gzipSync(svg).length;
  assert(!/<text|<image|href=/.test(svg), name + ': no names, photos or links in the picture');
  const places = JSON.parse(/<metadata id="k-places">(.*?)<\/metadata>/.exec(svg)[1]).map(p => ({ in: [], no: [], ...p }));
  for (const lv in LV[name]) {
    assert.deepStrictEqual(places.filter(p => p.lv === +lv).map(p => p.id).sort(), [...LV[name][lv]].sort());
    const among = places.filter(p => p.lv <= lv), max = +lv === 1 ? 6 : 8;
    // on a phone (340 px, as kaart.js counts) and on the narrowest one (300 px): always the full number of choices
    for (const w of [340, 300]) for (const p of among) for (let k = 0; k < 40; k++) {
      const c = Kaart.pick(places, p, max, Kaart.TAP * 1000 / w, among);
      assert.strictEqual(c.length, Math.min(max, among.length), `${name} ${lv} ${p.id}`);
      assert(c.includes(p) && new Set(c).size === c.length);
    }
  }
  for (const p of places) { assert(svg.includes(`class="k-${p.id}"`), p.id); assert(p.q.startsWith('Waar is ') && p.q.endsWith(p.name + '?'), p.q); }
}
assert(total < 100 * 1024, 'the three pictures together: at most 100 KB');
console.log('planeten ok,', total, 'bytes compressed');
