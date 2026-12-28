/* The links with letters in them (FlashCfg.fromUrl: letters.html?letters=b,d and woorden.html?letters=b,d): node tests/flash-cfg.test.js */
const assert = require('assert'), fs = require('fs'), path = require('path');
globalThis.window = {};
const load = f => new Function('window', fs.readFileSync(path.join(__dirname, '..', f), 'utf8'))(window);
load('assets/woorden-nl.js'); load('assets/flash-cfg.js');
const F = window.FlashCfg;

/* Letters: only those two, with the default length and small letters */
assert.deepStrictEqual(F.fromUrl('?letters=b,d', 'letters'), { case: 'lower', steps: 8, letters: ['b', 'd'] });
for (const s of ['?letters=D,b,b', '?letters=b+d', '?letters=b%20d', '?letters=b,d,<b>,1,zz']) assert.deepStrictEqual(F.fromUrl(s, 'letters').letters, ['b', 'd'], s);
assert.deepStrictEqual(F.fromUrl('?letters=ij,ei', 'letters').letters, ['ij', 'ei']);

/* nothing to play with: the page opens as always */
for (const s of ['', '?letters=', '?letters=b', '?letters=1,2', '?leeftijd=3', '?bewaard=x']) for (const g of ['letters', 'words']) assert.strictEqual(F.fromUrl(s, g), null, g + s);
for (const g of ['math', 'colors', 'count']) assert.strictEqual(F.fromUrl('?letters=b,d', g), null, g);

/* Woorden: enough words, each with a b or a d, and it is a round to the finish */
const w = F.fromUrl('?letters=b,d', 'words'), list = F.genWords(w.gen, w.maxLen, w.must);
assert.deepStrictEqual([w.src, w.play, w.must], ['gen', 'steps', ['b', 'd']]);
assert(list.length >= 20, 'only ' + list.length + ' words');
for (const x of list) assert(/[bd]/.test(x), x);
assert(list.some(x => x.includes('b')) && list.some(x => x.includes('d')));

/* what comes out is already valid, and never carries a player's own word list or sums */
for (const g of ['letters', 'words']) {
  const c = F.fromUrl('?letters=b,d', g), n = F.norm(c, g);
  for (const k in c) assert.deepStrictEqual(n[k], c[k], k);
  assert(!('words' in c) && !('ops' in c));
}

/* the buttons on the reading page go to these links */
const page = fs.readFileSync(path.join(__dirname, '../lezen-oefenen-1ste-leerjaar.html'), 'utf8');
for (const l of ['letters.html?letters=b,d', 'woorden.html?letters=b,d']) assert(page.includes(`href="${l}"`), l);
console.log('flash-cfg ok,', list.length, 'words with b or d:', list.join(' '));
