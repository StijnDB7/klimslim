/* The picture of the game Ontelbaar (ontelbaar.html): the growing pile, the rabbit that gets buried, and the row of wortels into space.
   OntelbaarPrent.create(host) -> {zet(g, move), zeg(text), mor()}
     zet(g, move)   shows game g (assets/ontelbaar-data.js); move: with the falling, the snap and the zoom (left out: at once, e.g. after a reload)
     zeg(text)      what the rabbit says ('' = nothing); mor() a small hop, for something that has no picture
   Part 1. One world per unit u: up to 9 things of that unit in the places they will have inside the next unit (PLEK), and a camera that
   keeps them in view. At the 10th the next unit is drawn around them: the new world starts with the camera where the old things were, so the
   view zooms out and the old pile is really inside the new thing. A thing is drawn with its 10 things of the unit below (def oD<u>), and
   those as one small drawing each (def oM<u>), so never more than 9 x 10 at once. A yellow ring (in screen pixels, so it never gets too small) shows one old unit.
   Part 2. The row always starts at the earth and always fills the width; every zero makes it 10 times as long, so the row of before shrinks
   to the first tenth (with the glow). Things in space stand at their real distance on that row; past everything we can see come silly ones.
   Everything runs from one requestAnimationFrame loop that stops when nothing moves; the endless little moves are CSS, so reward.js lets them rest.
   The play wortels are purple with eyes: they are not the orange wortels of the counter. Needs reward.js, rabbit.js (the rabbit) and ontelbaar-data.js. */
