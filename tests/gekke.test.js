/* Gekke zinnen (assets/gekke-data.js), without a browser: node tests/gekke.test.js
   No npm: only node's own assert. The drawings are only checked for being there; look at them in a browser. */
const assert = require('assert'), fs = require('fs'), path = require('path');
const G = require('../assets/gekke-data.js');
let n = 0;
function test(name, fn) { fn(); n++; console.log('ok', name) }
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; // the same every time
const LANGS = ['fr', 'en', 'nl'], EVERY = [...G.STORIES.flatMap(s => s.z), ...G.POOL];
const says = (z, fr, en, nl) => assert.deepStrictEqual(LANGS.map(l => G.tekst(z, l)), [fr, en, nl]);
const Z = (act, who, o) => ({ act, who, ...o });

test('the 14 actions of the card, word for word', () => {
  says(Z('steal', 'rabbit', { obj: 'cookie', of: 'fox' }), 'Le lapin vole les biscuits du renard.', "The rabbit steals the fox's cookies.", 'Het konijn steelt de koekjes van de vos.');
  says(Z('chase', 'fox', { at: 'rabbit' }), 'Le renard court après le lapin.', 'The fox chases the rabbit.', 'De vos zit het konijn achterna.');
  says(Z('hide', 'rabbit', { at: 'cow' }), 'Le lapin se cache derrière la vache.', 'The rabbit hides behind the cow.', 'Het konijn verstopt zich achter de koe.');
  says(Z('fart', 'cow'), 'La vache fait un gros prout.', 'The cow does a big fart.', 'De koe laat een grote scheet.');
  says(Z('fall', 'fox', { at: 'cake' }), 'Le renard tombe dans le gâteau.', 'The fox falls into the cake.', 'De vos valt in de taart.');
  says(Z('throw', 'rabbit', { obj: 'pie', at: 'fox' }), 'Le lapin lance une tarte sur le renard.', 'The rabbit throws a pie at the fox.', 'Het konijn gooit een taart naar de vos.');
  says(Z('hat', 'rabbit', { obj: 'underpants' }), 'Le lapin met une culotte sur sa tête.', 'The rabbit puts underpants on his head.', 'Het konijn zet een onderbroek op zijn hoofd.');
  says(Z('kiss', 'fox', { at: 'frog' }), 'Le renard embrasse la grenouille.', 'The fox kisses the frog.', 'De vos kust de kikker.');
  says(Z('step', 'dad', { at: 'poop' }), 'Papa marche dans le caca.', 'Dad steps in the poop.', 'Papa trapt in de kaka.');
  says(Z('dance', 'grandma', { at: 'fox' }), 'Mamie danse avec le renard.', 'Grandma dances with the fox.', 'Oma danst met de vos.');
  says(Z('eat', 'cow', { obj: 'sock', of: 'dad' }), 'La vache mange les chaussettes de papa.', "The cow eats Dad's socks.", 'De koe eet de sokken van papa op.');
  says(Z('sleep', 'fox', { at: 'toilet' }), 'Le renard dort sur les toilettes.', 'The fox sleeps on the toilet.', 'De vos slaapt op het toilet.');
  says(Z('drive', 'pig', { obj: 'tractor' }), 'Le cochon conduit le tracteur.', 'The pig drives the tractor.', 'Het varken rijdt met de tractor.');
  says(Z('jump', 'sheep', { at: 'bus' }), 'Le mouton saute par-dessus le bus.', 'The sheep jumps over the bus.', 'Het schaap springt over de bus.');
});
test('the traps: owners, numbers, colours, his and her', () => {
  says(Z('steal', 'rabbit', { obj: 'cookie', n: 3, of: 'fox' }), 'Le lapin vole les trois biscuits du renard.', "The rabbit steals the fox's three cookies.", 'Het konijn steelt de drie koekjes van de vos.');
  says(Z('steal', 'grandma', { obj: 'underpants', of: 'elephant' }), "Mamie vole la culotte de l'éléphant.", "Grandma steals the elephant's underpants.", 'Oma steelt de onderbroek van de olifant.');
  says(Z('steal', 'elephant', { obj: 'underpants', n: 3, of: 'cow' }), "L'éléphant vole les trois culottes de la vache.", "The elephant steals the cow's three pairs of underpants.", 'De olifant steelt de drie onderbroeken van de koe.');
  says(Z('hat', 'cow', { obj: 'underpants', n: 3 }), 'La vache met trois culottes sur sa tête.', 'The cow puts three pairs of underpants on her head.', 'De koe zet drie onderbroeken op haar hoofd.');
  says(Z('hat', 'dad', { obj: 'underpants', col: 'green' }), 'Papa met une culotte verte sur sa tête.', 'Dad puts green underpants on his head.', 'Papa zet een groene onderbroek op zijn hoofd.');
  says(Z('eat', 'dog', { obj: 'sock', col: 'orange' }), 'Le chien mange des chaussettes orange.', 'The dog eats orange socks.', 'De hond eet oranje sokken op.');
  says(Z('throw', 'mom', { obj: 'sock', col: 'orange', at: 'dad' }), 'Maman lance une chaussette orange sur papa.', 'Mom throws an orange sock at Dad.', 'Mama gooit een oranje sok naar papa.');
  says(Z('jump', 'cat', { at: 'toilet' }), 'Le chat saute par-dessus les toilettes.', 'The cat jumps over the toilet.', 'De kat springt over het toilet.');
  says(Z('eat', 'cat', { obj: 'carrot', n: 1 }), 'Le chat mange une carotte.', 'The cat eats one carrot.', 'De kat eet één wortel op.');
  says(Z('hide', 'monkey', { at: 'bed' }), 'Le singe se cache sous le lit.', 'The monkey hides under the bed.', 'De aap verstopt zich onder het bed.');
  const f = Object.fromEntries(Object.keys(G.COLORS).map(col => [col, ['car', 'tractor'].map(at => G.tekst(Z('sleep', 'cat', { at, col }), 'fr').split(' ').pop().slice(0, -1)).concat(G.tekst(Z('eat', 'cat', { obj: 'sock', col }), 'fr').split(' ').pop().slice(0, -1))]));
  assert.deepStrictEqual(f, { red: ['rouge', 'rouge', 'rouges'], blue: ['bleue', 'bleu', 'bleues'], yellow: ['jaune', 'jaune', 'jaunes'], pink: ['rose', 'rose', 'roses'], green: ['verte', 'vert', 'vertes'], black: ['noire', 'noir', 'noires'], white: ['blanche', 'blanc', 'blanches'], orange: ['orange', 'orange', 'orange'] });
});
test('every sentence: three languages, no wrong contraction or article anywhere', () => {
  for (const z of EVERY) {
    const [fr, en, nl] = LANGS.map(l => G.tekst(z, l)), all = `${fr} | ${en} | ${nl}`;
    for (const t of [fr, en, nl]) { assert.match(t, /^[A-ZÉ].*[^ ]\.$/, all); assert(!/undefined|null|NaN| {2}| \./.test(t), all) }
    assert(!/\b(de le|de les|du papa|du papi|de la mamie|de la maman|le papa|la mamie|le éléphant|du éléphant|de éléphant|oranges)\b/i.test(fr), all);
    assert(!/\b(un|le|du) (vache|poule|grenouille|culotte|chaussette|tarte|carotte|voiture|fusée)|\b(une|la) (lapin|renard|cochon|canard|chien|chat|mouton|singe|crocodile|biscuit|gâteau|lit|caca|bus|train|bateau|tracteur|camion)/i.test(fr), all);
    assert(!/\ba (orange|elephant)|\ban (?!orange)|the (dad|mom|grandma|grandpa)|\ban? (\w+ )?underpants/i.test(en), all);
    assert(!/\bde (konijn|varken|schaap|koekje|bed|toilet)\b|\bhet (vos|koe|sok|taart|wortel|onderbroek)\b/i.test(nl), all);
    if (z.act === 'hat') { assert(fr.endsWith('sur sa tête.')); const her = ['cow', 'chicken', 'grandma', 'mom'].includes(z.who); assert(en.includes(her ? ' her ' : ' his '), all); assert(nl.includes(her ? ' haar ' : ' zijn '), all) }
  }
  assert.strictEqual(new Set(G.POOL.map(G.key)).size, G.POOL.length);
  for (const l of LANGS.slice(0, 2)) assert.strictEqual(new Set(G.POOL.map(z => G.tekst(z, l))).size, G.POOL.length, 'the same sentence twice in ' + l);
});
test('only what is allowed: every action with every character, eating only food and clothes, driving only what drives', () => {
  for (const act of Object.keys(G.ACTS)) for (const who of Object.keys(G.CHARS)) assert(G.POOL.some(z => z.act === act && z.who === who), act + ' ' + who);
  for (const z of EVERY) {
    const a = G.ACTS[z.act], t = JSON.stringify(z);
    assert(!z.obj || a.obj.includes(z.obj), t); assert(!a.obj || z.obj, t);
    assert(!z.at || (G.isChar(z.at) ? a.char : a.at.includes(z.at)), t); assert(!(a.at || a.char) || z.at, t);
    assert(z.at !== z.who && z.of !== z.who, t); assert(!z.of || G.isChar(z.of), t);
    assert(!z.col || G.THINGS[z.obj || z.at].col, t); assert(!z.n || z.obj && z.n >= 1 && z.n <= 10, t);
    assert(!(z.n && z.col), t);
  }
  for (const w of G.ALL) assert(G.POOL.some(z => G.words(z).includes(w)), 'a word without a sentence: ' + w);
});
test('8 stories of 5 sentences', () => { assert.strictEqual(G.STORIES.length, 8); for (const s of G.STORIES) assert.strictEqual(s.z.length, 5, s.id) });

