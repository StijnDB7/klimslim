/* Things to count, for the youngest (Tellen in flash.js, Tel en verbind in telverbind.html).
   Dingen.random()        a kind: mostly carrots and rabbits, now and then (about 1 in 8) droppings, for fun; random(false): never droppings
   Dingen.svg(kind, n)    a picture of n of them (1 to 10), in tidy rows so a small child can point and count
   Dingen.name(kind, n)   the Dutch word: 'wortel', 'wortels'
   Our own drawings. The colours are those of the things themselves, so they stay the same in dark mode. */
window.Dingen = (() => {
  const EYES = (x, y, d) => `<circle cx="${x - d}" cy="${y}" r="1.9" fill="#1d2b3a"/><circle cx="${x + d}" cy="${y}" r="1.9" fill="#1d2b3a"/>`;
  /* each thing is drawn in a box of 40 wide and 44 high */
  const KINDS = {
    wortel: { one: 'wortel', many: 'wortels', art:
      `<g fill="none" stroke="#3fae3a" stroke-width="3.4" stroke-linecap="round"><path d="M19 14Q12 9 13 4M20 14V2.500M21 14Q28 9 27 4"/></g>
       <path d="M11 15.500Q20 10 29 15.500L22.500 39Q20 42.500 17.500 39Z" fill="#ff8a1f" stroke="#d9650c" stroke-width="1.600" stroke-linejoin="round"/>
       <path d="M13.500 21h5M22 26h4M16 31h4" stroke="#d9650c" stroke-width="1.600" stroke-linecap="round"/>` },
    konijn: { one: 'konijn', many: 'konijnen', art:
      `<g fill="#fff" stroke="#5b4a3f" stroke-width="1.800"><ellipse cx="14" cy="12" rx="4.200" ry="10" transform="rotate(-8 14 12)"/><ellipse cx="26" cy="12" rx="4.200" ry="10" transform="rotate(8 26 12)"/></g>
       <ellipse cx="14" cy="13" rx="1.700" ry="6.500" fill="#ffb3c1" transform="rotate(-8 14 13)"/><ellipse cx="26" cy="13" rx="1.700" ry="6.500" fill="#ffb3c1" transform="rotate(8 26 13)"/>
       <ellipse cx="20" cy="30" rx="13" ry="11.500" fill="#fff" stroke="#5b4a3f" stroke-width="1.800"/>
       <circle cx="11.500" cy="33.500" r="2.200" fill="#ffd0d9"/><circle cx="28.500" cy="33.500" r="2.200" fill="#ffd0d9"/>${EYES(20, 28.5, 5)}
       <path d="M18 32h4l-2 2.300z" fill="#ff8fa8"/><path d="M20 34.300Q18.500 37 16.500 35.800M20 34.300Q21.500 37 23.500 35.800" fill="none" stroke="#5b4a3f" stroke-width="1.300" stroke-linecap="round"/>` },
    drol: { one: 'drolletje', many: 'drolletjes', art:
      `<g fill="#9a6336" stroke="#6b4020" stroke-width="1.800" stroke-linejoin="round"><rect x="4" y="30" width="32" height="11.500" rx="5.750"/><rect x="8.500" y="20" width="23" height="11.500" rx="5.750"/><path d="M13 21.500Q12 14 20 12.500Q23 11 21 7Q29 10 27.500 17Q27 21.500 23 21.500Z"/></g>
       <circle cx="15.500" cy="25.500" r="3" fill="#fff"/><circle cx="24.500" cy="25.500" r="3" fill="#fff"/><circle cx="16" cy="26" r="1.500" fill="#1d2b3a"/><circle cx="24" cy="26" r="1.500" fill="#1d2b3a"/>
       <path d="M16 34.500Q20 38 24 34.500" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>` }
  };
  const ROWS = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [3, 2], 6: [3, 3], 7: [4, 3], 8: [4, 4], 9: [5, 4], 10: [5, 5] };
  const name = (kind, n) => n === 1 ? KINDS[kind].one : KINDS[kind].many;
  const random = (fun = true) => { const r = Math.random(); return fun && r < .125 ? 'drol' : r < .5625 ? 'wortel' : 'konijn' };
  function svg(kind, n) {
    const rows = ROWS[n], W = Math.max(88, rows[0] * 44), H = rows.length * 48; // at least 2 wide, so one carrot is not a giant
    const art = rows.map((c, r) => Array.from({ length: c }, (_, i) =>
      `<g transform="translate(${(W - c * 44) / 2 + i * 44 + 2} ${r * 48 + 2})">${KINDS[kind].art}</g>`).join('')).join('');
    return `<svg class="dingen" viewBox="0 0 ${W} ${H}" role="img" aria-label="${n} ${name(kind, n)}">${art}</svg>`;
  }
  return { random, svg, name, has: k => Object.hasOwn(KINDS, k) };
})();
