/* Gekke zinnen: the words, the sentences and the rounds. No DOM, so node can test it (tests/gekke.test.js) and print every
   sentence (tests/gekke-lijst.js, the printed list is tests/gekke-zinnen.txt). The drawings are assets/gekke-prent.js,
   the game is assets/gekke.js.

   A sentence is a small object; every language is built from it with Gekke.tekst(z, 'fr' | 'en' | 'nl'):
     act   the action (ACTS)                 who   the character who does it (CHARS)
     obj   the thing (THINGS): what is stolen, thrown, eaten, driven or put on the head
     at    the other character, or the place or vehicle
     of    the owner of obj                  n     a number, 1 to 10 (obj)
     col   a colour (of obj, or of at when there is no obj)
   Change a word or a form here and nowhere else, then print the list again: node tests/gekke-lijst.js

   The sentences: 8 stories (STORIES) and one fixed pool for the mixed rounds (POOL), made by rules that only allow what can be
   drawn and said. The pool is the same on every device, so the printed list really is every sentence a child can get. */
(function () {
  /* fr: [gender, word, plural]; en: [word, his/her]; nl: [article, word, zijn/haar]. person: a name, without an article.
     In the order in which a child meets them (the stories below) */
  const CHARS = {
    rabbit: { fr: ['m', 'lapin'], en: ['rabbit', 'his'], nl: ['het', 'konijn', 'zijn'] },
    fox: { fr: ['m', 'renard'], en: ['fox', 'his'], nl: ['de', 'vos', 'zijn'] },
    cow: { fr: ['f', 'vache'], en: ['cow', 'her'], nl: ['de', 'koe', 'haar'] },
    pig: { fr: ['m', 'cochon'], en: ['pig', 'his'], nl: ['het', 'varken', 'zijn'] },
    elephant: { fr: ['m', 'éléphant'], en: ['elephant', 'his'], nl: ['de', 'olifant', 'zijn'] },
    monkey: { fr: ['m', 'singe'], en: ['monkey', 'his'], nl: ['de', 'aap', 'zijn'] },
    chicken: { fr: ['f', 'poule'], en: ['chicken', 'her'], nl: ['de', 'kip', 'haar'] },
    dad: { person: true, fr: ['m', 'papa'], en: ['Dad', 'his'], nl: ['', 'papa', 'zijn'] },
    frog: { fr: ['f', 'grenouille'], en: ['frog', 'his'], nl: ['de', 'kikker', 'zijn'] },
    duck: { fr: ['m', 'canard'], en: ['duck', 'his'], nl: ['de', 'eend', 'zijn'] },
    dog: { fr: ['m', 'chien'], en: ['dog', 'his'], nl: ['de', 'hond', 'zijn'] },
    sheep: { fr: ['m', 'mouton'], en: ['sheep', 'his'], nl: ['het', 'schaap', 'zijn'] },
    cat: { fr: ['m', 'chat'], en: ['cat', 'his'], nl: ['de', 'kat', 'zijn'] },
    grandpa: { person: true, fr: ['m', 'papi'], en: ['Grandpa', 'his'], nl: ['', 'opa', 'zijn'] },
    grandma: { person: true, fr: ['f', 'mamie'], en: ['Grandma', 'her'], nl: ['', 'oma', 'haar'] },
    crocodile: { fr: ['m', 'crocodile'], en: ['crocodile', 'his'], nl: ['de', 'krokodil', 'zijn'] },
    mom: { person: true, fr: ['f', 'maman'], en: ['Mom', 'her'], nl: ['', 'mama', 'haar'] }
  };
  /* one and many in each language. many: how many there are when the sentence only says 'the cookies' (else it is one thing);
     col: has a colour in some sentences; kind: food, clothes, vehicle or place; only: always plural in French (les toilettes) */
  const THINGS = {
    cookie: { kind: 'food', many: 4, fr: ['m', 'biscuit', 'biscuits'], en: ['cookie', 'cookies'], nl: ['het', 'koekje', 'koekjes'] },
    cake: { kind: 'food', fr: ['m', 'gâteau', 'gâteaux'], en: ['cake', 'cakes'], nl: ['de', 'taart', 'taarten'] },
    poop: { kind: 'place', fr: ['m', 'caca'], en: ['poop'], nl: ['de', 'kaka'] },
    bed: { kind: 'place', fr: ['m', 'lit'], en: ['bed'], nl: ['het', 'bed'] },
    toilet: { kind: 'place', only: true, fr: ['f', 'toilettes', 'toilettes'], en: ['toilet'], nl: ['het', 'toilet'] },
    sock: { kind: 'clothes', col: true, many: 2, fr: ['f', 'chaussette', 'chaussettes'], en: ['sock', 'socks'], nl: ['de', 'sok', 'sokken'] },
    underpants: { kind: 'clothes', col: true, fr: ['f', 'culotte', 'culottes'], en: ['underpants', 'underpants'], nl: ['de', 'onderbroek', 'onderbroeken'] },
    pie: { kind: 'food', fr: ['f', 'tarte', 'tartes'], en: ['pie', 'pies'], nl: ['de', 'taart', 'taarten'] },
    carrot: { kind: 'food', many: 3, fr: ['f', 'carotte', 'carottes'], en: ['carrot', 'carrots'], nl: ['de', 'wortel', 'wortels'] },
    tractor: { kind: 'vehicle', col: true, fr: ['m', 'tracteur'], en: ['tractor'], nl: ['de', 'tractor'] },
    bus: { kind: 'vehicle', col: true, fr: ['m', 'bus'], en: ['bus'], nl: ['de', 'bus'] },
    car: { kind: 'vehicle', col: true, fr: ['f', 'voiture'], en: ['car'], nl: ['de', 'auto'] },
    train: { kind: 'vehicle', col: true, fr: ['m', 'train'], en: ['train'], nl: ['de', 'trein'] },
    boat: { kind: 'vehicle', col: true, fr: ['m', 'bateau'], en: ['boat'], nl: ['de', 'boot'] },
    fireengine: { kind: 'vehicle', fr: ['m', 'camion de pompiers'], en: ['fire engine'], nl: ['de', 'brandweerwagen'] }, // always red, so never with a colour
    rocket: { kind: 'vehicle', col: true, fr: ['f', 'fusée'], en: ['rocket'], nl: ['de', 'raket'] }
  };
  /* fr: masculine, feminine, masculine plural, feminine plural (orange never changes); nl: the form before every noun we use a colour with (all de-words) */
  const COLORS = {
    red: { fr: ['rouge', 'rouge', 'rouges', 'rouges'], en: 'red', nl: 'rode' },
    blue: { fr: ['bleu', 'bleue', 'bleus', 'bleues'], en: 'blue', nl: 'blauwe' },
    yellow: { fr: ['jaune', 'jaune', 'jaunes', 'jaunes'], en: 'yellow', nl: 'gele' },
    pink: { fr: ['rose', 'rose', 'roses', 'roses'], en: 'pink', nl: 'roze' },
    green: { fr: ['vert', 'verte', 'verts', 'vertes'], en: 'green', nl: 'groene' },
    black: { fr: ['noir', 'noire', 'noirs', 'noires'], en: 'black', nl: 'zwarte' },
    white: { fr: ['blanc', 'blanche', 'blancs', 'blanches'], en: 'white', nl: 'witte' },
    orange: { fr: ['orange', 'orange', 'orange', 'orange'], en: 'orange', nl: 'oranje' }
  };
  const NUM = {
    fr: ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'],
    en: ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
    nl: ['', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien']
  };

  /* what each action takes. char: at may be a character; at: the things at may be; obj: the things obj may be */
  const VEH = Object.keys(THINGS).filter(k => THINGS[k].kind === 'vehicle');
  const ACTS = {
    steal: { obj: ['cookie', 'cake', 'sock', 'underpants', 'pie', 'carrot', ...VEH] },
    chase: { char: true },
    hide: { char: true, at: ['bed', 'toilet', ...VEH] },
    fart: {},
    fall: { at: ['cake', 'poop', 'toilet'] },
    step: { at: ['poop', 'cake', 'pie'] },
    kiss: { char: true },
    dance: { char: true },
    eat: { obj: ['cake', 'cookie', 'sock', 'underpants', 'pie', 'carrot'] },
    jump: { char: true, at: ['bed', 'toilet', 'cake', 'poop', ...VEH] },
    drive: { obj: ['tractor', 'bus', 'car', 'train', 'fireengine'] }, // a boat and a rocket are not 'driven'
    sleep: { at: ['bed', 'toilet', ...VEH] },
    throw: { char: true, obj: ['cookie', 'cake', 'sock', 'underpants', 'pie', 'carrot'] },
    hat: { obj: ['underpants', 'cake', 'pie'] }
  };
  const isChar = id => Object.hasOwn(CHARS, id);

  /* ---- the text ---- */
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const vowel = s => /^[aeiouyhéèêâ]/i.test(s);
  /* how many of obj the sentence means, and so how many are drawn */
  function count(z) {
    if (z.n) return z.n;
    const t = THINGS[z.obj];
    return t && t.many && (z.act === 'steal' || z.act === 'eat') ? t.many : 1;
  }
  const FR = {
    the(id) { // le lapin, la vache, l'éléphant, les toilettes, papa
      const w = CHARS[id] || THINGS[id];
      return w.person ? w.fr[1] : w.only ? 'les ' + w.fr[2] : vowel(w.fr[1]) ? "l'" + w.fr[1] : (w.fr[0] === 'f' ? 'la ' : 'le ') + w.fr[1];
    },
    of(id) { // du renard, de la vache, de l'éléphant, de papa (no article with family)
      const s = FR.the(id);
      return s.startsWith('le ') ? 'du ' + s.slice(3) : 'de ' + s;
    },
    col: (id, col, many) => col ? ' ' + COLORS[col].fr[(THINGS[id].fr[0] === 'f' ? 1 : 0) + (many || THINGS[id].only ? 2 : 0)] : '',
    place: z => FR.the(z.at) + (z.obj || isChar(z.at) ? '' : FR.col(z.at, z.col)),
    obj(z) {
      const t = THINGS[z.obj], many = count(z) > 1, word = many ? t.fr[2] : t.fr[1], fem = t.fr[0] === 'f';
      const def = sure(z), num = many && z.n ? NUM.fr[z.n] + ' ' : '';
      const art = def ? (many ? 'les ' + num : fem ? 'la ' : 'le ') : many ? num || 'des ' : fem ? 'une ' : 'un ';
      return art + word + FR.col(z.obj, z.col, many) + (z.of ? ' ' + FR.of(z.of) : '');
    }
  };
  const EN = {
    the: id => CHARS[id] && CHARS[id].person ? CHARS[id].en[0] : 'the ' + (CHARS[id] || THINGS[id]).en[0],
    place: z => isChar(z.at) ? EN.the(z.at) : 'the ' + (!z.obj && z.col ? COLORS[z.col].en + ' ' : '') + THINGS[z.at].en[0],
    obj(z) {
      const t = THINGS[z.obj], many = count(z) > 1, def = sure(z), pairs = z.obj === 'underpants';
      const num = z.n ? NUM.en[z.n] + ' ' : '', col = z.col ? COLORS[z.col].en + ' ' : '';
      const words = (pairs && z.n ? num + (many ? 'pairs of ' : 'pair of ') + col : num + col) + (many ? t.en[1] : t.en[0]);
      if (z.of) return EN.the(z.of) + "'s " + words;
      if (def) return 'the ' + words;
      return many || pairs || z.n ? words : (/^[aeiou]/.test(words) ? 'an ' : 'a ') + words;
    }
  };
  const NL = {
    the(id) { const w = CHARS[id] || THINGS[id]; return w.person ? w.nl[1] : w.nl[0] + ' ' + w.nl[1] },
    place: z => isChar(z.at) || z.obj || !z.col ? NL.the(z.at) : `${THINGS[z.at].nl[0]} ${COLORS[z.col].nl} ${THINGS[z.at].nl[1]}`,
    obj(z) {
      const t = THINGS[z.obj], many = count(z) > 1, def = sure(z), num = z.n ? NUM.nl[z.n] + ' ' : '';
      const art = def ? (many ? 'de ' : t.nl[0] + ' ') : many || z.n ? '' : 'een ';
      return art + num + (z.col ? COLORS[z.col].nl + ' ' : '') + (many ? t.nl[2] : t.nl[1]) + (z.of ? ' van ' + NL.the(z.of) : '');
    }
  };
  /* 'the' thing (the fox's cookies, the red tractor, the cake) or 'a' thing (a pie, green socks, three carrots) */
  function sure(z) { return !!z.of || z.act === 'steal' || z.act === 'drive' || z.act === 'eat' && !z.n && !z.col }
  const under = z => z.at === 'bed', on = z => z.at === 'toilet';
  const SAY = {
    fr: {
      steal: (z, o) => `vole ${o}`, chase: (z, o, a) => `court après ${a}`, hide: (z, o, a) => `se cache ${under(z) ? 'sous' : 'derrière'} ${a}`,
      fart: () => 'fait un gros prout', fall: (z, o, a) => `tombe dans ${a}`, step: (z, o, a) => `marche dans ${a}`,
      kiss: (z, o, a) => `embrasse ${a}`, dance: (z, o, a) => `danse avec ${a}`, eat: (z, o) => `mange ${o}`,
      jump: (z, o, a) => `saute par-dessus ${a}`, drive: (z, o) => `conduit ${o}`, sleep: (z, o, a) => `dort ${on(z) ? 'sur' : 'dans'} ${a}`,
      throw: (z, o, a) => `lance ${o} sur ${a}`, hat: (z, o) => `met ${o} sur sa tête` // sa tête for everyone: tête is feminine
    },
    en: {
      steal: (z, o) => `steals ${o}`, chase: (z, o, a) => `chases ${a}`, hide: (z, o, a) => `hides ${under(z) ? 'under' : 'behind'} ${a}`,
      fart: () => 'does a big fart', fall: (z, o, a) => `falls into ${a}`, step: (z, o, a) => `steps in ${a}`,
      kiss: (z, o, a) => `kisses ${a}`, dance: (z, o, a) => `dances with ${a}`, eat: (z, o) => `eats ${o}`,
      jump: (z, o, a) => `jumps over ${a}`, drive: (z, o) => `drives ${o}`, sleep: (z, o, a) => `sleeps ${on(z) ? 'on' : 'in'} ${a}`,
      throw: (z, o, a) => `throws ${o} at ${a}`, hat: (z, o) => `puts ${o} on ${CHARS[z.who].en[1]} head`
    },
    nl: {
      steal: (z, o) => `steelt ${o}`, chase: (z, o, a) => `zit ${a} achterna`, hide: (z, o, a) => `verstopt zich ${under(z) ? 'onder' : 'achter'} ${a}`,
      fart: () => 'laat een grote scheet', fall: (z, o, a) => `valt in ${a}`, step: (z, o, a) => `trapt in ${a}`,
      kiss: (z, o, a) => `kust ${a}`, dance: (z, o, a) => `danst met ${a}`, eat: (z, o) => `eet ${o} op`,
      jump: (z, o, a) => `springt over ${a}`, // 'met de bus rijden' is also what a passenger does
      drive: (z, o) => z.obj === 'bus' || z.obj === 'train' ? `bestuurt ${o}` : `rijdt met ${o}`,
      sleep: (z, o, a) => `slaapt ${on(z) ? 'op' : 'in'} ${a}`,
      throw: (z, o, a) => `gooit ${o} naar ${a}`, hat: (z, o) => `zet ${o} op ${CHARS[z.who].nl[2]} hoofd`
    }
  };
  const LANG = { fr: FR, en: EN, nl: NL };
  function tekst(z, lang) {
    const L = LANG[lang];
    return cap(L.the(z.who)) + ' ' + SAY[lang][z.act](z, z.obj ? L.obj(z) : '', z.at ? L.place(z) : '') + '.';
  }

  /* ---- the stories: 5 sentences that follow each other, in the order in which they come ---- */
  const S = (act, who, o) => Object.assign({ act, who }, o);
  const STORIES = [
    { id: 'koekjes', name: 'De grote koekjesroof', z: [
      S('steal', 'rabbit', { obj: 'cookie', of: 'fox' }), S('chase', 'fox', { at: 'rabbit' }), S('hide', 'rabbit', { at: 'cow' }),
      S('fart', 'cow'), S('fall', 'fox', { at: 'poop' })] },
    { id: 'scheet', name: 'Wie liet die scheet?', z: [
      S('fart', 'elephant'), S('hide', 'monkey', { at: 'bed' }), S('fall', 'chicken', { at: 'cake' }),
      S('chase', 'dad', { at: 'elephant' }), S('step', 'dad', { at: 'poop' })] },
    { id: 'feest', name: 'Het feest van de kikker', z: [
      S('dance', 'frog', { at: 'duck' }), S('kiss', 'duck', { at: 'frog' }), S('eat', 'dog', { obj: 'cake', of: 'frog' }),
      S('chase', 'frog', { at: 'dog' }), S('hide', 'dog', { at: 'elephant' })] },
    { id: 'tractor', name: 'De gestolen tractor', z: [
      S('steal', 'pig', { obj: 'tractor', col: 'red' }), S('chase', 'sheep', { at: 'pig' }), S('jump', 'pig', { at: 'cow' }),
      S('fall', 'pig', { at: 'cake' }), S('kiss', 'sheep', { at: 'pig' })] },
    { id: 'sokken', name: 'De sokken van papa', z: [
      S('steal', 'cat', { obj: 'sock', col: 'blue', of: 'dad' }), S('chase', 'dad', { at: 'cat' }), S('jump', 'cat', { at: 'bus' }),
      S('fall', 'dad', { at: 'toilet' }), S('eat', 'cow', { obj: 'sock', col: 'blue', of: 'dad' })] },
    { id: 'opa', name: 'Opa op reis', z: [
      S('drive', 'grandpa', { obj: 'car', col: 'yellow' }), S('eat', 'dog', { obj: 'underpants', of: 'grandpa' }), S('chase', 'grandpa', { at: 'dog' }),
      S('jump', 'dog', { at: 'train' }), S('sleep', 'grandpa', { at: 'boat' })] },
    { id: 'mamie', name: 'Mamie op stap', z: [
      S('drive', 'grandma', { obj: 'fireengine' }), S('dance', 'crocodile', { at: 'grandma' }), S('throw', 'grandma', { obj: 'pie', n: 3, at: 'crocodile' }),
      S('hat', 'crocodile', { obj: 'underpants', col: 'pink' }), S('sleep', 'grandma', { at: 'rocket' })] },
    { id: 'wortels', name: 'De wortels van mama', z: [
      S('steal', 'rabbit', { obj: 'carrot', n: 5, of: 'mom' }), S('throw', 'mom', { obj: 'pie', n: 2, at: 'rabbit' }), S('hat', 'rabbit', { obj: 'cake' }),
      S('dance', 'mom', { at: 'rabbit' }), S('step', 'rabbit', { at: 'poop' })] }
  ];

  /* ---- the words a child learns: the characters, the things, the actions, the colours and the numbers ---- */
  const words = z => [...new Set([z.who, z.act, z.obj, z.at, z.of, z.col, z.n && 'n' + z.n].filter(Boolean))];
  const START = ['rabbit', 'fox', 'cow', 'pig', 'cookie', 'cake', 'poop', 'steal', 'chase', 'hide', 'fart', 'fall']; // the first round, all at once
  const ALL = [...Object.keys(CHARS), ...Object.keys(THINGS), ...Object.keys(ACTS), ...Object.keys(COLORS), ...NUM.fr.slice(1).map((_, i) => 'n' + (i + 1))];
  /* the order in which new words come: what the next story needs; the colours before the first numbers */
  const ORDER = (() => {
    const of = i => STORIES[i].z.flatMap(words);
    return [...new Set([...START, ...[0, 1, 2, 3, 4, 5].flatMap(of), ...Object.keys(COLORS), ...[6, 7].flatMap(of), ...ALL])];
  })();

  /* ---- the pool of the mixed rounds ---- */
  const key = z => [z.act, z.who, z.obj, z.at, z.of, z.n, z.col].map(x => x || '').join(' ');
  const POOL = (() => {
    const out = new Map(), C = Object.keys(CHARS), COL = Object.keys(COLORS);
    const put = (act, who, o) => { const z = S(act, who, o); if (z.at !== who && z.of !== who && !(z.of && z.of === z.at)) out.set(key(z), z) };
    /* another character that a child who knows character i also knows (earlier in the order; the first four know each other) */
    const mate = (i, s) => { const l = C.slice(0, Math.max(4, i)).filter(c => c !== C[i]); return l[(i + s) % l.length] };
    const pick = (l, i) => l[i % l.length];
    const food = ['cookie', 'cake', 'pie', 'carrot'], cars = VEH.filter(v => THINGS[v].col);
    C.forEach((who, i) => {
      put('fart', who);
      ['chase', 'kiss', 'dance', 'hide'].forEach((act, k) => { put(act, who, { at: mate(i, k) }); put(act, who, { at: mate(i, k + 2) }); put(act, mate(i, k + 1), { at: who }) });
      put('jump', who, { at: mate(i, 1) }); put('jump', who, { at: pick(ACTS.jump.at, i) }); put('jump', who, { at: pick(cars, i), col: pick(COL, i) });
      put('hide', who, { at: 'bed' }); put('hide', who, { at: pick(ACTS.hide.at, i + 1) });
      ACTS.fall.at.forEach(at => put('fall', who, { at }));
      ACTS.step.at.slice(0, 2).forEach(at => put('step', who, { at })); if (i % 2) put('step', who, { at: 'pie' });
      put('sleep', who, { at: 'bed' }); put('sleep', who, { at: 'toilet' }); put('sleep', who, { at: pick(VEH, i) });
      put('steal', who, { obj: i % 2 ? 'cookie' : 'cake', of: mate(i, 0) }); put('steal', who, { obj: pick(ACTS.steal.obj, i + 2), of: mate(i, 2) });
      put('steal', who, { obj: pick(cars, i + 2), col: pick(COL, i + 3) });
      put('eat', who, { obj: pick(['cake', 'cookie', 'carrot', 'pie'], i) }); put('eat', who, { obj: pick(['sock', 'underpants', 'cookie'], i), of: mate(i, 1) });
      put('drive', who, { obj: pick(ACTS.drive.obj, i) }); put('drive', who, { obj: pick(['tractor', 'bus', 'car', 'train'], i + 1), col: pick(COL, i + 1) });
      put('throw', who, { obj: pick(ACTS.throw.obj, i), at: mate(i, 0) }); put('throw', mate(i, 2), { obj: pick(food, i + 1), at: who });
      put('hat', who, { obj: 'underpants' }); put('hat', who, { obj: i % 2 ? 'cake' : 'pie' }); put('hat', who, { obj: 'underpants', col: pick(COL, i + 2) });
    });
    /* every thing with every action that takes it, for one of the first four (a child always knows them) */
    for (const [act, a] of Object.entries(ACTS)) {
      (a.at || []).forEach((at, i) => { if (act !== 'throw') put(act, C[i % 4], { at }) });
      (a.obj || []).forEach((obj, i) => put(act, C[(i + 1) % 4], { obj, of: act === 'steal' && THINGS[obj].kind !== 'vehicle' || act === 'eat' && THINGS[obj].kind === 'clothes' ? C[i % 4] : undefined, at: act === 'throw' ? C[(i + 2) % 4] : undefined }));
    }
    /* every colour with every thing that can have it */
    COL.forEach((col, c) => {
      cars.forEach((v, i) => put(['steal', 'hide', 'jump', 'sleep'][(c + i) % 4], C[(c * 3 + i) % C.length], (c + i) % 4 ? { at: v, col } : { obj: v, col }));
      put('steal', C[c % 4], { obj: 'tractor', col }); put('steal', C[(c + 1) % 4], { obj: 'sock', col, of: C[(c + 2) % 4] });
      put('steal', C[(c + 5) % 17], { obj: 'underpants', col, of: C[(c + 9) % 17] });
      put('eat', C[(c + 3) % 17], { obj: 'sock', col }); put('eat', C[(c + 6) % 17], { obj: 'underpants', col });
      put('throw', C[(c + 7) % 17], { obj: 'sock', col, at: C[(c + 2) % 17] }); put('throw', C[(c + 12) % 17], { obj: 'underpants', col, at: C[(c + 4) % 17] });
    });
    /* the numbers: 1 (une carotte, one carrot) to 10; fewer when thrown or worn, so the picture stays clear */
    const things = ['cookie', 'carrot', 'sock', 'pie', 'cake'];
    for (let n = 1; n <= 10; n++) {
      ['cookie', 'carrot', 'pie'].forEach((obj, i) => put('eat', C[(n * 2 + i * 5) % 17], { obj, n }));
      put('eat', C[n % 4], { obj: 'cookie', n });
      if (n > 1) {
        ['cookie', 'carrot', 'sock'].forEach((obj, i) => put('steal', C[(n + i * 6) % 17], { obj, n, of: C[(n * 3 + i + 1) % 17] }));
        put('steal', C[n % 4], { obj: 'cookie', n, of: C[(n + 1) % 4] });
      }
      if (n <= 6) for (let i = 0; i < 3; i++) put('throw', C[(n * 4 + i * 7) % 17], { obj: things[(n + i * 2) % 5], n, at: C[(n * 4 + i * 7 + 3 + i) % 17] });
      if (n > 1 && n <= 4) {
        for (let i = 0; i < 4; i++) put('hat', C[(n * 5 + i * 3) % 17], { obj: 'underpants', n });
        put('steal', C[(n * 5 + 1) % 17], { obj: 'underpants', n, of: C[(n * 5 + 4) % 17] });
      }
    }
    return [...out.values()].map(z => { for (const k in z) if (z[k] === undefined) delete z[k]; return z });
  })();

  /* ---- what a child already knows: per player and per language, on this device only ----
     {r: rounds played, s: {story: round it was last played}, last: 'verhaal' | 'mix', w: {word: [box, round it is due]}}
     A word goes up a box when it was right the first time and comes back later; after a mistake it is due at once. */
  const KEY = 'klimslim-gekkezinnen', GAP = [1, 2, 4, 7, 12, 20], TOP = GAP.length - 1;
  const int = (x, max) => Number.isInteger(x) && x >= 0 && x <= max ? x : null;
  const obj = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};
  function normP(p) {
    p = obj(p);
    const r = int(p.r, 1e6) || 0, s = {}, w = {};
    for (const { id } of STORIES) { const x = int(obj(p.s)[id], r); if (x) s[id] = x }
    for (const id of ALL) { const x = obj(p.w)[id]; if (Array.isArray(x) && int(x[0], TOP) != null && int(x[1], 1e6 + 99) != null) w[id] = [x[0], Math.min(x[1], r + 30)] }
    return { r, s, last: p.last === 'verhaal' || p.last === 'mix' ? p.last : '', w };
  }
  /* the whole storage: {v: 1, taal: 'fr' | 'en', p: {<player id or '-'>: {fr, en}}} */
  function norm(o) {
    o = obj(o); const p = {};
    for (const id of Object.keys(obj(o.p)).slice(0, 40)) if (/^([a-z0-9]{1,16}|-)$/.test(id)) p[id] = { fr: normP(obj(o.p[id]).fr), en: normP(obj(o.p[id]).en) };
    return { v: 1, taal: o.taal === 'en' ? 'en' : 'fr', p };
  }
  /* ok: true (right the first time), false (a mistake), null (only seen: in the sentence, but not asked) */
  function mark(p, word, ok) {
    const w = p.w[word];
    if (ok == null) { if (!w) p.w[word] = [0, p.r + 1]; return }
    if (ok && w && w[0] && w[1] === p.r + GAP[w[0]]) return; // up one box a round at most
    const box = ok ? Math.min(TOP, w ? w[0] + 1 : 1) : 0;
    p.w[word] = [box, p.r + (ok ? GAP[box] : 1)];
  }

  /* ---- a round ---- */
  const MAXNEW = 3;
  const knows = p => new Set([...START, ...Object.keys(p.w)]);
  const fresh = (p, zs) => { const k = knows(p); return [...new Set(zs.flatMap(words))].filter(w => !k.has(w)) };
  /* the story for this round: one never played first, in order; an old one only when it has been away for a while */
  function story(p) {
    const can = STORIES.filter(s => fresh(p, s.z).length <= MAXNEW);
    return can.find(s => !p.s[s.id]) || can.filter(s => p.r + 1 - p.s[s.id] >= 6).sort((a, b) => p.s[a.id] - p.s[b.id])[0] || null;
  }
  function mix(p, rnd) {
    const k = knows(p), shaky = Object.values(p.w).filter(w => w[0] === 0).length;
    let room = shaky > 12 ? 0 : shaky > 7 ? 1 : MAXNEW; // many words that do not stick yet: first those again
    const next = new Set();
    for (const w of ORDER) {
      if (next.size >= room) break;
      if (k.has(w)) continue;
      if (POOL.some(z => { const ws = words(z); return ws.includes(w) && ws.every(x => x === w || k.has(x) || next.has(x)) })) next.add(w);
    }
    const can = POOL.filter(z => words(z).every(w => k.has(w) || next.has(w))), todo = new Set(next), used = new Set(), out = [];
    const late = w => p.w[w] ? Math.max(0, p.r + 1 - p.w[w][1] + 1) * (p.w[w][0] ? 1 : 1.6) : 0;
    const asked = z => [z.who, z.obj || z.at, z.col, z.n && 'n' + z.n].filter(Boolean);
    while (out.length < 5) {
      let best = null, top = -1e9;
      for (const z of can) {
        if (out.includes(z)) continue;
        const ws = words(z), isNew = ws.filter(w => todo.has(w)).length;
        const v = (isNew ? 24 - 4 * (isNew - 1) : 0) + asked(z).reduce((n, w) => n + (used.has(w) ? 0 : Math.min(6, late(w))), 0)
          - ws.reduce((n, w) => n + (used.has(w) ? 5 : 0), 0) - (used.has(z.act) ? 4 : 0) + rnd() * 7;
        if (v > top) { top = v; best = z }
      }
      out.push(best); for (const w of words(best)) { used.add(w); todo.delete(w) }
    }
    for (let i = 4; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j], out[i]] }
    return out;
  }
  /* -> {id: story id or 'mix', name, z: 5 sentences, ask: which of them also ask for the action} */
  function ronde(p, rnd = Math.random) {
    const s = p.last === 'verhaal' ? null : story(p);
    const z = s ? s.z : mix(p, rnd), ask = new Set();
    /* about 1 in 4 sentences: always the fart (there is nothing else to ask), else one, a new action first */
    z.forEach((x, i) => { if (x.act === 'fart') ask.add(i) });
    const rest = z.map((_, i) => i).filter(i => !ask.has(i)), isNew = i => fresh(p, [z[i]]).includes(z[i].act);
    if (!ask.size || rnd() < .3) { const l = rest.filter(isNew); ask.add((l.length ? l : rest)[Math.floor(rnd() * (l.length || rest.length))]) }
    return { id: s ? s.id : 'mix', name: s ? s.name : 'Gekke mix', z, ask: [...ask] };
  }
  /* the round is played to the end */
  function klaar(p, id) { p.r++; p.last = id === 'mix' ? 'mix' : 'verhaal'; if (id !== 'mix') p.s[id] = p.r }

  /* ---- the questions of one sentence ----
     [{slot, right, opts, word}]: slot 'who', 'obj', 'at', 'of' or 'act'; right and opts are pictures:
     {id} (a character, or a thing with n and col) or {z} (a small scene, for the action).
     The other pictures are words the child knows, and never something that would be right too: a character that is also in the
     sentence is left out, and so is a second thing with the same Dutch name (gâteau and tarte are both 'taart'). */
  const shuffle = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
  const NEAR = [['red', 'orange'], ['red', 'pink'], ['yellow', 'orange']]; // too much alike for one question
  const near = (a, b) => NEAR.some(p => p.includes(a) && p.includes(b));
  const optKey = o => o.z ? key(o.z) : [o.id, o.n || 1, o.col || ''].join(' ');
  function vragen(z, p, act, rnd = Math.random) {
    const k = knows(p), isNew = w => !p.w[w], size = w => isNew(w) || p.r < 3 ? 3 : 4, q = [];
    for (const w of words(z)) k.add(w);
    const chars = (right, slot, not) => {
      const l = shuffle(Object.keys(CHARS).filter(c => k.has(c) && c !== right && !not.includes(c) && !(isNew(c) && !START.includes(c))), rnd);
      q.push(make(slot, { id: right }, l.map(id => ({ id })), size(right)));
    };
    const make = (slot, right, wrong, n) => ({ slot, right, opts: shuffle([right, ...wrong.slice(0, n - 1)], rnd) });
    const things = slot => {
      const id = z[slot], t = THINGS[id], a = ACTS[z.act], col = z.col, n = slot === 'obj' ? count(z) : 1, wrong = [];
      const add = o => { if (!wrong.some(x => optKey(x) === optKey(o))) wrong.push(o) };
      const pic = (id, o) => { const x = { id }; if (o.n > 1) x.n = o.n; if (o.col) x.col = o.col; return x };
      if (z.n) { // 2 or 4 socks next to 3: the numbers around it that the child knows
        const l = [1, -1, 2, -2, 3, -3].map(d => z.n + d).filter(m => m > 0 && m <= 10 && k.has('n' + m));
        shuffle(l.slice(0, 3), rnd).slice(0, 2).forEach(m => add(pic(id, { n: m })));
      }
      if (col) shuffle(Object.keys(COLORS), rnd).filter(c => c !== col && k.has(c) && !near(c, col)).slice(0, 3).reduce((l, c) => l.some(x => near(x, c)) ? l : [...l, c], []).slice(0, 2).forEach(c => add(pic(id, { n, col: c })));
      const other = Object.keys(THINGS).filter(x => x !== id && k.has(x) && !(isNew(x) && !START.includes(x)) && THINGS[x].nl[1] !== t.nl[1] && !(col && t.kind === 'vehicle' && x === 'fireengine'));
      const fits = x => (a[slot] || []).includes(x) ? 0 : 2, kin = x => THINGS[x].kind === t.kind ? 0 : 1;
      const seen = new Set([t.nl[1]]);
      shuffle(other, rnd).sort((x, y) => fits(x) + kin(x) - fits(y) - kin(y)).forEach(x => {
        if (seen.has(THINGS[x].nl[1])) return; seen.add(THINGS[x].nl[1]);
        const o = THINGS[x], c = slot === 'obj' && o.fr[2] && !o.only ? (z.n || (n > 1 && o.many ? o.many : 1)) : 1;
        add(pic(x, { n: c, col: col && o.col ? col : '' }));
      });
      q.push(make(slot, pic(id, { n, col }), wrong, size(z.n && isNew('n' + z.n) ? 'n' + z.n : col && isNew(col) ? col : id)));
    };
    const all = ['who', 'at', 'of'].map(s => z[s]).filter(c => c && isChar(c));
    chars(z.who, 'who', all);
    /* one more: the thing, or the other character; a new word first */
    const slots = ['obj', 'at', 'of'].filter(s => z[s]);
    if (slots.length) {
      let s = slots.find(s => isNew(z[s])) || (z.n || z.col ? slots[0] : slots[rnd() < .65 ? 0 : slots.length - 1]);
      if (isChar(z[s])) chars(z[s], s, all); else things(s);
    }
    if (act) q.push(make('act', { z }, others(z, k, rnd).map(z => ({ z })), 4));
    return q;
  }
  /* the same character doing something else, with the same things where that is possible */
  function others(z, k, rnd) {
    const chars = Object.keys(CHARS).filter(c => k.has(c) && c !== z.who), mate = [z.at, z.of].find(c => c && isChar(c)) || shuffle(chars, rnd)[0];
    const out = [];
    for (const act of shuffle(Object.keys(ACTS), rnd)) {
      if (act === z.act || !k.has(act) || [act, z.act].every(a => a === 'fall' || a === 'step')) continue; // falling in and stepping in look alike
      if (out.some(o => o.act === 'fall' || o.act === 'step') && (act === 'fall' || act === 'step')) continue;
      const a = ACTS[act], o = { act, who: z.who }, thing = l => l.includes(z.obj) ? z.obj : l.includes(z.at) ? z.at : l.find(x => k.has(x));
      if (a.obj) { if (!(o.obj = thing(a.obj))) continue; if (o.obj === z.obj || o.obj === z.at) { if (z.col) o.col = z.col } }
      if (a.char) o.at = mate; else if (a.at && !(o.at = thing(a.at))) continue;
      if (act === 'steal' && THINGS[o.obj].kind !== 'vehicle') o.of = mate;
      if (act === 'eat' && THINGS[o.obj].kind === 'clothes' && !o.col) o.of = mate;
      if (act === 'throw' || act === 'hat') delete o.of;
      out.push(o);
    }
    return out;
  }
  /* which words an answer says something about: the wrong picture tells which word was not heard */
  function geleerd(z, q, wrong) {
    if (q.slot === 'act') return { [z.act]: !wrong.length };
    const r = q.right, out = { [r.id]: !wrong.some(o => o.id !== r.id) };
    if (q.slot === 'obj' && z.n) out['n' + z.n] = !wrong.some(o => o.id === r.id && (o.n || 1) !== z.n);
    if (z.col && r.col) out[z.col] = !wrong.some(o => o.id === r.id && o.col !== z.col);
    return out;
  }

  const api = { CHARS, THINGS, COLORS, NUM, ACTS, STORIES, POOL, START, ORDER, ALL, KEY, tekst, count, words, key, optKey, isChar, norm, normP, mark, fresh, ronde, klaar, vragen, geleerd };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else window.Gekke = api;
})();
