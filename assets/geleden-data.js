/* Hoe lang geleden?: the events, the comparisons, the rounds, the choices and the time line. No DOM: tests/geleden.test.js runs this in node.
   An event keeps a year (history; before our era negative: 57 v.Chr. = -57) or the years ago (`ago`, the deep past), so 'geleden' stays right:
   the years are counted from today. The line always uses the real number of years, the child sees a round one (nice); `toon` is a round number
   of its own, where the real one is only known about ('ongeveer'). src: where the date was checked (December 2026).
   The line is honest: everything on it is years / span (deel). It is never squeezed: a longer time gets a longer line (STEPS), on which the
   line before is a small piece at 'nu' (lijn).
   Kept per player ('-' without a name) in localStorage KEY = {v, p:{<player>: {seen, vs, n}}}: the events and comparisons played since the
   pool was last used up, and how many right in a row. */
(() => {
  const KEY = 'klimslim-geleden', N = 5, HARD = 3, MAX = 14e9;
  const M = 1e6, G = 1e9;
  const EVENTS = [
    { id: 'iphone', name: 'De eerste iPhone', year: 2007, src: 'https://computerhistory.org/blog/happy-birthday-iphone/' },
    { id: 'website', name: 'De eerste website', year: 1991, src: 'https://home.cern/science/computing/the-birth-of-the-web/short-history-web/' }, // at CERN end of 1990, for everyone in 1991
    { id: 'maan', name: 'De eerste mens op de maan', year: 1969, src: 'https://www.nasa.gov/mission/apollo-11/' },
    { id: 'ruimte', name: 'De eerste mens in de ruimte', year: 1961, src: 'https://www.nasa.gov/history/the-human-desire-for-exploration-leads-to-discovery/' },
    { id: 'blokje', name: 'Het legoblokje', year: 1958, src: 'https://lego.com/en-gb/history/articles/d-the-stud-and-tube-principle' },
    { id: 'satelliet', name: 'De eerste satelliet', year: 1957, src: 'https://www.nasa.gov/history/60-years-ago-the-space-age-began' },
    { id: 'antwerpen', name: 'De Olympische Spelen in Antwerpen', year: 1920, src: 'https://olympics.com/ioc/news/antwerp-1920-olympic-games-facts-and-figures' },
    { id: 'vliegtuig', name: 'Het eerste vliegtuig', year: 1903, src: 'https://airandspace.si.edu/stories/editorial/wright-brothers-made-history-kitty-hawk' },
    { id: 'teddybeer', name: 'De eerste teddybeer', year: 1902, src: 'https://www.nps.gov/thrb/learn/historyculture/storyofteddybear.htm' },
    { id: 'film', name: 'De eerste film voor publiek', year: 1895, src: 'https://www.nationalgeographic.com/history/history-magazine/article/creation-of-the-motion-picture-lumiere-brothers' },
    { id: 'eiffeltoren', name: 'De Eiffeltoren is klaar', year: 1889, src: 'https://www.toureiffel.paris/en/the-monument/history' },
    { id: 'auto', name: 'De eerste auto', year: 1886, src: 'https://group.mercedes-benz.com/company/tradition/company-history/1885-1886.html' },
    { id: 'telefoon', name: 'De eerste telefoon', year: 1876, src: 'https://www.loc.gov/collections/alexander-graham-bell-papers/articles-and-essays/collection-highlights/' },
    { id: 'voetbal', name: 'De eerste voetbalregels', year: 1863, src: 'https://theifab.com/background' },
    { id: 'trein', name: 'De eerste trein in België', year: 1835, src: 'https://www.canonvanvlaanderen.be/en/events/the-first-train-journey' },
    { id: 'belgie', name: 'België wordt een land', year: 1830, src: 'https://www.dekamer.be/kvvcr/pdf_sections/pri/fiche/en_01_00.pdf' },
    { id: 'fiets', name: 'De eerste fiets', year: 1817, src: 'https://www.dpma.de/english/our_office/publications/news/milestones/200jahrepatentfuerdasur-fahrrad/index.html' },
    { id: 'ballon', name: 'De eerste mensen in een luchtballon', year: 1783, src: 'https://en.chateauversailles.fr/discover/history/key-dates/first-hot-air-balloon-flight' },
    { id: 'galilei', name: 'Galilei bekijkt de maan door een telescoop', year: 1609, src: 'https://www.loc.gov/collections/finding-our-place-in-the-cosmos-with-carl-sagan/articles-and-essays/modeling-the-cosmos/galileo-and-the-telescope/' },
    { id: 'kathedraal', name: 'De kathedraal van Antwerpen is klaar', year: 1521, src: 'https://aviewoncities.com/antwerp/cathedral-of-our-lady' },
    { id: 'columbus', name: 'Columbus vaart naar Amerika', year: 1492, src: 'https://loc.gov/exhibits/1492/about.html' },
    { id: 'boek', name: 'Gutenberg drukt een boek', year: 1455, src: 'https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html' },
    { id: 'gravensteen', name: 'Het Gravensteen in Gent', year: 1180, src: 'https://historischehuizen.stad.gent/en/castle-counts/history-and-stories' },
    { id: 'vikingen', name: 'De Vikingen varen naar Amerika', year: 1021, src: 'https://www.rug.nl/news/2021/10/europeans-in-the-americas-1000-years-ago' },
    { id: 'colosseum', name: 'Het Colosseum in Rome is klaar', year: 80, src: 'https://www.turismoroma.it/en/node/1155' },
    { id: 'cleopatra', name: 'Cleopatra wordt koningin van Egypte', year: -51, src: 'https://www.nationalgeographic.com/history/article/cleopatra-egypt-pharaoh-life-history' },
    { id: 'caesar', name: 'Julius Caesar komt naar hier', year: -57, src: 'https://www.worldhistory.org/image/240/caesars-campaign-against-the-belgae/' },
    { id: 'kleileger', name: 'Het leger van klei in China', year: -210, src: 'https://www.nationalgeographic.com/travel/world-heritage/article/mausoleum-first-qin-emperor' },
    { id: 'spelen', name: 'De eerste Olympische Spelen', year: -776, src: 'https://www.worldhistory.org/Olympic_Games/' },
    { id: 'toetanchamon', name: 'Farao Toetanchamon', year: -1330, src: 'https://www.metmuseum.org/en/perspectives/tutankhamuns-world' },
    { id: 'mammoet', name: 'De laatste mammoeten', ago: 4000, src: 'https://www.helsinki.fi/en/luomus/news/last-mammoths-died-remote-island' },
    { id: 'stonehenge', name: 'De grote stenen van Stonehenge', year: -2500, toon: 4500, src: 'https://www.english-heritage.org.uk/visit/places/stonehenge/history' },
    { id: 'piramide', name: 'De grote piramide', year: -2550, toon: 4500, src: 'https://www.nationalgeographic.com/history/article/giza-pyramids' },
    { id: 'schrift', name: 'Het eerste schrift', year: -3000, toon: 5000, src: 'https://smarthistory.org/cuneiform' },
    { id: 'wiel', name: 'Het oudste houten wiel', ago: 5200, src: 'https://ljubljana.si/en/news/the-wheel-5200-years' },
    { id: 'ijstijd', name: 'Het einde van de ijstijd', ago: 11700, toon: 12000, src: 'https://nbi.ku.dk/english/sciencexplorer/earth_and_climate/golden_spike/determination_of_end_of_ice_age/' },
    { id: 'hond', name: 'De eerste honden', ago: 15800, toon: 16000, src: 'https://www.ucl.ac.uk/social-historical-sciences/news/2026/mar/humans-kept-dogs-5000-years-earlier-thought' },
    { id: 'grot', name: 'Tekeningen in een grot', ago: 36000, src: 'https://archeologie.culture.gouv.fr/en/chauvet-cave' },
    { id: 'mens', name: 'De eerste mensen zoals wij', ago: 300000, src: 'https://humanorigins.si.edu/research/whats-hot-human-origins/our-species-arose-least-300000-years-ago' },
    { id: 'vuur', name: 'Oermensen gebruiken vuur', ago: 1 * M, src: 'https://utoronto.ca/news/humans-used-fire-million-years-ago' },
    { id: 'lucy', name: 'Lucy, een aapmens die rechtop loopt', ago: 3.2 * M, src: 'https://www.nhm.ac.uk/discover/australopithecus-afarensis-lucy-species.html' },
    { id: 'walvis', name: 'Een walvis met poten', ago: 50 * M, src: 'https://www.amnh.org/explore/news-blogs/first-whale-pakicetus' },
    { id: 'meteoriet', name: 'Een meteoriet: het einde van de dino’s', ago: 66 * M, src: 'https://www.nhm.ac.uk/discover/dinosaur-extinction.html' },
    { id: 'trex', name: 'De T. rex', ago: 67 * M, src: 'https://www.smithsonianmag.com/science-nature/on-dinosaur-time-65556840/' },
    { id: 'iguanodon', name: 'De iguanodons van Bernissart', ago: 125 * M, src: 'https://belspo.be/Belspo/brain2-be/projects/Iguanodon2_F.pdf' },
    { id: 'oervogel', name: 'De oervogel', ago: 150 * M, src: 'https://www.nhm.ac.uk/discover/what-were-the-first-birds-like.html' },
    { id: 'stegosaurus', name: 'De Stegosaurus', ago: 150 * M, src: 'https://www.smithsonianmag.com/science-nature/on-dinosaur-time-65556840/' },
    { id: 'dinos', name: 'De eerste dino’s', ago: 230 * M, src: 'https://nhm.ac.uk/discover/where-did-dinosaurs-come-from.html' },
    { id: 'pootvis', name: 'Een vis met pootjes', ago: 375 * M, src: 'https://news.uchicago.edu/story/discovery-new-fossils-reveals-key-link-evolution-hind-limbs' },
    { id: 'trilobiet', name: 'De eerste trilobieten', ago: 520 * M, src: 'https://www.nhm.ac.uk/discover/how-trilobites-conquered-prehistoric-oceans.html' },
    { id: 'zuurstof', name: 'Zuurstof in de lucht', ago: 2.4 * G, src: 'https://www.geol.umd.edu/~tholtz/G331/lectures/331arche.html' },
    { id: 'leven', name: 'Het eerste leven', ago: 3.5 * G, src: 'https://ocean.si.edu/slideshow/ocean-throughout-geologic-time-image-gallery' },
    { id: 'maanrond', name: 'De maan ontstaat', ago: 4.5 * G, src: 'https://science.nasa.gov/moon/formation/' },
    { id: 'aarde', name: 'De aarde ontstaat', ago: 4.5 * G, src: 'https://pubs.usgs.gov/gip/geotime/age.html' },
    { id: 'oerknal', name: 'De oerknal: het begin van alles', ago: 13.8 * G, toon: 14 * G, src: 'https://science.nasa.gov/exoplanets/what-is-the-universe/' }
  ];
  const BY = Object.fromEntries(EVENTS.map(e => [e.id, e])), NU = { id: 'nu', name: 'wij, nu', ago: 0 };

  /* Wie zit dichter? Three pictures (oldest first), the two gaps between them, one clearly longer. opts: what the child chooses from,
     right: which of them. T. rex is always the first one a player gets. zeg: the sentence with the answer */
  const CMP = [
    { id: 'trex', pic: 'trex', q: 'De T. rex: dichter bij ons of bij de Stegosaurus?', on: ['stegosaurus', 'trex', 'nu'], opts: [['nu', 'bij ons'], ['stegosaurus', 'bij de Stegosaurus']], right: 0, zeg: 'De T. rex zit dichter bij ons!' },
    { id: 'cleopatra', pic: 'cleopatra', q: 'Cleopatra: dichter bij de maanlanding of bij de grote piramide?', on: ['piramide', 'cleopatra', 'maan'], opts: [['piramide', 'bij de piramide'], ['maan', 'bij de maanlanding']], right: 1, zeg: 'Cleopatra zit dichter bij de maanlanding!' },
    { id: 'mammoet', pic: 'mammoet', q: 'Leefden er nog mammoeten toen de grote piramide gebouwd werd?', on: ['piramide', 'mammoet', 'nu'], opts: [['', 'Ja'], ['', 'Nee']], right: 0, zeg: 'Ja! Heel ver in het noorden leefden er nog.' },
    { id: 'vliegtuig', pic: 'vliegtuig', q: 'Het eerste vliegtuig: dichter bij de eerste luchtballon of bij de maanlanding?', on: ['ballon', 'vliegtuig', 'maan'], opts: [['ballon', 'bij de luchtballon'], ['maan', 'bij de maanlanding']], right: 1, zeg: 'Van het vliegtuig naar de maan: maar 66 jaar!' },
    { id: 'gravensteen', pic: 'gravensteen', q: 'Het Gravensteen: dichter bij ons of bij Julius Caesar?', on: ['caesar', 'gravensteen', 'nu'], opts: [['caesar', 'bij Julius Caesar'], ['nu', 'bij ons']], right: 1, zeg: 'Het Gravensteen zit dichter bij ons!' },
    { id: 'toetanchamon', pic: 'toetanchamon', q: 'Farao Toetanchamon: dichter bij de grote piramide of bij ons?', on: ['piramide', 'toetanchamon', 'nu'], opts: [['nu', 'bij ons'], ['piramide', 'bij de piramide']], right: 1, zeg: 'Toetanchamon zit dichter bij de piramide!' }
  ];

  /* --- years --- */
  const thisYear = () => new Date().getFullYear();
  /* how many years ago; there is no year 0 */
  const jaren = (e, now = thisYear()) => e.ago != null ? e.ago : now - e.year - (e.year < 0 ? 1 : 0);
  /* a round number for a child: 1 digit when that is close enough, else 2, under 100 by fives (57 -> 60, 123 -> 120, 2024 -> 2000) */
  function nice(n) {
    if (n < 10) return Math.max(1, Math.round(n));
    const p = 10 ** Math.floor(Math.log10(n) + 1e-9), a = Math.round(n / p) * p;
    return Math.abs(a - n) / n <= .075 ? a : n < 100 ? Math.round(n / 5) * 5 : Math.round(n / p * 10) * p / 10;
  }
  const rond = (e, now) => e.toon || (e.ago != null ? e.ago : nice(jaren(e, now)));
  const NB = '\u00a0';
  /* [number, word]: ['66', 'miljoen jaar'], ['6 000', 'jaar'] */
  function delen(n) {
    for (const [v, w] of [[G, 'miljard jaar'], [M, 'miljoen jaar']]) if (n >= v) return [String(Math.round(n / v * 100) / 100).replace('.', ','), w.replace(' ', NB)];
    return [String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, NB), 'jaar'];
  }
  const tekst = n => delen(n).join(NB);

  /* --- the line --- */
  const STEPS = [100, 1000, 1e4, 1 * M, 100 * M, 1 * G, MAX];
  /* the lines to show for something this long ago: from the short one until it fits; longer ones add nothing */
  const stappen = age => STEPS.slice(0, STEPS.findIndex(s => s >= age) + 1);
  /* where a moment is: the part of the line between it and 'nu' */
  const deel = (age, span) => age / span;
  /* the coloured pieces of a line of `span` years that is w long and ends (nu) at x1, the longest first: each earlier line is still there, to scale */
  const lijn = (span, w, x1) => STEPS.map((s, k) => ({ k, s })).filter(p => p.s < span * (1 - 1e-9)).concat({ k: STEPS.findIndex(s => s >= span * (1 - 1e-9)), s: span })
    .reverse().map(p => ({ k: p.k, s: p.s, w: w * deel(p.s, span), x: x1 - w * deel(p.s, span) }));
  /* the span halfway a zoom (0..1): the same speed at every size */
  const tussen = (a, b, t) => a * (b / a) ** t;
  /* a comparison: the years of its three, the two gaps (oldest first) and which is the longest */
  function kloof(c, now) {
    const ages = c.on.map(id => id === 'nu' ? 0 : jaren(BY[id], now)), gaps = [ages[0] - ages[1], ages[1] - ages[2]];
    return { ages, gaps, span: ages[0] * 1.04, lang: gaps[0] > gaps[1] ? 0 : 1 };
  }

  const kloofTekst = n => tekst(n < 100 || n >= M ? n : nice(n)); // 66 jaar, 2 000 jaar, 83 miljoen jaar

  /* --- the choices --- */
  const pick = (a, rnd) => a[Math.min(a.length - 1, Math.floor(rnd() * a.length))];
  /* three round numbers, smallest first, one of them right. Easy: each 10 times the one before. Hard: about 2 or 3 times */
  function keuzes(e, hard, rnd = Math.random, now) {
    const v = rond(e, now), sets = [];
    for (const f of hard ? [2, 2.5, 3] : [10]) for (const at of [0, 1, 2]) {
      const o = [0, 1, 2].map(i => i === at ? v : hard ? nice(v * f ** (i - at)) : v * 10 ** (i - at));
      const ok = o.every(n => n >= 2 && n <= MAX && Number.isInteger(n)) && [o[1] / o[0], o[2] / o[1]].every(r => hard ? r >= 1.9 && r <= 3.2 : Math.abs(r - 10) < 1e-6);
      if (ok) sets.push(o);
    }
    const o = pick(sets, rnd);
    return { opts: o, right: o.indexOf(v) };
  }

  /* --- what a player played --- */
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const list = (x, ok) => Array.isArray(x) ? [...new Set(x)].filter(id => ok.some(o => o.id === id)) : [];
  function normP(p) {
    p = obj(p);
    return { seen: list(p.seen, EVENTS), vs: list(p.vs, CMP), n: Number.isInteger(p.n) && p.n > 0 ? Math.min(p.n, 999) : 0 };
  }
  function norm(o) {
    o = obj(o); const p = {};
    for (const id of Object.keys(obj(o.p)).slice(0, 40)) if (/^([a-z0-9]{1,16}|-)$/.test(id)) p[id] = normP(o.p[id]);
    return { v: 1, p };
  }
  const moeilijk = p => p.n >= HARD;
  /* an event was answered: right the first time or not. When all are used up they all come back, but not at once the ones just played (keep) */
  function klaar(p, id, ok, keep = []) {
    if (!p.seen.includes(id)) p.seen.push(id);
    if (p.seen.length >= EVENTS.length) p.seen = keep.filter(k => BY[k]);
    p.n = ok ? p.n + 1 : 0;
  }
  function vergeleken(p, id) {
    if (!p.vs.includes(id)) p.vs.push(id);
    if (p.vs.length >= CMP.length) p.vs = [id];
  }
  const ERA = e => { const a = e.ago != null ? e.ago : 2026 - e.year; return a < 300 ? 0 : a < 6000 ? 1 : a < 1e7 ? 2 : 3 };
  /* a round: 4 events this player did not see yet, from as many different times as possible, with one comparison in the middle */
  function ronde(p, rnd = Math.random) {
    const cmp = !p.vs.length ? CMP[0] : pick(CMP.filter(c => !p.vs.includes(c.id)), rnd);
    const fresh = EVENTS.filter(e => !p.seen.includes(e.id)), out = [];
    const from = a => { const e = pick(a, rnd); out.push(e); };
    while (out.length < N - 1) {
      let a = fresh.filter(e => !out.includes(e));
      if (!a.length) a = EVENTS.filter(e => !out.includes(e)); // the pool is used up in this round
      const not = a.filter(e => !cmp.on.includes(e.id)); if (not.length) a = not; // its picture is the question already
      const era = a.filter(e => !out.some(o => ERA(o) === ERA(e))); from(era.length ? era : a);
    }
    const q = out.map(e => ({ e })); q.splice(2, 0, { cmp });
    return q;
  }

  const api = { KEY, N, HARD, MAX, EVENTS, BY, NU, CMP, STEPS, jaren, nice, rond, delen, tekst, stappen, deel, lijn, tussen, kloof, kloofTekst, keuzes, normP, norm, moeilijk, klaar, vergeleken, ronde };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.Geleden = api;
})();