/* the sentence with this picture in it: only the right picture gives the sentence that was read */
function with_(z, slot, o) {
  if (slot === 'act') return o.z;
  const x = { ...z, [slot]: o.id };
  if (slot === 'obj') { delete x.col; if (o.col) x.col = o.col; if ((o.n || 1) !== G.count(z) || z.n) x.n = o.n || 1 }
  if (slot === 'at' && !G.isChar(o.id) && !z.obj) { delete x.col; if (o.col) x.col = o.col }
  return x;
}
function check(z, q, p) {
  const t = JSON.stringify([z, q]);
  assert(q.opts.length === 3 || q.opts.length === 4, t);
  assert.strictEqual(new Set(q.opts.map(G.optKey)).size, q.opts.length, 'twice the same picture ' + t);
  assert.strictEqual(q.opts.filter(o => o === q.right).length, 1, t);
  for (const l of LANGS) assert.deepStrictEqual(q.opts.filter(o => G.tekst(with_(z, q.slot, o), l) === G.tekst(z, l)), [q.right], l + ' ' + t);
  if (q.slot !== 'act' && q.right.id === z[q.slot]) for (const o of q.opts) if (o !== q.right) {
    assert(!G.isChar(o.id) || ![z.who, z.at, z.of].includes(o.id), 'a character of the sentence as a wrong picture ' + t);
    /* the wrong pictures are words the child knows (or the same thing in a colour the child knows) */
    for (const w of [o.id, o.col]) assert(!w || G.START.includes(w) || p.w[w] || w === z.col || w === q.right.id, 'an unknown wrong picture ' + w + t);
  }
}
test('every sentence, early and late: exactly one right picture', () => {
  const late = G.normP({ r: 50, w: Object.fromEntries(G.ALL.map(w => [w, [2, 50]])) });
  for (const z of EVERY) for (const p of [late, G.normP({ r: 50, w: Object.fromEntries(G.words(z).concat(G.START).map(w => [w, [1, 50]])) })]) for (let k = 0; k < 6; k++) {
    const q = G.vragen(z, p, true, rnd);
    assert.strictEqual(q.length, z.act === 'fart' ? 2 : 3); assert.strictEqual(q[0].slot, 'who');
    q.forEach(x => check(z, x, p));
  }
});
test('120 rounds for 12 children: at most 3 new words a round, first nouns, then colours, then numbers; everything comes', () => {
  let asked = 0, all = 0;
  for (let c = 0; c < 12; c++) {
    let p = G.normP(null), done = 0; const stories = new Set(), born = {}; let before = '';
    for (let r = 1; r <= 120; r++) {
      const R = G.ronde(p, rnd), fresh = G.fresh(p, R.z);
      if (r === 1) assert.strictEqual(R.id, 'koekjes');
      assert.strictEqual(R.z.length, 5); assert(fresh.length <= 3, `round ${r}: ${fresh}`);
      assert(R.id === 'mix' || before !== 'verhaal', 'two stories after each other'); before = R.id === 'mix' ? 'mix' : 'verhaal';
      if (r <= 4) assert(!R.z.some(z => z.n || z.col), 'a colour or number in round ' + r);
      if (R.id !== 'mix') stories.add(R.id);
      for (const w of fresh) born[w] = r;
      R.z.forEach((z, i) => {
        all++; if (R.ask.includes(i)) asked++;
        for (const q of G.vragen(z, p, R.ask.includes(i), rnd)) {
          check(z, q, p);
          const l = G.geleerd(z, q, rnd() < .02 * c ? [q.opts.find(o => o !== q.right)] : []);
          for (const w in l) { assert(G.words(z).includes(w), w); G.mark(p, w, l[w]) }
        }
        G.words(z).forEach(w => G.mark(p, w, null));
      });
      G.klaar(p, R.id);
      assert.deepStrictEqual(G.normP(JSON.parse(JSON.stringify(p))), p); // what is kept comes back the same
      if (!done && G.ALL.every(w => p.w[w])) done = r;
    }
    assert(done, 'words that never come: ' + G.ALL.filter(w => !p.w[w])); assert.strictEqual(stories.size, 8);
    const first = l => Math.min(...l.map(w => born[w] || 999));
    assert(first(Object.keys(G.COLORS)) < first(G.ALL.filter(w => /^n\d/.test(w))));
  }
  assert(asked / all > .18 && asked / all < .34, 'the action is asked in 1 of 4: ' + asked / all);
});
test('a wrong word comes back sooner than a right one', () => {
  const p = G.normP({ r: 5 }); G.mark(p, 'fox', true); G.mark(p, 'cow', false);
  assert(p.w.cow[1] < p.w.fox[1]); assert.strictEqual(p.w.cow[0], 0);
  const z = Z('eat', 'cow', { obj: 'sock', col: 'green' }), right = { id: 'sock', n: 2, col: 'green' };
  assert.deepStrictEqual(G.geleerd(z, { slot: 'obj', right }, [{ id: 'sock', n: 2, col: 'red' }]), { sock: true, green: false });
  assert.deepStrictEqual(G.geleerd(z, { slot: 'obj', right }, [{ id: 'cake' }]), { sock: false, green: true });
});
test('norm: valid settings from anything', () => {
  const empty = { v: 1, taal: 'fr', p: {} };
  for (const x of [null, 5, 'x', [], {}, { taal: 'nl', p: [] }]) assert.deepStrictEqual(G.norm(x), empty);
  const s = G.norm({ taal: 'en', p: { ab1: { fr: { r: 4, s: { koekjes: 1, niets: 2, feest: 99 }, last: 'x', w: { fox: [2, 6], cow: [99, 1], zzz: [1, 1], pig: 'a', cat: [1, 5000] } } }, 'x y': {}, __proto__x: 1 } });
  assert.strictEqual(s.taal, 'en'); assert.deepStrictEqual(Object.keys(s.p), ['ab1']);
  assert.deepStrictEqual(s.p.ab1.fr, { r: 4, s: { koekjes: 1 }, last: '', w: { fox: [2, 6], cat: [1, 34] } });
  assert.deepStrictEqual(s.p.ab1.en, { r: 0, s: {}, last: '', w: {} });
});
test('every word has a drawing, the printed list is up to date, only gekkezinnen.html loads the files', () => {
  const root = path.join(__dirname, '..'), art = fs.readFileSync(path.join(root, 'assets/gekke-prent.js'), 'utf8');
  for (const id of [...Object.keys(G.CHARS), ...Object.keys(G.THINGS)]) assert(new RegExp(`^    ${id}: \\{`, 'm').test(art), 'no drawing: ' + id);
  for (const act of Object.keys(G.ACTS)) assert(new RegExp(`^    ${act}(\\(z\\) \\{|: z =>)`, 'm').test(art), 'no scene: ' + act);
  assert.strictEqual(fs.readFileSync(path.join(__dirname, 'gekke-zinnen.txt'), 'utf8'), require('./gekke-lijst.js')(), 'run node tests/gekke-lijst.js');
  for (const f of fs.readdirSync(root).filter(f => f.endsWith('.html') && f !== 'gekkezinnen.html')) assert(!/assets\/gekke/.test(fs.readFileSync(path.join(root, f), 'utf8')), f);
});
console.log(n, 'tests ok,', G.POOL.length, 'sentences in the pool');
