/* Gekke zinnen: all drawings and the 14 little scenes. Our own flat cut-outs, one per character and thing; a scene only moves
   those cut-outs, so every character can do every action.
     Prent.pic({id, n, col})  -> the svg of a character or a thing, on an answer button
     Prent.scene(z)           -> {html, anim}: the svg of a sentence (assets/gekke-data.js) as it looks at the end, and how it gets there
     Prent.play(svg, anim)    -> plays it (1 to 2 seconds, Web Animations); every animation ends at 'as drawn', so without
                                 playing it (an action button, reduced motion) you simply see the end picture
   A character stands with its feet at 0,0 and is about 100 wide and 105 high (ears a bit higher); a thing stands on 0,0 too.
   The colours are those of the things themselves, the same in dark mode; only the sky and the grass follow the theme (gekke.css). */
window.Prent = (() => {
  const G = window.Gekke, L = '#4a3b33', W = 2;
  const E = (x, y, rx, ry, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
  const P = (d, f = 'none', o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
  const R = (x, y, w, h, r, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
  const S = (w = W, c = L) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const NO = 'stroke="none"', at = (x, y, s, r = 0) => `transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s !== 1 ? ` scale(${s})` : ''}"`;
  const both = f => f(-1) + f(1);

  /* ---- the characters ----
     fur, belly, skin of hands and feet; back: behind the body (tail, long ears); ears: behind the head; top: on the head;
     snout: over the face; eye: [x, y]; mouth: y, or null when the snout has its own */
  const C = {
    rabbit: { fur: '#f6efe5', belly: '#fff', eye: [9, -80], mouth: -65,
      ears: () => both(s => `<g transform="translate(${s * 10} -94) rotate(${s * 9})">${E(0, -17, 7.5, 21, '#f6efe5')}${E(0, -16, 3.4, 15, '#ffb3c1', NO)}</g>`),
      snout: () => P('M-3.5-73h7L0-69z', '#ff8fa8', NO) + R(-3.5, -65, 7, 6, 1.5, '#fff', S(1.2)) },
    fox: { fur: '#f07a2a', belly: '#fff3e4', feet: '#5a3524', eye: [10, -81], mouth: -63,
      back: () => `<g transform="translate(18 -20) rotate(38)">${E(20, 0, 24, 10, '#f07a2a')}${P('M33-8.500Q46-3 44 0 46 3 33 8.500 38 0 33-8.500z', '#fff', S(1.4))}</g>`,
      ears: () => both(s => P(`M${s * 24}-84L${s * 23}-117 ${s * 6}-98z`, '#f07a2a') + P(`M${s * 20.500}-94L${s * 20}-109 ${s * 12}-99z`, '#5a3524', NO)),
      snout: () => both(s => P(`M0-62Q${s * 8}-60 ${s * 17}-62 ${s * 25}-70 ${s * 25}-75 ${s * 12}-76 0-68z`, '#fff', NO)) + E(0, -70, 4.200, 3.200, '#2b211c', NO) },
    cow: { fur: '#fff', belly: '#fff', feet: '#5b4a42', eye: [10, -83], mouth: null,
      back: () => P('M19-30Q38-34 36-12', 'none', S(3)) + E(36, -9, 4, 6, '#3f342f'),
      ears: () => both(s => P(`M${s * 13}-96Q${s * 12}-109 ${s * 20}-111 ${s * 21}-103 ${s * 19}-94z`, '#e9d8b4') + E(s * 31, -88, 9, 5.500, '#fff', `transform="rotate(${s * 14} ${s * 31} -88)"`)),
      spots: () => P('M-25-72Q-29-92-8-98-3-86-9-76-17-70-25-72z', '#3f342f', NO) + E(-12, -24, 7, 8, '#3f342f', NO) + E(13, -40, 6, 5, '#3f342f', NO),
      snout: () => E(0, -65, 18, 10.500, '#ffb9c4') + both(s => E(s * 7, -67, 2, 2.600, '#b8687a', NO)) + P('M-6-60Q0-57 6-60', 'none', S(1.6)) },
    pig: { fur: '#ffb0c0', belly: '#ffc8d3', feet: '#e58ba0', eye: [12, -82], mouth: -58,
      back: () => P('M18-28q10-8 12 1t-7 4 6-9 11-3', 'none', S(3, '#e58ba0')),
      ears: () => both(s => P(`M${s * 8}-97L${s * 24}-110 ${s * 24}-88z`, '#ff9ab0')),
      snout: () => E(0, -70, 11, 8, '#ff8fa8') + both(s => E(s * 4, -70, 1.900, 3, '#a84a62', NO)) },
    elephant: { fur: '#a9b9cb', belly: '#c3d0dd', eye: [10, -84], mouth: null, big: true,
      back: () => P('M19-28Q32-26 31-14', 'none', S(3)),
      ears: () => both(s => P(`M${s * 18}-94Q${s * 42}-108 ${s * 47}-84 ${s * 46}-60 ${s * 30}-58 ${s * 22}-60 ${s * 20}-68z`, '#a9b9cb') + P(`M${s * 25}-88Q${s * 39}-96 ${s * 40}-80 ${s * 38}-66 ${s * 28}-67z`, '#f3b9c6', NO)),
      snout: () => P('M-14-62Q-10-56-6-60M14-62Q10-56 6-60', 'none', S(1.6)) + P('M-7-76Q-8-52-3-42 4-34 14-39 17-45 12-47 6-44 6-54L7-76z', '#a9b9cb') + P('M-4-62h7M-3-54h7', 'none', S(1.4, '#7d8ea3')) },
    monkey: { fur: '#9c6238', belly: '#f0c99a', feet: '#f0c99a', eye: [8, -82], mouth: -64,
      back: () => P('M16-18Q44-10 40-34 37-46 30-38', 'none', S(6.500)) + P('M16-18Q44-10 40-34 37-46 30-38', 'none', S(3.200, '#9c6238')),
      ears: () => both(s => E(s * 27, -80, 9, 9.500, '#9c6238') + E(s * 27, -80, 5, 5.500, '#f0c99a', NO)),
      spots: () => P('M0-88Q-6-96-15-92-21-86-17-76-22-58 0-56 22-58 17-76 21-86 15-92 6-96 0-88z', '#f0c99a', NO),
      snout: () => both(s => E(s * 2.500, -72, 1.200, 1.600, L, NO)) },
    chicken: { fur: '#fffaf0', belly: '#fffaf0', feet: '#ff9d2e', eye: [10, -82], mouth: null, bird: true,
      back: () => P('M14-22Q36-20 40-44 28-42 26-50 18-40 14-40z', '#f0dcc0'),
      ears: () => P('M-13-96Q-17-108-7-107-4-117 2-108 10-115 11-105 18-104 12-95z', '#e8402f'),
      snout: () => P('M-4-64Q-8-54 0-52 8-54 4-64z', '#e8402f') + P('M-9-73L0-79 9-73 0-64z', '#ffb020') + P('M-8-73H8', 'none', S(1.4)) },
    dad: { person: true, fur: '#f6c9a2', eye: [9, -80], mouth: -65, hair: '#6b4126', top: '#2f7fd6', legs: '#41506b',
      ears: () => both(s => E(s * 26, -77, 4.500, 6, '#f6c9a2')),
      top_: () => P('M-27-80Q-31-106 0-106 31-106 27-80 22-92 12-93-4-90-14-95-23-92-27-80z', '#6b4126'),
      snout: () => P('M-25-74Q-25-52 0-50 25-52 25-74 20-64 12-66 0-71-12-66-20-64-25-74z', '#8a5a38', NO) + E(0, -72, 3.500, 3, '#e8ab80', NO) },
    frog: { fur: '#5fc24a', belly: '#d9f2b0', eye: [14, -97], mouth: null, 
      ears: () => both(s => E(s * 14, -96, 10, 10, '#5fc24a')), white: true,
      snout: () => both(s => E(s * 3, -76, 1.200, 1.600, L, NO) + E(s * 19, -68, 4, 3, '#ff9db0', NO + ' opacity=".7"')) + P('M-17-70Q0-56 17-70', 'none', S(2)) },
    duck: { fur: '#ffd84a', belly: '#ffe88a', feet: '#ff8a1f', eye: [10, -84], mouth: null, bird: true,
      back: () => P('M14-18Q34-18 38-36 26-34 16-36z', '#f2c02c'),
      ears: () => P('M-3-97Q-9-110 1-109 1-116 8-111 4-106 5-97z', '#ffd84a'),
      snout: () => P('M-17-70Q-15-78 0-77 15-78 17-70 14-62 0-62-14-62-17-70z', '#ff8a1f') + P('M-15-70Q0-66 15-70', 'none', S(1.4)) + both(s => E(s * 3.500, -74, 1, 1.400, L, NO)) },
    dog: { fur: '#c98f55', belly: '#f3e0c4', eye: [10, -82], mouth: null,
      back: () => P('M17-24Q36-28 37-48', 'none', S(9)) + P('M17-24Q36-28 37-48', 'none', S(5.500, '#c98f55')),
      spots: () => E(-11, -83, 9, 10, '#7a4b28', NO),
      over: () => both(s => P(`M${s * 14}-97Q${s * 34}-100 ${s * 36}-72 ${s * 34}-56 ${s * 26}-60 ${s * 22}-70 ${s * 21}-84z`, '#7a4b28')),
      snout: () => E(0, -66, 13, 9.500, '#f3e0c4', NO) + P('M-4-60Q-4-50 0-50 4-50 4-60z', '#ff7f94', S(1.2)) + P('M0-68V-61M-8-62Q-4-58 0-61 4-58 8-62', 'none', S(1.6)) + E(0, -71, 5, 3.800, '#2b211c', NO) },
    sheep: { fur: '#fffdf6', face: '#e9c9a6', belly: '#fffdf6', feet: '#6b5649', eye: [8, -80], mouth: -63, wool: true,
      ears: () => both(s => E(s * 27, -82, 9, 5, '#e9c9a6', `transform="rotate(${s * 18} ${s * 27} -82)"`)),
      snout: () => P('M-3-71Q0-68 3-71M0-69V-66', 'none', S(1.4)) },
    cat: { fur: '#9aa0ad', belly: '#e6e8ee', eye: [10, -81], mouth: -65,
      back: () => P('M17-14Q42-10 38-36 35-52 42-56', 'none', S(9)) + P('M17-14Q42-10 38-36 35-52 42-56', 'none', S(5.500, '#9aa0ad')),
      ears: () => both(s => P(`M${s * 24}-84L${s * 24}-113 ${s * 7}-98z`, '#9aa0ad') + P(`M${s * 20}-93L${s * 20.500}-105 ${s * 13}-98z`, '#ffb3c1', NO)),
      spots: () => P('M0-98V-89M-7-97L-5-90M7-97L5-90', 'none', S(2.600, '#666c7a')),
      snout: () => P('M-3-73h6L0-69z', '#ff8fa8', NO) + both(s => P(`M${s * 14}-70L${s * 33}-74M${s * 14}-66L${s * 32}-64`, 'none', S(1.200))) },
    grandpa: { person: true, fur: '#f6cfae', eye: [9, -80], mouth: null, glasses: true, top: '#4f9a5b', legs: '#8a6a4a',
      ears: () => both(s => E(s * 26, -77, 4.500, 6, '#f6cfae')) + both(s => P(`M${s * 21}-90Q${s * 34}-90 ${s * 32}-76 ${s * 28}-72 ${s * 24}-76z`, '#e9edf2')),
      body: () => P('M0-52L-9-57V-47zM0-52L9-57V-47z', '#e8402f', S(1.4)),
      snout: () => E(0, -72, 4, 3.400, '#eeb08c', NO) + P('M0-70Q-8-72-16-62-8-60 0-65 8-60 16-62 8-72 0-70z', '#f4f6f9', S(1.5)) },
    grandma: { person: true, fur: '#f6cfae', eye: [9, -79], mouth: -64, glasses: true, top: '#a06bd0', dress: '#a06bd0', earring: true,
      ears: () => E(0, -109, 12, 10, '#dfe3ea') + P('M-27-72Q-34-103 0-104 34-103 27-72z', '#dfe3ea'),
      top_: () => P('M-26-78Q-27-102 0-102 27-102 26-78 18-90 0-92-18-90-26-78z', '#dfe3ea'),
      snout: () => E(0, -72, 3, 2.600, '#eeb08c', NO) },
    crocodile: { fur: '#2f8f5a', belly: '#cfe8a4', eye: [12, -96], mouth: null, white: true,
      back: () => P('M14-22Q44-26 50-2 32-6 12-6z', '#2f8f5a') + P('M27-20l5-8 3 11 7-5 0 10', '#ffd23f', S(1.4)),
      ears: () => both(s => E(s * 12, -95, 9, 9, '#2f8f5a')) + P('M-5-97L0-110 5-97z', '#ffd23f', S(1.4)),
      snout: () => P('M-19-78Q-24-50-16-46-8-42 0-42 8-42 16-46 24-50 19-78 10-84-10-84L-19-78z', '#3ea56b') + both(s => E(s * 7, -76, 2, 2.600, '#17503a', NO)) + P('M-20-62L-15-54-10-61-5-53 0-61 5-53 10-61 15-54 20-62', '#fff', S(1.5)) },
    mom: { person: true, fur: '#f3bf94', eye: [9, -80], mouth: -64, top: '#f0628a', dress: '#f0628a', lashes: true,
      back: () => P('M-28-82Q-36-44-22-42H22Q36-44 28-82z', '#c5692c'),
      ears: () => E(0, -84, 28.500, 24, '#c5692c'),
      top_: () => P('M-26-76Q-29-105 2-105 29-104 26-76 23-88 12-95-6-88-26-76z', '#c5692c'),
      snout: () => E(0, -72, 3, 2.600, '#e29b6c', NO) }
  };

  /* face: 'open' (default), 'dicht' (asleep), 'oei', 'kus', 'hap' (mouth wide open), 'grijns' */
  function face(c, f, y = 0) {
    const [ex, ey] = c.eye, yk = ey + y;
    let s = '';
    if (f === 'dicht') s += both(d => P(`M${d * ex - 4.500} ${yk}q4.500 5 9 0`, 'none', S(2.400)));
    else if (f === 'kus') s += both(d => P(`M${d * ex - 4.500} ${yk + 2}q4.500-6 9 0`, 'none', S(2.400)));
    else {
      const big = f === 'oei' || c.white, r = f === 'oei' ? 6 : 5.500;
      s += `<g class="eyes">${both(d => (big ? E(d * ex, yk, r, r + .5, '#fff', S(1.3)) : '') + E(d * ex, yk, big ? 2.600 : 3.200, big ? 2.800 : 4, '#1d2b3a', NO) + `<circle cx="${d * ex + 1}" cy="${yk - 1.400}" r="1.100" fill="#fff" stroke="none"/>`)}</g>`;
      if (f === 'grijns') s += both(d => P(`M${d * ex - d * 6} ${yk - 5}L${d * ex + d * 5} ${yk - 9}`, 'none', S(2.400)));
      if (c.lashes) s += both(d => P(`M${d * ex + d * 3} ${yk - 3}l${d * 4}-3`, 'none', S(1.800)));
    }
    if (c.glasses) s += both(d => `<circle cx="${d * ex}" cy="${yk}" r="8" fill="none" ${S(1.800)}/>`) + P(`M-1.500 ${yk}h3`, 'none', S(1.800));
    return s;
  }
  function mouth(c, f) {
    const m = c.mouth == null ? (c.bird ? -60 : f === 'hap' || f === 'oei' ? -56 : null) : c.mouth;
    if (m == null) return '';
    if (f === 'hap') return E(0, m + 2, 8.500, 8, '#8a2a3a') + E(0, m + 6, 5, 3, '#ff7f94', NO);
    if (f === 'oei') return E(0, m + 1, 4, 5, '#8a2a3a', S(1.400));
    if (c.mouth == null) return '';
    if (f === 'kus') return P(`M-4 ${m - 2}q4-3 4 1 0-4 4-1-1 5-4 6-3-1-4-6z`, '#e23b55', S(1.200));
    return f === 'dicht' ? P(`M-4 ${m}q4 2.500 8 0`, 'none', S(2)) : f === 'grijns' ? P(`M-9 ${m - 2}q9 9 18 0z`, '#fff', S(1.600)) : P(`M-8 ${m - 1}q8 7 16 0`, 'none', S(2));
  }
  /* o: {f: face, mask (a thief), cap (asleep), bib (eating), arms: 'up' | 'fwd'} */
  function figure(id, o = {}) {
    const c = C[id], fur = c.fur, skin = c.person ? c.top : fur, feet = c.feet || (c.person ? '#5b4033' : fur);
    const arm = d => {
      const a = o.arms === 'up' ? d * -140 : o.arms === 'fwd' ? (d > 0 ? -95 : -60) : d * -22;
      return `<g transform="translate(${d * 17} -47) rotate(${a})">${c.bird ? E(0, 12, 8, 16, id === 'duck' ? '#f2c02c' : '#f0dcc0') : R(-5.500, -4, 11, 27, 5.500, skin) + (c.person ? E(0, 23, 5.500, 5.500, fur) : '')}</g>`;
    };
    let s = c.back ? c.back() : '';
    s += c.bird ? both(d => P(`M${d * 8}-14V-4M${d * 8}-3h${d * 8}`, 'none', S(4.500, L)) + P(`M${d * 8}-14V-4M${d * 8}-3h${d * 8}`, 'none', S(2.600, feet)))
      : both(d => (c.person ? R(d * 9 - 6, -20, 12, 17, 4, c.dress ? fur : c.legs) : '') + E(d * 10, -4.500, 10, 5.500, feet));
    if (o.arms !== 'fwd') s += arm(-1) + arm(1);
    if (c.wool) s += P('M-20-50Q-30-46-26-36-32-26-24-19-22-8-11-10 0-4 11-10 22-8 24-19 32-26 26-36 30-46 20-50z', fur);
    else if (c.dress) s += P('M-15-56Q-20-30-25-13 0-7 25-13 20-30 15-56z', c.dress);
    else s += c.person ? P('M-15-56Q-24-40-20-16 0-11 20-16 24-40 15-56z', c.top) : E(0, -32, 21, 25, fur) + E(0, -28, 13, 17, c.belly, NO);
    if (c.body) s += c.body();
    if (o.arms === 'fwd') s += arm(-1) + arm(1);
    let h = c.ears ? c.ears() : '';
    if (c.wool) h += P('M-22-68Q-33-74-28-85-32-97-20-100-14-110-3-105 6-112 14-104 27-104 27-93 35-86 28-76 30-66 20-64z', fur) + E(0, -76, 18, 19, c.face);
    else h += E(0, -78, 26, 23, fur);
    if (c.spots) h += c.spots();
    if (c.over) h += c.over();
    if (c.top_) h += c.top_();
    if (o.bib) h = P('M-13-54Q0-48 13-54L16-28Q0-20-16-28z', '#fff') + P('M-8-40h16M-8-34h16', 'none', S(2, '#ff8fa8')) + h;
    h += (c.snout ? c.snout() : '');
    if (o.mask) h += P(`M-26 ${c.eye[1] - 8}Q0 ${c.eye[1] - 3} 26 ${c.eye[1] - 8}L25 ${c.eye[1] + 6}Q14 ${c.eye[1] + 11} 0 ${c.eye[1] + 5}-14 ${c.eye[1] + 11}-25 ${c.eye[1] + 6}z`, '#2b2f3a', S(1.200)) + both(d => E(d * c.eye[0], c.eye[1], 6.500, 6.500, '#fff', NO));
    h += (id === 'dad' && o.f !== 'hap' ? P('M-6-61q6 5 12 0', 'none', S(2, '#fff')) : '') + face(c, o.f) + (id === 'dad' && o.f !== 'hap' && o.f !== 'oei' ? '' : mouth(c, o.f));
    if (o.cap) h += P('M-25-91Q-14-118 14-114 34-112 38-90 30-98 21-97 23-92 24-89 0-99-25-91z', '#4f7fe0') + P('M-26-88Q0-100 26-87', 'none', S(8)) + P('M-26-88Q0-100 26-87', 'none', S(5, '#fff')) + E(38, -88, 5.500, 5.500, '#fff');
    return `<g ${S()}>${s}<g class="gzHead">${h}</g></g>`;
  }

  /* ---- the things: [width, height, front, back]. inner() draws between back and front: who sleeps in it, drives it or fell in it ---- */
  const COL = { red: '#e8402f', blue: '#2d7ff9', yellow: '#ffd23f', green: '#2fae4e', pink: '#ff8fc8', orange: '#ff8a1f', black: '#3b4049', white: '#ffffff' };
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3a3f47"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#dfe5ea"/>`;
  const GLASS = '#d6f0ff';
  let uid = 0;
  const hole = (shape, inner) => { if (!inner) return ''; const i = 'gz' + ++uid; return `<clipPath id="${i}">${shape}</clipPath><g clip-path="url(#${i})">${inner}</g>` };
  const T = {
    cookie: { s: [36, 36], front: () => `<circle cx="0" cy="-18" r="16.500" fill="#e0a55c"/>` + [[-7, -24], [5, -26], [9, -15], [-2, -15], [-9, -11], [3, -7]].map(([x, y]) => E(x, y, 2.700, 2.400, '#5a3420', NO)).join('') },
    cake: { s: [92, 74], seat: [0, -22, .8], front: () => R(-34, -56, 68, 30, 7, '#fff0c9') + P('M-34-50Q-34-58-26-58H26Q34-58 34-50V-44Q28-36 23-44 17-34 11-44 5-36 0-44-6-34-12-44-18-36-23-44-29-36-34-44z', '#ff8fc8') + R(-43, -28, 86, 25, 7, '#fff0c9') + P('M-43-22Q-43-30-35-30H35Q43-30 43-22V-17Q36-9 30-17 23-7 16-17 9-9 3-17-4-7-10-17-17-9-24-17-31-8-36-17-40-12-43-17z', '#ff8fc8') + P('M-46-2H46', 'none', S(4, '#8fb4cf')) + [-20, 0, 20].map(x => `<circle cx="${x}" cy="-62" r="5.500" fill="#e8402f"/>`).join('') },
    poop: { s: [58, 56], seat: [0, -14, .8], front: () => P('M-20-2Q-29-2-28-11-27-19-18-19-22-29-11-32-13-41-4-43 3-45 0-53 13-49 10-38 9-33 6-32 20-31 17-19 28-19 28-10 28-2 20-2z', '#9a6336', S(2, '#5f3a1e')) + P('M-14-19Q-2-15 10-19M-7-32Q0-29 5-32', 'none', S(2, '#6b4020')) + both(s => E(s * 7, -13, 0, 0, L)) },
    bed: { s: [170, 92], seat: [-3, -54, .62, -90], back: () => R(-84, -92, 12, 92, 5, '#a86b3c') + R(72, -62, 11, 62, 5, '#a86b3c') + R(-74, -58, 148, 16, 6, '#fff') + E(-52, -63, 20, 9, '#fff'), front: o => (o.inner ? P('M-28-42V-72Q-20-88 0-86H60Q76-84 74-60V-42z', '#5aa9e6') + P('M-28-74Q-20-88-6-87V-42H-28z', '#e6f3fd') : P('M-28-42V-62H74V-42z', '#5aa9e6') + R(-28, -62, 18, 20, 2, '#e6f3fd')) + R(-76, -46, 150, 12, 4, '#c98a52') },
    toilet: { s: [76, 84], seat: [12, -26, .8], back: () => R(-38, -84, 24, 50, 5, '#fff', S(2, '#5b6b7d')) + P('M-34-76h-8', 'none', S(4, '#8fa2b5')) + P('M-16-42L-10-80Q-6-86 0-80L-4-42z', '#e8eff5', S(2, '#5b6b7d')), front: () => `<g ${S(2, '#5b6b7d')}>${P('M-20-38H40Q38-16 20-12L22-2H-14L-10-14Q-20-22-20-38z', '#fff')}${R(-22, -44, 64, 8, 4, '#e8eff5')}</g>` },
    sock: { s: [38, 48], front: c => P('M-13-47H7V-24Q8-19 14-16 20-10 15-4 10 0 0-2L-11-9Q-16-13-14-22z', c) + P('M-13-47H7V-38H-13.500z', '#fff') + P('M12-17Q5-14 6-2M-14-20Q-7-16-9-8', 'none', S(1.600)) },
    underpants: { s: [60, 40], front: c => P('M-28-38H28L29-20Q14-18 9-2H-9Q-14-18-29-20z', c) + P('M-28-38H28V-31H-28.500z', '#fff') + both(s => P(`M${s * 28}-22Q${s * 13}-20 ${s * 7}-3`, 'none', S(1.600))) },
    pie: { s: [66, 42], front: () => P('M-28-22Q-26-40 0-40 26-40 28-22z', '#e39a3b') + P('M-14-37L-6-24M-2-40L8-24M12-38L20-25M14-37L4-24M0-40L-10-24M-14-36L-22-25', 'none', S(3, '#ffd58a')) + P('M-31-22Q-31-28-25-26-19-31-13-26-6-31 0-26 6-31 13-26 19-31 25-26 31-28 31-22 31-18 27-18H-27Q-31-18-31-22z', '#f2b75c') + P('M-27-18H27L20-2H-20z', '#b9c6d2') },
    carrot: { s: [32, 60], front: () => `<g transform="translate(0 -1)">${P('M0-40Q-9-46-8-56-1-53 0-46 0-55 5-59 7-50 2-44 8-51 13-50 10-42 2-39z', '#3fae3a', S(1.600, '#257a24'))}${P('M-12-37Q0-44 12-37L4-3Q0 2-4-3z', '#ff8a1f', S(2, '#c4570a'))}${P('M-9-30h7M3-22h6M-6-15h6', 'none', S(1.800, '#c4570a'))}</g>` },
    tractor: { s: [132, 128], seat: [-24, -40, .64], back: () => P('M-50-46V-118M8-46V-118', 'none', S(5)) + R(-52, -112, 62, 60, 3, GLASS, NO + ' opacity=".6"'), front: (o, c) => R(-60, -126, 78, 11, 5, c) + P('M42-58V-92', 'none', S(8)) + P('M42-58V-92', 'none', S(4, '#9aa5b0')) + P('M-54-54H10L14-62H54Q62-60 62-44V-22H-54z', c) + P('M24-48h26M24-40h26M24-32h26', 'none', S(2)) + E(58, -46, 4, 5, '#fff6c0') + wheel(-34, -29, 28) + wheel(46, -16, 16) },
    bus: { s: [172, 104], seat: [54, -26, .52], win: R(32, -86, 44, 42, 6, GLASS), def: 'yellow', front: (o, c) => R(-84, -102, 168, 88, 14, c) + [-74, -40, -6].map(x => R(x, -84, 27, 32, 5, GLASS)).join('') + (o.inner ? '' : R(32, -86, 44, 42, 6, GLASS)) + P('M-84-36H84', 'none', S(3, '#fff')) + E(80, -28, 4, 5, '#fff6c0') + wheel(-48, -14, 14) + wheel(44, -14, 14), over: true },
    car: { s: [156, 78], seat: [-12, -24, .7], def: 'blue', back: () => P('M22-44L40-76', 'none', S(5, '#8fa2b5')) + R(-48, -62, 16, 26, 6, '#8a5a35'), front: (o, c) => P('M-76-18V-36Q-74-48-56-47L20-46Q34-46 40-44 74-42 77-26V-18Q76-13 70-13H-70Q-76-13-76-18z', c) + P('M-32-45V-18M14-45V-18M4-36h6', 'none', S(2)) + E(72, -31, 4, 5.500, '#fff6c0') + R(-79, -20, 158, 7, 3, '#cfd8e0') + wheel(-46, -15, 15) + wheel(46, -15, 15) },
    train: { s: [164, 116], seat: [-46, -34, .56], win: R(-70, -92, 48, 46, 4, GLASS), def: 'green', front: (o, c) => P('M34-68V-100M26-100H58L54-112H30z', '#4d5663') + R(30, -100, 24, 36, 2, '#4d5663') + R(-18, -72, 88, 48, 14, c) + E(8, -76, 10, 9, '#ffd23f') + R(-78, -104, 64, 82, 5, c) + (o.inner ? '' : R(-70, -92, 48, 46, 4, GLASS)) + R(-84, -112, 76, 11, 5, '#4d5663') + E(70, -50, 6, 7, '#fff6c0') + P('M60-24L82-6H56z', '#8fa2b5') + R(-78, -28, 142, 10, 3, '#4d5663') + wheel(-54, -15, 15) + wheel(-16, -11, 11) + wheel(12, -11, 11) + wheel(40, -11, 11), over: true },
    boat: { s: [150, 136], seat: [-30, -22, .74], def: 'red', back: () => P('M22-30V-134', 'none', S(5, '#8a5a35')) + P('M28-128Q66-86 64-50H28z', '#fff') + P('M20-134L2-126 20-118z', '#ffd23f'), front: (o, c) => P('M-74-44H74Q68-6 44-4H-46Q-68-8-74-44z', c) + P('M-72-36H72', 'none', S(4, '#fff')) + P('M-78 0q10-9 20 0 10-9 20 0 10-9 20 0 10-9 20 0 10-9 20 0 10-9 20 0 10-9 20 0 8-8 16 0', 'none', S(4, '#5aa9e6')) },
    fireengine: { s: [172, 116], seat: [54, -26, .52], win: R(32, -86, 42, 42, 6, GLASS), front: o => R(-84, -76, 110, 60, 5, '#e8402f') + R(22, -96, 62, 80, 9, '#e8402f') + (o.inner ? '' : R(32, -86, 42, 42, 6, GLASS)) + R(40, -106, 22, 11, 5, '#2d7ff9') + `<g ${S(3.500, '#8fa2b5')}>${P('M-86-96L14-84M-86-84L16-74M-74-94v11M-56-92v11M-38-90v11M-20-88v11M-2-86v11')}</g>` + P('M-84-40H84', 'none', S(6, '#fff')) + R(-72, -68, 26, 20, 3, '#cfd8e0') + `<circle cx="-22" cy="-56" r="10" fill="#ffd23f"/><circle cx="-22" cy="-56" r="4" fill="#8a5a35"/>` + E(80, -28, 4, 5, '#fff6c0') + wheel(-50, -15, 15) + wheel(48, -15, 15), over: true },
    rocket: { s: [100, 172], seat: [0, -56, .6], win: `<circle cx="0" cy="-98" r="25" fill="${GLASS}"/>`, def: 'white', front: (o, c) => P('M-14-24Q-18-8 0 0 18-8 14-24z', '#ffb020') + both(s => P(`M${s * 26}-62Q${s * 48}-48 ${s * 46}-14L${s * 24}-28z`, c === '#e8402f' ? '#ffd23f' : '#e8402f')) + P('M0-170Q40-134 36-84 34-44 22-22H-22Q-34-44-36-84-40-134 0-170z', c) + P('M0-170Q18-154 27-134H-27Q-18-154 0-170z', c === '#e8402f' ? '#ffd23f' : '#e8402f') + (o.inner ? '' : `<circle cx="0" cy="-98" r="25" fill="${GLASS}"/>`), ring: `<circle cx="0" cy="-98" r="25" fill="none" ${S(8)}/><circle cx="0" cy="-98" r="25" fill="none" ${S(4, '#cfd8e0')}/>`, over: true }
  };
  /* one thing, on 0,0; inner: a drawing of a character for its seat; o.tilt: turned (fell in) */
  function thing(id, col, inner, o = {}) {
    const t = T[id], c = COL[col] || COL[t.def] || (id === 'sock' ? '#7fb8f0' : id === 'underpants' ? '#ffffff' : id === 'tractor' ? COL.green : '');
    const [sx, sy, ss, sr] = t.seat || [];
    const who = inner ? `<g ${at(sx, sy + (o.dy || 0), ss * (o.k || 1), (sr || 0) + (o.tilt || 0))}>${inner}</g>` : '';
    const f = t.front.length === 2 ? t.front({ inner }, c) : t.front(t.back || !c ? { inner } : c);
    const mid = t.over ? f + (inner ? t.win + hole(t.win, who) + t.win.replace(/fill="[^"]*"/, 'fill="none"') : '') + (t.ring || '') : (t.back ? t.back() : '') + who + f;
    return `<g ${S()}>${mid}</g>`;
  }
  const ROWS = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [3, 2], 6: [3, 3], 7: [4, 3], 8: [4, 4], 9: [5, 4], 10: [5, 5] };
  /* n of a thing in tidy rows, bottom middle on 0,0 */
  function cluster(id, n, col) {
    const [w, h] = T[id].s, g = n > 1 ? 7 : 0, rows = ROWS[n], items = [];
    rows.forEach((c, r) => { for (let i = 0; i < c; i++) items.push([(i - (c - 1) / 2) * (w + g), -(rows.length - 1 - r) * (h + g)]) });
    return { w: rows[0] * (w + g) - g, h: rows.length * (h + g) - g, html: items.map(([x, y]) => `<g transform="translate(${x} ${y})"><g data-m="i">${thing(id, col)}</g></g>`).join('') };
  }
  const fit = (c, w, h, max = 1) => Math.min(max, w / c.w, h / c.h);

  /* the picture on an answer button */
  function pic({ id, n, col }) {
    const svg = (x, y, w, h, s) => `<svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">${s}</svg>`;
    if (G.isChar(id)) return svg(-57, -142, 118, 146, figure(id));
    const c = cluster(id, n || 1, col), w = Math.max(c.w, 62) + 8, h = Math.max(c.h, 62) + 8;
    return svg(-w / 2, -c.h - (h - c.h) / 2, w, h, c.html);
  }

  /* ---- the scenes: 360 x 216, the ground at y = 187 ---- */
  const SW = 360, SH = 216, Y = 187;
  const m = (name, x, y, s, inner, r = 0) => `<g ${at(x, y, s, r)}><g data-m="${name}">${inner}</g></g>`;
  const HEART = 'M0 0Q-15-10-12-19-7-26 0-18 7-26 12-19 15-10 0 0z';
  const heart = s => P(HEART, '#f0435f', S(1.500 / s, '#a81f3a'));
  const note = P('M0 0V-22L14-26V-5', 'none', S(3, '#5b3aa8')) + E(-4, 0, 5, 4, '#5b3aa8', NO) + E(10, -5, 5, 4, '#5b3aa8', NO);
  const speed = (x, y) => `<g ${S(3.500, '#ffffff')} opacity=".85">${P(`M${x} ${y}h-26M${x + 5} ${y + 16}h-36M${x} ${y + 32}h-22`)}</g>`;
  const dust = (x, y) => `<g fill="#fff" opacity=".85">${E(x, y - 7, 9, 7, '#fff')}${E(x - 12, y - 5, 6, 5, '#fff')}${E(x - 4, y - 14, 5, 5, '#fff')}</g>`;
  const splat = (c, l) => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${L}" stroke-width="1.200"/>`).join('');
  const star = (x, y, r, f = '#ffd23f') => P(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}` }).join('') + 'z', f, S(1.500));
  const stink = (x, y) => `<g ${S(3, '#8a9a3a')}>${P(`M${x} ${y}q-6-6 0-12t0-12M${x + 13} ${y - 4}q-6-6 0-12t0-12`)}</g>`;
  const moon = P('M20-14A17 17 0 1 0 20 14 14 14 0 1 1 20-14z', '#ffe58a', S(1.500, '#b98a1c'));
  const top = id => id === 'rabbit' ? 132 : id === 'grandma' ? 119 : 116; // how high a character is

  /* hops from (dx, dy) to where it is drawn */
  const hops = (dx, n = 4, h = 18, r = 6) => Array.from({ length: n * 2 + 1 }, (_, i) => ({ transform: `translate(${(dx * (1 - i / (2 * n))).toFixed(1)}px,${i % 2 ? -h : 0}px) rotate(${i % 2 ? r : 0}deg)` }));
  const POP = [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1.25)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }];
  const SHAKE = [0, -5, 5, -4, 4, 0].map(x => ({ transform: `translateX(${x}px)` }));
  const NOD = [0, 9, 0, 9, 0, 9, 0].map(x => ({ transform: `rotate(${x}deg)` }));
  /* one animation per name: the wait before a second one would hide the first (fill backwards) */
  const a = (name, k, d, delay = 0, e = 'ease-in-out') => ({ m: name, k, d, delay, e });

  const DO = {
    /* the thief (a mask) pulls a cart away from the owner, or pulls the vehicle itself */
    steal(z) {
      const veh = G.THINGS[z.obj].kind === 'vehicle', c = cluster(z.obj, G.count(z), z.col), own = z.of;
      const x = own ? 172 : 236, s = veh ? fit(c, own ? 132 : 200, own ? 112 : 150, 1.2) : fit(c, 124, 96, 1.15);
      const cart = veh ? '' : `<g ${S()}>${R(-68, -21, 136, 9, 4, '#c98a52')}${wheel(-42, -9, 9)}${wheel(42, -9, 9)}</g>`;
      const rope = P(`M${88} ${Y - 40}Q${100} ${Y - 14} ${x - (veh ? T[z.obj].s[0] * s / 2 : 68)} ${Y - 18}`, 'none', S(3, '#8a5a35'));
      return { html: (own ? m('b', 304, Y, .92, figure(own, { f: 'oei', arms: 'up' })) : '') + `<g data-m="t">${rope}${m('o', x, veh ? Y : Y - 21, s, c.html)}${cart && `<g transform="translate(${x} ${Y})">${cart}</g>`}${m('a', 62, Y, .98, figure(z.who, { mask: 1, f: 'grijns' }), -5)}</g>`,
        anim: [a('t', hops(own ? 88 : 150, 4, 7, 0), 1500), a('a', hops(0, 4, 9, -6), 1500), ...(own ? [a('b', SHAKE, 500, 1100)] : [])] };
    },
    chase: z => ({ html: speed(66, 96) + dust(68, Y) + dust(214, Y) + m('a', 118, Y, 1.05, figure(z.who, { f: 'grijns', arms: 'fwd' }), 9) + m('b', 272, Y, 1.05, figure(z.at, { f: 'oei', arms: 'up' }), 7),
      anim: [a('b', hops(-300, 6, 16, 5), 1500), a('a', hops(-300, 6, 16, 5), 1500, 200)] }),
    hide(z) {
      if (G.isChar(z.at)) return { html: m('a', 134, Y - 2, .92, figure(z.who, { f: 'open' }), -13) + m('b', 206, Y, 1.32, figure(z.at)),
        anim: [a('a', [{ transform: 'translate(-190px,0)' }, { transform: 'translate(-120px,-14px)', offset: .15 }, { transform: 'translate(-60px,0)', offset: .3 }, { transform: 'translate(62px,0) rotate(13deg)', offset: .5 }, { transform: 'translate(62px,0) rotate(13deg)', offset: .75 }, { transform: 'none' }], 1900)] };
      if (z.at === 'bed') return { html: m('a', 192, Y - 17, .66, figure(z.who, { f: 'open' }), 90) + `<g ${at(166, Y, 1.55)}><g ${S()}>${T.bed.back()}${T.bed.front({})}</g></g>`,
        anim: [a('a', [{ transform: 'translate(0,-260px)' }, { transform: 'translate(0,-190px)', offset: .25 }, { transform: 'translate(0,90px)', offset: .6 }, { transform: 'translate(0,90px)', offset: .8 }, { transform: 'none' }], 1900)] };
      const [w, h] = T[z.at].s, s = Math.min(1.35, 210 / w, 158 / h), x = 205, left = x - w * s / 2;
      return { html: m('a', left + (z.at === 'rocket' ? -2 : z.at === 'toilet' ? -6 : 0), Y - 2, .92, figure(z.who), -14) + `<g ${at(x, Y, s)}>${thing(z.at, z.col)}</g>`,
        anim: [a('a', [{ transform: 'translate(-150px,0)' }, { transform: 'translate(-90px,-14px)', offset: .15 }, { transform: 'translate(-40px,0)', offset: .3 }, { transform: 'translate(64px,0) rotate(14deg)', offset: .5 }, { transform: 'translate(64px,0) rotate(14deg)', offset: .75 }, { transform: 'none' }], 1900)] };
    },
    fart: z => ({ html: m('c', 176, Y - 34, 1, `<g ${S(2, '#6f7d2c')}>${P('M2 6Q14-22 34-18 38-52 68-44 92-58 104-34 132-32 126-6 138 18 112 24 98 42 76 30 56 42 44 24 16 26 2 6z', '#c3cf6a')}</g><g ${S(3, '#8a9a3a')}>${P('M46-6q8-10 18 0t18 0M54 12q8-10 18 0t18 0')}</g>`) + m('s', 0, 0, 1, stink(250, 96)) + m('a', 118, Y, 1.22, figure(z.who, { f: 'grijns', arms: 'up' }), -7),
      anim: [a('a', [...SHAKE.map((k, i) => ({ ...k, offset: i * .08 })), { transform: 'translate(-6px,-26px) rotate(-8deg)', offset: .6 }, { transform: 'none' }], 1300), a('c', [{ transform: 'scale(0)' }, { transform: 'scale(1.2)', offset: .55 }, { transform: 'scale(.94)', offset: .8 }, { transform: 'none' }], 1000, 500), a('s', [{ opacity: 0 }, { opacity: 1 }], 400, 1200)] }),
    fall(z) {
      const id = z.at, s = { cake: 1.5, poop: 1.75, toilet: 1.35 }[id], c = { cake: '#ff8fc8', poop: '#9a6336', toilet: '#7cc7f2' }[id], x = 178;
      const [sx, sy, ss] = T[id].seat, dots = id === 'toilet' ? [[238, 86, 6], [256, 104, 5], [250, 66, 4], [146, 62, 0]] : [[92, 124, 8], [104, 96, 6], [262, 118, 8], [252, 88, 6], [80, 152, 5], [280, 146, 6]];
      return { html: `<g ${at(x, Y, s)}><g ${S()}>${T[id].back ? T[id].back() : ''}</g></g>` + `<g ${at(x + sx * s, Y + (sy - (id === 'poop' ? 8 : id === 'cake' ? 18 : 2)) * s, ss * s * (id === 'cake' ? .86 : id === 'poop' ? .72 : .84) * Math.min(1, 116 / top(z.who)), id === 'toilet' ? 12 : 20)}><g data-m="a">${figure(z.who, { f: 'oei', arms: 'up' })}</g></g>` + `<g ${at(x, Y, s)}><g data-m="b"><g ${S()}>${T[id].front({})}</g></g></g>` + m('s', 0, 0, 1, splat(c, dots)),
        anim: [a('a', [{ transform: 'translate(-60px,-210px) rotate(-340deg)' }, { transform: 'translate(0,8px)', offset: .75 }, { transform: 'translate(0,-10px)', offset: .87 }, { transform: 'none' }], 1100, 0, 'ease-in'), a('b', [{ transform: 'none' }, { transform: 'scale(1.1,.85)' }, { transform: 'scale(.97,1.05)' }, { transform: 'none' }], 450, 820), a('s', [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'translateY(-14px)', offset: .5 }, { opacity: 1, transform: 'none' }], 600, 820)] };
    },
    step(z) {
      const id = z.at, s = { cake: .82, poop: 1.05, pie: 1.15 }[id], c = { cake: '#ff8fc8', poop: '#9a6336', pie: '#f2b75c' }[id], flat = { cake: .7, poop: .72, pie: .8 }[id];
      const x = 178, big = 1.12;
      return { html: m('a', x - 18, Y - 9, big, figure(z.who, { f: 'oei', arms: 'up' }), -9) + `<g transform="translate(${x + 5} ${Y})"><g data-m="b"><g transform="scale(${s * 1.1} ${s * flat})">${thing(id)}</g></g></g>` + m('s', 0, 0, 1, splat(c, [[116, 184, 5], [136, 170, 4], [240, 176, 6], [256, 160, 4], [228, 156, 4]]) + (id === 'poop' ? stink(250, 142) : '')),
        anim: [a('a', hops(-190, 4, 16, 5), 1200), a('b', [{ transform: `scaleY(${1 / flat})` }, { transform: 'scale(1.15,.8)' }, { transform: 'none' }], 350, 1100), a('s', POP.map(k => ({ opacity: k.opacity })), 300, 1150)] };
    },
    kiss: z => ({ html: m('a', 134, Y, 1.22, figure(z.who, { f: 'kus' }), 8) + m('b', 226, Y, 1.22, figure(z.at, { f: 'open' }), -5) + m('h', 180, 62, 1.5, heart(1.5)) + m('h', 146, 32, .8, heart(.8)) + m('h', 216, 34, .9, heart(.9)),
      anim: [a('a', [{ transform: 'translate(-90px,0)' }, { transform: 'translate(-45px,-16px)', offset: .25 }, { transform: 'translate(-16px,0) rotate(-6deg)', offset: .5 }, { transform: 'translate(8px,0) rotate(4deg)', offset: .75 }, { transform: 'none' }], 1100), a('b', SHAKE, 400, 900), a('h', POP, 500, 950)] }),
    dance: z => ({ html: m('n', 48, 70, 1.2, note) + m('n', 306, 60, 1.2, note) + m('n', 178, 40, 1, note) + m('a', 126, Y, 1.14, figure(z.who, { arms: 'up', f: 'open' }), -10) + m('b', 234, Y, 1.14, figure(z.at, { arms: 'up', f: 'open' }), 10),
      anim: [a('a', [0, 22, 0, 22, 0].map((r, i) => ({ transform: `translate(${i % 2 ? 12 : 0}px,${i % 2 ? -16 : 0}px) rotate(${r}deg)` })), 1800), a('b', [0, -22, 0, -22, 0].map((r, i) => ({ transform: `translate(${i % 2 ? 12 : 0}px,${i % 2 ? -16 : 0}px) rotate(${r}deg)` })), 1800), a('n', POP, 500, 200)] }),
    /* a napkin and an open mouth, the food on a table; the owner looks on */
    eat(z) {
      const c = cluster(z.obj, G.count(z), z.col), own = z.of, x = own ? 180 : 216, s = fit(c, own ? 122 : 170, 92, 1.25);
      return { html: (own ? m('b', 306, Y, .92, figure(own, { f: 'oei', arms: 'up' })) : '') + m('a', own ? 74 : 86, Y, 1.12, figure(z.who, { f: 'hap', bib: 1, arms: 'fwd' }), 6)
        + `<g ${S()}>${R(x - (own ? 64 : 92), Y - 50, own ? 128 : 184, 10, 4, '#c98a52')}${both(d => R(x + d * (own ? 50 : 76) - 4, Y - 40, 8, 40, 2, '#a86b3c'))}</g>` + m('o', x, Y - 50, s, c.html) + `<g fill="#e0a55c">${[[102, 128], [112, 134], [106, 142]].map(([cx, cy]) => `<circle cx="${cx + (own ? 0 : 12)}" cy="${cy - 6}" r="2.600"/>`).join('')}</g>`,
        anim: [a('a', NOD, 1500), a('i', [{ transform: 'none' }, { transform: 'translateY(-7px) rotate(5deg)' }, { transform: 'none' }, { transform: 'translateY(-7px) rotate(-5deg)' }, { transform: 'none' }], 1300, 100), ...(own ? [a('b', SHAKE, 500, 900)] : [])] };
    },
    jump(z) {
      const ch = G.isChar(z.at), [w, h] = ch ? [70, top(z.at)] : T[z.at].s, s = Math.min(1, 150 / w, 76 / h), k = Math.min(.8, 96 / top(z.who)), y = Y - h * s - 11;
      return { html: P(`M46 ${Y - 6}Q${70} ${y - 40} 140 ${y - 26}`, 'none', S(3.500, '#fff') + ' stroke-dasharray="2 9"') + `<g ${at(180, Y, s)}>${ch ? figure(z.at, { f: 'oei' }) : thing(z.at, z.col)}</g>` + m('a', 184, y, k, figure(z.who, { arms: 'up', f: 'open' }), 8),
        anim: [a('a', [{ transform: `translate(-190px,${(Y - y) / k}px)` }, { transform: `translate(-170px,${(Y - y) / k + 0}px) scaleY(.85)`, offset: .2 }, { transform: 'translate(-90px,20px) rotate(-14deg)', offset: .6 }, { transform: 'translate(0,-8px)', offset: .88 }, { transform: 'none' }], 1400, 0, 'ease-out')] };
    },
    drive(z) {
      const [w, h] = T[z.obj].s, s = Math.min(1.5, 250 / w, 168 / Math.max(h, z.obj === 'car' ? 112 : 0));
      return { html: speed(52, 110) + dust(48, Y) + m('v', 194, Y, s, thing(z.obj, z.col, figure(z.who, { f: 'open' }))),
        anim: [a('v', Array.from({ length: 9 }, (_, i) => ({ transform: `translate(${-250 * (1 - i / 8) ** 1.5}px,${i % 2 ? -4 : 0}px)` })), 1700, 0, 'linear')] };
    },
    /* a nightcap, closed eyes and the moon */
    sleep(z) {
      const id = z.at, [w, h] = T[id].s, s = Math.min(1.5, 250 / w, 166 / Math.max(h, { car: 118, toilet: 122, boat: 136 }[id] || 0)), who = figure(z.who, { f: 'dicht', cap: 1 });
      return { html: `<rect width="${SW}" height="${SH}" fill="#1a2550" opacity=".34"/>` + m('n', 322, 40, 1.1, moon) + star(40, 38, 7) + star(82, 66, 5) + star(246, 24, 5) + m('v', 176, Y, s, thing(id, z.col, `<g data-m="a">${who}</g>`)),
        anim: [a('a', [{ transform: 'none' }, { transform: 'scale(1.04)' }, { transform: 'none' }, { transform: 'scale(1.04)' }, { transform: 'none' }], 2000), a('n', POP, 600)] };
    },
    throw(z) {
      const n = G.count(z), t = T[z.obj].s, s = Math.min(.95, 46 / Math.max(...t)) * (n > 3 ? .86 : 1), ax = 62, bx = 282, bs = z.at === 'elephant' ? .86 : 1;
      /* along an arc; the last one hits */
      const items = Array.from({ length: n }, (_, i) => { const q = n === 1 ? .78 : .22 + i * .6 / (n - 1), x = ax + (bx - ax) * q, y = 118 - Math.sin(q * Math.PI) * 78 + (n > 4 && i % 2 ? 40 : 0); return { x, y, r: -18 + i * 13 } });
      return { html: m('a', ax, Y, 1.02, figure(z.who, { arms: 'fwd', f: 'grijns' }), -8) + m('b', bx, Y, bs, figure(z.at, { arms: 'up', f: 'oei' }), 10) + m('s', 245, 88, 1, star(0, 0, 21))
        + items.map((p, i) => `<g ${at(+p.x.toFixed(1), +p.y.toFixed(1), +s.toFixed(3), p.r)}><g data-m="i${i}"><g transform="translate(0 ${t[1] / 2})">${thing(z.obj, z.col)}</g></g></g>`).join(''),
        anim: [a('a', [{ transform: 'none' }, { transform: 'rotate(-16deg)' }, { transform: 'rotate(12deg)' }, { transform: 'none' }], 700), ...items.map((p, i) => a('i' + i, [{ transform: `rotate(${-p.r}deg) translate(${(ax + 20 - p.x) / s}px,${(130 - p.y) / s}px) rotate(-200deg)`, opacity: 0 }, { opacity: 1, offset: .1 }, { transform: 'none', opacity: 1 }], 750, 300 + (n - 1 - i) * 110, 'ease-out')), a('s', POP, 300, 950 + n * 60), a('b', SHAKE, 450, 950 + n * 60)] };
    },
    hat(z) {
      const n = G.count(z), pants = z.obj === 'underpants', s = pants ? 1 : z.obj === 'cake' ? .72 : 1, h = T[z.obj].s[1] * s, stepY = pants ? 24 : h;
      const base = { frog: 101, crocodile: 101, grandma: 108, rabbit: 97 }[z.who] || 98, all = base - 14 + h + (n - 1) * stepY, k = Math.min(1.24, 170 / Math.max(all, top(z.who)));
      return { html: `<g ${at(180, Y, +k.toFixed(3))}><g data-m="a">${figure(z.who, { arms: 'up', f: 'open' })}${Array.from({ length: n }, (_, i) => `<g ${at(0, -(base - (pants ? 14 : 8)) - i * stepY, s)}><g data-m="i${i}">${thing(z.obj, z.col)}</g></g>`).join('')}</g></g>`,
        anim: [a('a', [{ transform: 'none' }, { transform: 'scaleY(.94)' }, { transform: 'translateY(-10px)' }, { transform: 'none' }], 700, 700 + n * 180), ...Array.from({ length: n }, (_, i) => a('i' + i, [{ transform: 'translateY(-220px) rotate(-40deg)' }, { transform: 'translateY(6px)', offset: .8 }, { transform: 'none' }], 700, i * 180, 'ease-in'))] };
    }
  };
  const BACK = `<rect width="${SW}" height="${SH}" class="gzSky"/><path d="M0 176Q90 160 180 172T360 168V216H0z" class="gzGras"/>`;
  function scene(z) {
    const r = DO[z.act](z);
    return { html: `<svg viewBox="0 0 ${SW} ${SH}" aria-hidden="true">${BACK}<g class="gzAct">${r.html}</g></svg>`, anim: r.anim };
  }
  /* -> a promise for the end; nothing moves with reduced motion */
  function play(svg, anim) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !svg.animate) return Promise.resolve();
    const all = anim.flatMap(x => [...svg.querySelectorAll(`[data-m="${x.m}"]`)].map(el => el.animate(x.k, { duration: x.d, delay: x.delay, easing: x.e, fill: 'backwards' })));
    return Promise.all(all.map(x => x.finished)).then(() => { }, () => { });
  }
  return { pic, scene, play };
})();