window.OntelbaarPrent = (() => {
  const O = window.Ontelbaar;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (naam, attrs, html) => { const e = document.createElementNS(NS, naam); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e };
  const f1 = n => n.toFixed(1), f3 = n => n.toFixed(4);

  /* ---- the units, each in its own little space: x around 0, standing on y = 0 ----
     w, h: its size. rijen: how its 10 things lie (the bottom row first), lap: how much of a thing's height the next row is higher.
     bak: [x, y, scale] of those things inside it. achter / voor: the drawing behind and in front of them. kleur: as a block in a small drawing */
  const PAARS = '#b24be0', PAARSD = '#8a2fb8', GROEN = '#3fae3a';
  const wiel = (x, r) => `<circle cx="${x}" cy="${-r}" r="${r}" fill="#2b3340"/><circle cx="${x}" cy="${-r}" r="${r * .45}" fill="#c9d2dc"/>`;
  const golf = 'fill="none" stroke="#fff" stroke-opacity=".55"';
  const U = [
    { w: 12, h: 34, kleur: PAARS },
    { w: 54, h: 45, kleur: PAARS, rijen: [5, 5], lap: .3, stap: .82, bak: [0, 0, 1],
      voor: '<path d="M-25,-15 Q0,-9 25,-15 L25,-9 Q0,-3 -25,-9Z" fill="#ff5a7a"/><path d="M0,-10 q-12,-9 -11,1 q1,7 11,-1 q12,-9 11,1 q-1,7 -11,-1" fill="#ff8fa6" stroke="#d93a5c" stroke-width="1"/>' },
    { w: 104, h: 48, kleur: '#c98d4e', rijen: [4, 3, 3], lap: .42, bak: [0, -5, .45],
      achter: '<rect x="-50" y="-30" width="100" height="28" fill="#7a4e2d"/>',
      voor: '<g fill="#d59a5a" stroke="#8a5a35" stroke-width="1.6"><rect x="-52" y="-11" width="104" height="11" rx="2"/><rect x="-52" y="-23" width="104" height="10" rx="2"/></g><g fill="#8a5a35"><rect x="-46" y="-26" width="6" height="26" rx="1"/><rect x="40" y="-26" width="6" height="26" rx="1"/></g>' },
    { w: 116, h: 74, kleur: '#e8483b', rijen: [3, 3, 2, 2], lap: .84, bak: [0, -19, .3],
      achter: '<path d="M50,-20 L64,-34" stroke="#8a5a35" stroke-width="4" stroke-linecap="round"/><path d="M-50,-20 V-44 M50,-20 V-44" stroke="#b5332a" stroke-width="4" stroke-linecap="round"/>',
      voor: '<rect x="-54" y="-20" width="108" height="8" rx="3" fill="#e8483b" stroke="#b5332a" stroke-width="1.5"/>' + wiel(-32, 11) + wiel(32, 11) },
    { w: 124, h: 66, kleur: '#2d9fe0', rijen: [4, 3, 3], lap: 1, bak: [-14, -13, .176],
      achter: '<path d="M-60,-10 V-58 Q-60,-64 -54,-64 H28 Q34,-64 37,-58 L46,-36 L58,-31 Q62,-29 62,-24 V-10Z" fill="#2d9fe0" stroke="#1b6fa6" stroke-width="2"/><rect x="-55" y="-59" width="82" height="48" rx="4" fill="#fff6df"/>',
      voor: '<path d="M32,-56 L41,-36 H32Z" fill="#d6f0ff" stroke="#1b6fa6" stroke-width="1.5"/><path d="M-60,-13 H62 V-8 H-60Z" fill="#1b6fa6"/><circle cx="59" cy="-20" r="3" fill="#ffe066"/>' + wiel(-34, 10) + wiel(38, 10) },
    { w: 156, h: 66, kleur: '#22a05a', rijen: [4, 3, 3], lap: .95, bak: [-20, -15, .21],
      achter: '<rect x="-77" y="-62" width="114" height="49" rx="4" fill="#fff6df" stroke="#157a3b" stroke-width="3"/>',
      voor: '<path d="M42,-10 V-54 Q42,-58 46,-58 H60 Q65,-58 67,-53 L73,-36 Q76,-34 76,-30 V-10Z" fill="#22a05a" stroke="#157a3b" stroke-width="2"/><path d="M50,-52 H60 L66,-36 H50Z" fill="#d6f0ff"/><rect x="-78" y="-15" width="154" height="6" rx="2" fill="#4a5564"/>' + wiel(-62, 9) + wiel(-40, 9) + wiel(20, 9) + wiel(58, 9) },
    { w: 262, h: 62, kleur: '#e58a1f', rijen: [5, 5], lap: .98, bak: [-27, -12, .235],
      achter: '<g stroke="#8a4f12" stroke-width="2.4">' + [-131, -89.5, -48, -6.5, 35].map(x => `<path d="M${x},-12 V-46 M${x + 40},-12 V-46" /><path d="M${x},-27.5 H${x + 40}" stroke-width="1.6"/>`).join('') + '</g>',
      voor: '<rect x="-132" y="-13" width="208" height="5" fill="#8a4f12"/><path d="M82,-8 V-54 H100 V-36 H122 Q131,-36 131,-26 V-8Z" fill="#e8483b" stroke="#a52a20" stroke-width="2"/><rect x="86" y="-49" width="10" height="11" fill="#d6f0ff"/><path d="M112,-36 V-50 H122 V-36Z" fill="#2b3340"/><rect x="80" y="-56" width="22" height="4" rx="2" fill="#a52a20"/>' +
        [-122, -100, -80, -58, -39, -17, 3, 25, 44, 66, 92, 110, 124].map(x => wiel(x, 5.5)).join('') },
    { w: 176, h: 104, kleur: '#2f63d6', rijen: [2, 2, 2, 2, 2], lap: 1, bak: [-14, -29, .225],
      achter: '<rect x="60" y="-74" width="22" height="46" fill="#fff" stroke="#9aa8b8" stroke-width="1.5"/><path d="M64,-68 H78 M64,-58 H78" stroke="#2f63d6" stroke-width="5"/><path d="M66,-74 V-94 H77 V-74Z" fill="#e8483b"/><rect x="66" y="-89" width="11" height="4" fill="#fff"/>',
      voor: '<path d="M-88,-34 H88 Q86,-8 72,0 H-66 Q-82,-10 -88,-34Z" fill="#2f63d6" stroke="#1d3f94" stroke-width="2"/><path d="M-85,-24 H86" stroke="#fff" stroke-width="3"/>' },
    { w: 220, h: 118, kleur: '#d8413a', rijen: [4, 3, 3], lap: .74, bak: [-16, -36, .235],
      achter: '<rect x="74" y="-92" width="28" height="58" fill="#fff" stroke="#9aa8b8" stroke-width="1.5"/><path d="M78,-85 H98 M78,-74 H98 M78,-63 H98" stroke="#3a4a5e" stroke-width="5"/><path d="M80,-92 V-116 H95 V-92Z" fill="#ffb020"/><rect x="80" y="-110" width="15" height="5" fill="#2b3340"/>',
      voor: '<path d="M-110,-46 L-92,-39 H110 Q108,-10 94,0 H-82 Q-100,-12 -110,-46Z" fill="#d8413a" stroke="#8f241f" stroke-width="2.5"/><path d="M-101,-22 H107" stroke="#fff" stroke-width="4"/><circle cx="-88" cy="-30" r="3.5" fill="#fff"/>' },
    { w: 280, h: 160, kleur: '#4b2f8f', rijen: [4, 3, 3], lap: .72, bak: [-20, -50, .245],
      achter: '<rect x="92" y="-120" width="40" height="70" fill="#fff" stroke="#9aa8b8" stroke-width="2"/><path d="M97,-112 H127 M97,-98 H127 M97,-84 H127 M97,-70 H127" stroke="#3a4a5e" stroke-width="6"/><g fill="#ffb020"><path d="M96,-120 V-150 H109 V-120Z"/><path d="M115,-120 V-156 H128 V-120Z"/></g><path d="M96,-141 H109 M115,-146 H128" stroke="#2b3340" stroke-width="6"/><path d="M-128,-60 V-118" stroke="#8a5a35" stroke-width="3"/><path d="M-127,-117 L-102,-109 L-127,-100Z" fill="#e8483b"/>',
      voor: '<path d="M-140,-64 L-118,-53 H140 Q138,-16 120,0 H-104 Q-128,-16 -140,-64Z" fill="#4b2f8f" stroke="#2d1a5e" stroke-width="3"/><path d="M-130,-34 H136" stroke="#ffd23f" stroke-width="5"/><g fill="#d6f0ff" stroke="#2d1a5e" stroke-width="1.5">' + [-96, -70, -44, -18, 8, 34, 60, 86].map(x => `<circle cx="${x}" cy="-44" r="4.5"/>`).join('') + '</g>' }
  ];
  /* the places of the 10 things of unit u - 1 in unit u, in the size of unit u - 1; the last one past the end is just one in the middle */
  const PLEK = U.map((b, u) => {
    if (!u) return [];
    const p = U[u - 1], uit = [];
    b.rijen.forEach((n, r) => { for (let i = 0; i < n; i++) uit.push([(i - (n - 1) / 2) * p.w * (b.stap || 1.03) + (b.rijen[0] === n && r % 2 && u < 2 ? p.w * .3 : 0), -r * p.h * b.lap]) });
    return uit;
  });
  PLEK.push([[0, 0]]);
  const RIJ = 14; // so many wortels stand for the whole row
  const GLOED = 8; // which of the 10 gets the ring: in the top row, where nothing lies in front of it

  const wortel = ogen => `<path d="M-1,-22 Q-6,-26 -4.5,-33 M0,-22 Q0,-29 1,-34 M1,-22 Q5.5,-25 5.5,-31" fill="none" stroke="${GROEN}" stroke-width="2.2" stroke-linecap="round"/><path d="M-5.5,-21 Q0,-25 5.5,-21 Q5,-8 0,0 Q-5,-8 -5.5,-21Z" fill="${PAARS}" stroke="${PAARSD}" stroke-width=".8"/>` +
    (ogen ? '<g fill="#fff"><circle cx="-2" cy="-16.5" r="1.9"/><circle cx="2.2" cy="-16.5" r="1.9"/></g><g fill="#1d2b3a"><circle cx="-1.7" cy="-16.2" r=".9"/><circle cx="1.9" cy="-16.2" r=".9"/></g><path d="M-1.6,-12.5 Q0,-11 1.6,-12.5" fill="none" stroke="#1d2b3a" stroke-width=".8" stroke-linecap="round"/>' : `<path d="M-3.5,-15 H-.5 M.8,-10 H3" stroke="${PAARSD}" stroke-width="1" stroke-linecap="round"/>`);
  /* the small drawing of a unit: its 10 things as blocks, in one path (of the bos: points) */
  const klein = u => {
    if (!u) return wortel(false);
    const b = U[u], p = U[u - 1], [x, y, s] = b.bak, d = PLEK[u].map(([px, py]) => {
      const X = x + px * s, Y = y + py * s, w = p.w * s * .92, h = p.h * s * .9;
      return u < 3 ? `M${f1(X - w / 2)},${f1(Y - h * .8)}h${f1(w)}l${f1(-w / 2)},${f1(h * .8)}z` : `M${f1(X - w / 2)},${f1(Y)}v${f1(-h)}h${f1(w)}v${f1(h)}z`;
    }).join('');
    return (b.achter || '') + (u < 3 ? `<path d="${PLEK[u].map(([px, py]) => `M${f1(x + px * s)},${f1(y + (py - p.h * .7) * s)}v${f1(-p.h * .3 * s)}`).join('')}" stroke="${GROEN}" stroke-width="${f1(p.w * s * .5)}"/>` : '') +
      `<path d="${d}" fill="${p.kleur}" stroke="#1d2b3a" stroke-opacity=".45" stroke-width="1"/>` + b.voor;
  };
  const vol = u => {
    if (!u) return wortel(true);
    const b = U[u], [x, y, s] = b.bak;
    return (b.achter || '') + `<g transform="translate(${x} ${y}) scale(${s})">` + PLEK[u].map(([px, py]) => `<use href="#oM${u - 1}" x="${f1(px)}" y="${f1(py)}"/>`).reverse().join('') + '</g>' + b.voor;
  };

  /* ---- things in space: [km from the earth, name, drawing, size]. The distances are real; from [z, ...] on they are jokes, halfway the row with z zeros ---- */
  const STER = '<path d="M0,-16 4,-5 16,-4 7,4 10,15 0,9 -10,15 -7,4 -16,-4 -4,-5Z" fill="#fff3b0" stroke="#ffd23f" stroke-width="1.5"/>';
  const STELSEL = '<g transform="rotate(-24)"><ellipse rx="25" ry="9" fill="#8fa2ff" opacity=".5"/><ellipse rx="17" ry="6" fill="#c9d2ff" opacity=".7"/><ellipse rx="7" ry="4" fill="#fff6d0"/></g>';
  const SOK = '<path d="M-7,-18 H7 V2 Q8,6 14,9 Q18,16 9,17 H-1 Q-7,16 -7,8Z" fill="#ff6fb5" stroke="#b8387d" stroke-width="1.5"/><path d="M-7,-12 H7 M-7,-5 H7" stroke="#fff" stroke-width="3"/>';
  const UFO = '<path d="M-10,-4 Q-9,-16 0,-16 Q9,-16 10,-4Z" fill="#c6f7ff"/><circle cx="0" cy="-8" r="4" fill="#5fcf4a"/><ellipse cy="0" rx="22" ry="7" fill="#aab6c8" stroke="#66738a" stroke-width="1.5"/><g fill="#ffd23f"><circle cx="-13" cy="1" r="2"/><circle cx="0" cy="3" r="2"/><circle cx="13" cy="1" r="2"/></g>';
  const EEND = '<path d="M-18,2 Q-20,-8 -10,-4 Q-2,-2 1,-6 Q-4,-18 7,-19 Q17,-18 14,-7 Q18,12 0,13 Q-14,13 -18,2Z" fill="#ffd23f" stroke="#d9a200" stroke-width="1.5"/><path d="M14,-13 L23,-10 L14,-7Z" fill="#ff8a1f"/><circle cx="8" cy="-13" r="1.8" fill="#1d2b3a"/>';
  const DROL = '<path d="M-15,14 Q-21,5 -11,3 Q-15,-5 -5,-6 Q-6,-14 3,-17 Q1,-11 6,-6 Q13,-4 10,3 Q20,5 15,14Z" fill="#8a5a35" stroke="#5e3a1e" stroke-width="1.5"/><circle cx="-4" cy="3" r="2" fill="#fff"/><circle cx="4" cy="3" r="2" fill="#fff"/><circle cx="-4" cy="3" r=".9"/><circle cx="4" cy="3" r=".9"/>';
  const KOEK = '<ellipse cy="4" rx="20" ry="8" fill="#e8b45a" stroke="#b07d2c" stroke-width="1.5"/><ellipse cy="0" rx="20" ry="8" fill="#f6cf80" stroke="#b07d2c" stroke-width="1.5"/><path d="M-9,-2 Q0,-9 9,-1 Q12,7 6,4 Q0,0 -4,4 Q-10,4 -9,-2Z" fill="#8a4a1c"/>';
  const BRIL = '<g fill="#bfe6ff" fill-opacity=".5" stroke="#ff5a5a" stroke-width="3"><circle cx="-10" r="8.5"/><circle cx="10" r="8.5"/><path d="M-2,-2 Q0,-4 2,-2 M-18,-3 L-22,-9 M18,-3 L22,-9" fill="none"/></g>';
  const GRAP = [['een sok?', SOK], ['een ufo!', UFO], ['een badeend', EEND], ['een drolletje!', DROL], ['een pannenkoek', KOEK], ["oma's bril", BRIL]];
  const RUIMTE = [
    [384400, 'de maan', '<circle r="13" fill="#e6e9f0"/><g fill="#c2c8d6"><circle cx="-4" cy="-4" r="3"/><circle cx="5" cy="2" r="2.2"/><circle cx="-2" cy="6" r="1.8"/></g>'],
    [1.496e8, 'de zon', '<circle r="24" fill="#ffd23f" opacity=".3"/><circle r="17" fill="#ffd23f"/><circle cx="-5" cy="-5" r="6" fill="#fff" opacity=".35"/>'],
    [1.4e9, 'Saturnus', '<circle r="13" fill="#f0cf8a"/><path d="M-12,-2 H12" stroke="#d6ab5c" stroke-width="3"/><ellipse rx="23" ry="6" fill="none" stroke="#e0b970" stroke-width="3" transform="rotate(-14)"/>'],
    [5.9e9, 'Pluto', '<circle r="9" fill="#d9b48c"/><path d="M-3,-1 Q-3,-5 0,-2 Q4,-5 4,0 Q3,4 0,6 Q-3,3 -3,-1Z" fill="#fff3dc"/>'],
    [2.55e10, 'Voyager 1', '<path d="M-20,4 L20,-4" stroke="#c9d2dc" stroke-width="2"/><path d="M-9,-7 Q0,4 10,-8Z" fill="#fff"/><rect x="-6" y="-2" width="12" height="8" fill="#e0a92e"/>'],
    [1e12, 'een komeet', '<path d="M-2,-6 L30,-18 L4,8Z" fill="#8fd2ff" opacity=".6"/><circle r="7" fill="#e9f8ff"/>'],
    [4.02e13, 'de dichtste ster', STER], [1e15, 'nog een ster', STER], [1.27e16, 'de Orionnevel', '<path d="M-22,4 Q-20,-14 -4,-10 Q10,-20 18,-4 Q24,12 6,12 Q-10,18 -22,4Z" fill="#ff7ab8" opacity=".6"/><g fill="#fff"><circle cx="-4" cy="0" r="2"/><circle cx="5" cy="-3" r="1.6"/><circle cx="3" cy="5" r="1.5"/></g>'],
    [1e17, 'nog meer sterren', STER], [7e17, 'de rand van de Melkweg', STELSEL], [2.4e19, 'Andromeda', STELSEL], [1e22, 'nog een sterrenstelsel', STELSEL], [4.4e23, 'verder zien we niet', '<path d="M-14,18 V-8 M14,18 V-8" stroke="#8a5a35" stroke-width="3"/><rect x="-22" y="-18" width="44" height="17" rx="3" fill="#f0c98a" stroke="#8a5a35" stroke-width="2"/><path d="M-10,-9.5 H10 M5,-14 L10,-9.5 L5,-5" fill="none" stroke="#8a5a35" stroke-width="2.4"/>'],
    ...Array.from({ length: 35 }, (_, i) => [1e-4 * 10 ** (30 + 2 * i), ...GRAP[i % GRAP.length]])
  ].map(([km, naam, teken]) => ({ z: Math.log10(km) + 4 - Math.log10(2), naam, teken })); // z: the row with 10^z wortels ends exactly there

  /* what the pile looks like around, per unit */
  const PLAATS = ['wei', 'wei', 'wei', 'wei', 'straat', 'straat', 'spoor', 'zee', 'zee', 'zee'];
  /* how high the heap of wortels lies around the rabbit (its head starts at 36, the eyes are at 57, the ears stick out above 70) */
  const HOOP = [0, 0, 0, 0, 12, 26, 42, 52, 62, 74];

  function create(host) {
    const draw = Reward.scene('rabbit').draw; draw.css();
    host.className = 'scene ont'; host.dataset.plaats = 'wei';
    const sterren = [0, 1, 2].map(i => { // three fields of dots, one path each; always the same sky
      let d = '', x = 7 + i * 31; for (let k = 0; k < 46; k++) { x = (x * 73 + 41) % 1009; const a = x / 1009 * 6.283, r = 30 + (x * 7 % 260); d += `M${f1(Math.cos(a) * r)},${f1(Math.sin(a) * r)}h.01` }
      return `<path class="oSter" d="${d}"/>`;
    }).join('');
    const rijtje = Array.from({ length: RIJ }, (_, i) => `<use href="#oM0" transform="translate(${i + .02} 0) rotate(90) scale(.048 .0285)"/>`).join('');
    host.innerHTML = `<svg class="rbRace" aria-hidden="true"><defs>
<linearGradient id="oLucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
<linearGradient id="oGras" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hillTop)"/><stop offset="1" style="stop-color:var(--hillBot)"/></linearGradient>
<radialGradient id="oNacht" cx=".2" cy=".6" r="1"><stop offset="0" stop-color="#2b3a86"/><stop offset=".5" stop-color="#141b4a"/><stop offset="1" stop-color="#080b22"/></radialGradient>
<radialGradient id="oGloed"><stop offset=".55" stop-color="#ffe14d" stop-opacity="0"/><stop offset=".8" stop-color="#ffe14d" stop-opacity=".75"/><stop offset="1" stop-color="#ffe14d" stop-opacity="0"/></radialGradient>
${U.map((_, u) => `<g id="oM${u}">${klein(u)}</g><g id="oD${u}">${vol(u)}</g>`).join('')}
</defs>
<g class="oAarde"><rect class="oVol" fill="url(#oLucht)"/><g class="oZon"><circle r="17" style="fill:var(--sun)"/><circle cx="-5" cy="-5" r="6" fill="#fff" opacity=".25"/></g>
<g class="cloud" style="fill:var(--cloud)" opacity=".9"><ellipse cx="50" cy="34" rx="24" ry="9"/><ellipse cx="64" cy="27" rx="15" ry="11"/></g>
<g class="oGrond"></g><g class="oSchok"><g class="oWereld"></g></g><g class="oWater"></g>
<g class="oRing"><circle class="oPuls" r="1" fill="url(#oGloed)"/><circle r=".72" fill="none" stroke="#ffd21f" stroke-width="3" vector-effect="non-scaling-stroke"/></g></g>
<g class="oRuimte"><rect class="oVol" fill="url(#oNacht)"/><g class="oSterren">${sterren}</g><g class="oDingen"></g>
<rect class="oOud" rx="8"/><g class="oRij"></g><g class="oRij"></g><g class="oEen"></g>
<g class="oBol"><circle r="24" fill="#3c93e8"/><path d="M-19,-8 Q-8,-20 2,-12 Q-2,-4 -9,-2 Q-10,8 -17,5 Q-21,0 -19,-8Z M5,4 Q14,-4 20,2 Q18,12 9,17 Q4,12 5,4Z" fill="#5fc05a"/><circle r="24" fill="none" stroke="#bfe3ff" stroke-width="2" opacity=".7"/></g></g>
<g class="oStuif"></g>
<g class="oKonijn"><g class="oZweef"><g class="oHop"><g id="rabbit" transform="scale(-2.1 2.1)">${draw.rabbit()}<g class="oZweet" fill="#6cc6f5" stroke="#2f8fc4" stroke-width=".4"><path d="M-1,-38 q-3,4 0,5 q3,-1 0,-5"/><path d="M21,-35 q-3,4 0,5 q3,-1 0,-5"/><path d="M-5,-29 q-3,4 0,5 q3,-1 0,-5"/></g><g class="oHelm"><circle cx="8" cy="-26" r="17" fill="#cfeaff" fill-opacity=".25" stroke="#fff" stroke-width="1.6"/><path d="M-3,-33 Q0,-39 6,-40" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></g></g></g></g>
<g class="oHoop"></g>
</svg><div class="oZeg" role="status"></div><div class="oPijl"></div><span class="count" hidden></span>`;
    const $ = s => host.querySelector(s), svg = $('svg'), wereld = $('.oWereld'), ring = $('.oRing'), rijen = host.querySelectorAll('.oRij'), sters = host.querySelectorAll('.oSter');
    rijen.forEach(r => { r.innerHTML = rijtje });
    const hoopje = [[-64, 24, 60], [-48, 12, -40], [-32, 5, 20], [-15, 0, -65], [2, -2, 35], [19, 1, -20], [36, 7, 70], [52, 15, -30], [-56, 36, -10], [-36, 22, 50], [-12, 16, 10], [12, 17, -50], [36, 24, 25], [-24, 40, -70], [4, 36, 65], [28, 44, 0]];
    $('.oHoop').innerHTML = '<path d="M-96,170 Q-82,18 -34,6 Q0,-4 36,8 Q84,24 96,170Z" fill="#8a2fb8"/>' + hoopje.map(([x, y, r]) => `<use href="#oM0" transform="translate(${x} ${y + 10}) rotate(${r}) scale(.95)"/>`).join('');

    let W = 360, H = 320, g = null, wu = -1, deel = 0;
    let cam = null, doel = null, wacht = 0, zeta = 9, zdoel = 9, raf = 0, toen = 0, lijst = [];
    const grond = () => H * .76, RUIM = 62; // the rabbit stands in front, in the corner; the pile leaves RUIM free on that side
    const plekken = () => PLEK[wu + 1];

    /* ---- part 1 ---- */
    function mik(m) { // the camera that keeps the first m things in view, left of the rabbit
      const p = plekken().slice(0, Math.max(1, m)), { w, h } = U[wu];
      const x0 = Math.min(...p.map(q => q[0])) - w / 2, x1 = Math.max(...p.map(q => q[0])) + w / 2, top = -Math.min(...p.map(q => q[1])) + h;
      const breed = W - RUIM, hoog = grond() - (wu > 6 ? 30 : 44);
      const s = Math.min(breed / (x1 - x0), hoog / top) * (m < 2 ? (wu ? .92 : .6) : .97);
      return { s, x: 8 + breed / 2 - s * (x0 + x1) / 2, y: grond() + (wu === 9 ? s * 26 : wu > 6 ? s * 8 : 0) };
    }
    const ding = i => { const [x, y] = plekken()[i]; return el('g', { transform: `translate(${f1(x)} ${f1(y)})` }, `<g class="oDing"><use href="#oD${wu}"/></g>`) };
    function bouw(m) { wereld.replaceChildren(...Array.from({ length: m }, (_, i) => ding(i)).reverse()) }
    function kijk() {
      wereld.setAttribute('transform', `translate(${f1(cam.x)} ${f1(cam.y)}) scale(${f3(cam.s)})`);
      if (!wu || !g.t) { ring.style.display = 'none'; $('.oPijl').style.display = 'none'; return }
      const b = U[wu], p = U[wu - 1], [bx, by, bs] = b.bak, [px, py] = PLEK[wu][GLOED], [x0, y0] = plekken()[0], s = cam.s * bs;
      const x = cam.x + cam.s * (x0 + bx) + s * px, y = cam.y + cam.s * (y0 + by) + s * (py - p.h / 2), r = Math.max(13, Math.sqrt(p.w * p.h) * s * .68);
      ring.style.display = ''; ring.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) scale(${f1(r)})`);
      const pijl = $('.oPijl'); pijl.style.display = O.pil(g.t).m < 3 && r < 60 ? '' : 'none';
      pijl.style.transform = `translate(${f1(Math.max(4, x - 44))}px,${f1(Math.max(4, y - r - 30))}px)`;
    }
    function achtergrond() {
      const y = grond(), gr = (yy, vul) => `<path d="M-5,${f1(yy)} Q${W * .3},${f1(yy - 12)} ${W * .6},${f1(yy - 3)} T${W + 5},${f1(yy - 6)} V${H + 5} H-5Z" ${vul}/>`;
      const golven = (yy, n) => `<path d="M-60,${f1(yy)} ${'q15,-9 30,0 t30,0 '.repeat(n)}" ${golf} stroke-width="3" stroke-linecap="round"/>`;
      const n = Math.ceil(W / 60) + 2, vol = [...Array(Math.ceil(W / 34) + 1).keys()];
      $('.oGrond').innerHTML = `<g class="oLand">${gr(y - 34, 'style="fill:var(--far1)"')}${gr(y - 8, 'fill="url(#oGras)"')}</g>
        <g class="oStraat"><rect x="-5" y="${f1(y - 5)}" width="${W + 10}" height="22" fill="#59636f"/><path d="M0,${f1(y + 6)} H${W}" stroke="#fff" stroke-width="3" stroke-dasharray="16 14" opacity=".8"/></g>
        <g class="oSpoor"><path d="${vol.map(i => `M${i * 34},${f1(y - 1)} v9`).join('')}" stroke="#7a5532" stroke-width="9"/><path d="M-5,${f1(y + 1)} H${W + 5}" stroke="#8d99a6" stroke-width="4"/></g>
        <rect class="oZee" x="-5" y="${f1(y - 34)}" width="${W + 10}" height="${H}" fill="#3f9fd8"/>`;
      $('.oWater').innerHTML = `<rect x="-5" y="${f1(y)}" width="${W + 10}" height="${H}" fill="#2683c2" opacity=".82"/><g class="oGolf">${golven(y + 1, n)}${golven(y + 17, n)}</g>`;
    }

    /* ---- part 2 ---- */
    const X0 = 34, rijY = () => H * .5, L = () => W - X0 - 12;
    function ruimte() {
      const k = Math.floor(zeta + 1e-6), rest = zeta - k, y = rijY();
      // the row of now (k) shrinks to a tenth while the next one (10 times as long) comes in
      [[k, rijen[0]], [k + 1, rijen[1]]].forEach(([z, r]) => {
        const s = 10 ** (z - zeta) * L() / RIJ;
        r.style.opacity = z === k ? 1 : Math.min(1, rest * 1.6);
        r.setAttribute('transform', `translate(${X0} ${f1(y)}) scale(${s.toFixed(3)})`);
        r.style.display = z === k + 1 && rest < .01 ? 'none' : '';
      });
      const oud = $('.oOud'), b = L() * 10 ** (rest < .01 ? -1 : -rest), h = Math.max(18, Math.min(30, b * .2));
      oud.setAttribute('x', X0 - 2); oud.setAttribute('y', f1(y - h / 2)); oud.setAttribute('width', f1(b + 4)); oud.setAttribute('height', f1(h));
      oud.style.display = zeta > 9.01 ? '' : 'none';
      const bol = Math.max(.12, Math.min(1, 10 ** ((9 - zeta) * .3)));
      $('.oBol').setAttribute('transform', `translate(${f1(X0 - 24 * bol + 2)} ${f1(y)}) scale(${f3(bol)})`);
      sters.forEach((s, i) => { const p = ((zeta * .7 + i / 3) % 1 + 1) % 1; s.setAttribute('transform', `translate(${X0} ${f1(y)}) scale(${f3(3 * (1 - p) + .25)})`); s.style.opacity = f3(Math.sin(Math.PI * Math.min(1, p + .08))) });
      for (const d of RUIMTE) {
        const v = 10 ** (d.z - zeta), zien = v > .035 && v < 1.6;
        if (!zien) { if (d.e) { d.e.remove(); d.e = null } continue }
        if (!d.e) { d.e = el('g', {}, `<path class="oTik" d="M0,0 V-12"/><g class="oIets">${d.teken}</g><text text-anchor="middle">${d.naam}</text>`); $('.oDingen').append(d.e); d.t = d.e.querySelector('text'); d.i = d.e.querySelector('.oIets') }
        const s = Math.max(.3, Math.min(1.25, v * 2.4)), x = X0 + v * L(), half = d.naam.length * 3.9 + 4;
        d.e.setAttribute('transform', `translate(${f1(x)} ${f1(y - 10)})`);
        d.i.setAttribute('transform', `translate(0 ${f1(-14 - 20 * s)}) scale(${f3(s)})`);
        d.t.setAttribute('x', f1(Math.max(half - x, Math.min(0, W - half - x)))); d.t.setAttribute('y', f1(-24 - 44 * s));
        d.t.style.display = v < .1 || v > 1.05 ? 'none' : ''; // only the name of what is on the row now
        d.e.style.opacity = f3(Math.min(1, (v - .035) * 20, (1.6 - v) * 4));
      }
    }

    /* ---- moving: the camera and the zoom run after their goal, so quick taps never wait ---- */
    function lus(nu) {
      raf = 0;
      const dt = Math.min(50, nu - (toen || nu - 16)); toen = nu;
      let bezig = false;
      if (deel === 1 && cam) {
        if (nu < wacht) bezig = true;
        else {
          const k = 1 - Math.exp(-dt / 150), d = Math.log(doel.s / cam.s);
          if (Math.abs(d) > .002 || Math.abs(doel.x - cam.x) > .3 || Math.abs(doel.y - cam.y) > .3) {
            // the zoom goes evenly in steps of size; the place follows it, so the zoom stays around the old pile
            const s = cam.s * Math.exp(d * k), t = Math.abs(d) > .002 ? (1 / s - 1 / cam.s) / (1 / doel.s - 1 / cam.s) : k;
            cam = { s, x: s * (cam.x / cam.s + (doel.x / doel.s - cam.x / cam.s) * t), y: s * (cam.y / cam.s + (doel.y / doel.s - cam.y / cam.s) * t) };
            bezig = true;
          } else cam = { ...doel };
        }
        kijk();
      }
      if (deel === 2) {
        const d = zdoel - zeta;
        if (Math.abs(d) > .004) { zeta += d * (1 - Math.exp(-dt / 170)); bezig = true } else zeta = zdoel;
        ruimte();
      }
      if (bezig && !raf) raf = requestAnimationFrame(lus); else toen = 0;
    }
    const start = () => { if (!raf) { toen = 0; raf = requestAnimationFrame(lus) } };

    const anim = (e, frames, o) => { if (!e || reduce() || !e.animate) return null; return e.animate(frames, typeof o === 'number' ? { duration: o } : o) };
    const mor = () => { const h = $('.oHop'); h.getAnimations && h.getAnimations().forEach(a => a.cancel()); anim(h, [{ transform: 'translateY(0)' }, { transform: 'translateY(-13px)' }, { transform: 'translateY(0)' }], { duration: 220, easing: 'ease-out' }) };
    /* a cloud of stars and dust at the snap, bigger for every unit; one little burst, taken away after it */
    function stuif(u) {
      if (reduce()) return;
      const s = $('.oStuif'), n = 8 + 2 * u, cx = 8 + (W - RUIM) / 2, cy = grond() - 60, kl = ['#ffd23f', '#ff6fb5', '#5ad1ff', '#b24be0', '#fff'];
      s.replaceChildren(...Array.from({ length: n }, (_, i) => {
        const a = i / n * 6.283, r = 60 + 14 * u + (i % 3) * 22, c = el('g', { transform: `translate(${f1(cx)} ${f1(cy)})` }, `<path d="M0,-9 2.5,-3 9,-2.5 4,2 5.5,8.5 0,5 -5.5,8.5 -4,2 -9,-2.5 -2.5,-3Z" fill="${kl[i % 5]}"/>`);
        c.firstChild.animate([{ transform: 'scale(.4)', opacity: 1 }, { transform: `translate(${f1(Math.cos(a) * r)}px,${f1(Math.sin(a) * r * .8)}px) rotate(${i % 2 ? 260 : -260}deg) scale(${1 + u * .12})`, opacity: 0 }], { duration: 650 + 40 * u, easing: 'cubic-bezier(.1,.7,.4,1)', fill: 'both' });
        return c;
      }));
      clearTimeout(stuif.t); stuif.t = setTimeout(() => s.replaceChildren(), 1200);
    }
    function schok(u) {
      const a = 2 + u * 1.1;
      anim(svg, [0, 1, -1, .8, -.6, .3, 0].map((k, i) => ({ transform: `translate(${f1(k * a)}px,${f1((i % 2 ? 1 : -1) * k * a * .7)}px) scale(${k ? 1.06 : 1})` })), 320 + 30 * u);
      try { navigator.vibrate && navigator.vibrate(20 + 12 * u) } catch (e) { }
    }
    let zegT = 0;
    function zeg(tekst) {
      const z = $('.oZeg'); if (z.textContent !== tekst) z.textContent = tekst;
      z.classList.toggle('aan', !!tekst); clearTimeout(zegT);
      if (tekst) anim(z, [{ transform: 'scale(.6)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
    }
    function konijn(u) {
      host.dataset.stemming = deel === 2 ? 'ruimte' : u;
      const x = deel === 2 ? W - 70 : W - 48, y = deel === 2 ? H - 12 : H - 10;
      $('.oKonijn').setAttribute('transform', `translate(${x} ${f1(y)})`);
      const h = deel === 2 ? 0 : HOOP[u];
      $('.oHoop').style.transform = `translate(${x - 8}px,${f1(H - 10 - (h || -40))}px)`;
    }

    function zet(nieuw, beweeg) {
      const was = g; g = nieuw;
      const { u, m } = O.pil(g.t), hier = g.z > 9 ? 2 : 1, stil = !beweeg || reduce();
      const anders = hier !== deel; deel = hier; host.dataset.deel = deel;
      host.dataset.plaats = PLAATS[u];
      const c = $('.count'); c.hidden = deel === 1 || !!g.n; c.textContent = g.z + ' nullen';
      if (deel === 2) {
        zdoel = g.z; if (stil) zeta = zdoel; else if (anders) zeta = 9;
        if (stil) ruimte(); else start();
        const een = $('.oEen'); // after the googol: the one that comes with a tap, falling on the end of the row
        een.innerHTML = g.n ? `<g transform="translate(${W - 26} ${f1(rijY() - 6)}) scale(1.7)"><g><use href="#oD0"/></g></g>` : '';
        if (g.n && !stil) anim(een.firstChild.firstChild, [{ transform: 'translateY(-110px)', easing: 'ease-in' }, { transform: 'translateY(0)', offset: .6 }, { transform: 'translateY(-7px)', offset: .8 }, { transform: 'translateY(0)' }], 320);
      } else {
        const eerder = wu, camWas = cam;
        const erbij = was && deel === 1 && !anders && g.t === was.t + 1;
        wu = u;
        if (erbij && eerder === u) wereld.prepend(ding(m - 1)); else bouw(m);
        doel = mik(m);
        if (erbij && u === eerder + 1 && camWas && !stil) { // the snap: the old things are now inside the new one, on the same spot of the screen
          const [bx, by, bs] = U[u].bak, [x0, y0] = plekken()[0], s = camWas.s / bs;
          cam = { s, x: camWas.x - s * (x0 + bx), y: camWas.y - s * (y0 + by) };
          wacht = performance.now() + 160;
          anim(wereld.firstElementChild && wereld.firstElementChild.firstElementChild, [{ transform: 'scale(.93)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
          stuif(u); schok(u);
        } else if (stil || !cam) cam = { ...doel };
        else if (erbij && m) {
          const val = Math.min(grond(), 220) / cam.s;
          anim(wereld.firstElementChild.firstElementChild, [{ transform: `translateY(${f1(-val)}px)`, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'translateY(0)', offset: .62 }, { transform: `translateY(${f1(-9 / cam.s)}px)`, offset: .8 }, { transform: 'translateY(0)' }], 330);
        }
        $('.oPijl').textContent = u ? '1 ' + O.EENHEID[u - 1].een : '';
        if (stil) kijk(); else start();
      }
      konijn(u);
      if (!stil) mor();
    }
    function maat() {
      const r = host.getBoundingClientRect(); if (!r.width || !r.height) return;
      W = Math.round(host.clientWidth); H = Math.round(host.clientHeight);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      host.querySelectorAll('.oVol').forEach(v => { v.setAttribute('width', W + 20); v.setAttribute('height', H + 20); v.setAttribute('x', -10); v.setAttribute('y', -10) });
      $('.oZon').setAttribute('transform', `translate(${W - 34} 30)`);
      achtergrond();
      if (g) { if (deel === 1) { doel = mik(O.pil(g.t).m); cam = { ...doel }; kijk() } else ruimte(); konijn(O.pil(g.t).u) }
    }
    new ResizeObserver(maat).observe(host); maat();
    return { zet, zeg, mor };
  }
  return { create, UNITS: U, PLEK };
})();
