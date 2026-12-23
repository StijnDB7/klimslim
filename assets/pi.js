/* Hidden reward scene "pi", for the game Pi (pi.html): the rabbit on an endless row of stepping stones in a stream.
   One stone per pair of digits; the view moves along, so the rabbit stays at the same place on the screen.
   The stones up to where the rabbit is show their pair (the path behind it is the number pi); a stone further on stays blank,
   also when the rabbit has been there before: it would give the answer away.
   A flag stands on the furthest stone ever; from there on it moves along, the first time with a short cheer.
   Every 5 stones something small grows on the bank. Only the stones in view are in the page, so a long path stays quick.
   Never in the chooser (hidden). Not like the other scenes: there is no finish (steps = the number of pairs we have), and
   down() goes 3 stones back. fox() is the joke after a mistake: the fox jumps out of the water and nips the rabbit's behind
   (or peeks first, or misses and falls flat; a still picture with reduced motion). lamp(i, on) puts a light bulb on stone i: reached with a hint.
   up({flag: false}) hops without the flag following (a stone reached with a hint is not a record yet).
   Reward(el, {game: 'pi', steps, pairs: ['14', ...], best: () => the furthest stone (read at a reset), back: pos => the stone after a mistake})
   Needs reward.js and rabbit.js (the drawing of the rabbit and the carrot) first. */
(function () {
  const GROUND = 192, GAP = 66, RX = 208, RS = 1.35; // RX: where the rabbit stands in the view, room for 3 stones behind it and 2 ahead

  const CSS = `
#hill[data-reward=pi]{aspect-ratio:400/230}
.piPath text{font-family:var(--read);font-weight:700;fill:#1d2b3a}
.piFlag{transform-box:fill-box;transform-origin:0 50%;animation:wave 1.4s ease-in-out infinite alternate}
.piWave{animation:piWave 3.2s ease-in-out infinite alternate}
@keyframes piWave{to{transform:translateX(9px)}}
.piCheer{opacity:0;transition:opacity .2s}.piCheer.on{opacity:1}
.piPath .piCheer text{font-family:var(--ui);fill:#fff;stroke:#1d2b3a;stroke-width:5;paint-order:stroke;stroke-linejoin:round}
#hill[data-reward=pi] .count{top:8px;bottom:auto}
.piPath .say text{fill:#fff}.piPath .rbSay text{fill:#e23b2e}
.piBulb{pointer-events:none}
.piBit{display:none}.piBit.on{display:inline}
.piFoxRing{fill:none;stroke:#fff;stroke-width:2;opacity:0}
`;
  function addCss() {
    if (document.getElementById('pi-css')) return;
    const s = document.createElement('style'); s.id = 'pi-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  const FLOWER = '<path d="M0,2 Q-1,-6 0,-13 M0,-3 Q5,-4 6,-8" fill="none" stroke="#2f8a35" stroke-width="2" stroke-linecap="round"/><g transform="translate(0,-16)" fill="#ff9ec7"><circle cx="0" cy="-4.4" r="3.6"/><circle cx="4.2" cy="-1.3" r="3.6"/><circle cx="2.6" cy="3.6" r="3.6"/><circle cx="-2.6" cy="3.6" r="3.6"/><circle cx="-4.2" cy="-1.3" r="3.6"/><circle r="3" fill="#ffd23f"/></g>';
  const MUSHROOM = '<path d="M-3.4,-9 L-4,1 Q0,3.4 4,1 L3.4,-9Z" fill="#fff6e6"/><path d="M-11,-8 Q-10,-20 0,-20 Q10,-20 11,-8 Q0,-5 -11,-8Z" fill="#e8483b"/><g fill="#fff"><circle cx="-4.6" cy="-12" r="1.9"/><circle cx="1.6" cy="-16" r="1.8"/><circle cx="5.6" cy="-10.6" r="1.6"/></g>';
  /* things that repeat along the way: each strip is drawn 3 times next to each other and moves modulo its width */
  const strip = (id, w, one) => `<g id="${id}">${[-1, 0, 1].map(k => `<g transform="translate(${k * w} 0)">${one}</g>`).join('')}</g>`;
  const FARW = 400, NEARW = 330;
  const FAR = `<path d="M0,140 C60,120 120,122 200,136 C270,148 330,122 400,140 L401,190 L0,190Z" style="fill:var(--far1)"/><use href="#pine" x="70" y="131"/><use href="#pine" x="84" y="130"/><use href="#tree" x="215" y="142"/><use href="#pine" x="330" y="137"/>`;
  const TUFTS = [[14, 164], [52, 171], [96, 162], [131, 170], [170, 163], [214, 172], [246, 164], [281, 170], [312, 162]]
    .map(([x, y], i) => i % 3 === 1 ? `<circle cx="${x}" cy="${y}" r="1.8" fill="${['#fff', '#ffe066', '#ff9ec7'][(i / 3 | 0) % 3]}"/>` : `<path d="M${x},${y} q1,-6 2,-.5 q1.4,-7 2.4,0 q1,-5 2.2,.5" fill="none" stroke-width="1.4" stroke-linecap="round" style="stroke:var(--tuft)" opacity=".75"/>`).join('');
  const RIPPLES = [[20, 238], [92, 246], [150, 235], [226, 244], [290, 237]].map(([x, y]) => `<path d="M${x},${y} q7,-4 14,0 t14,0" />`).join('');

  const SVG = (kit, draw) => `
<svg class="rbRace piPath" viewBox="0 43 360 207" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>${kit.SKY_DEFS}
  <clipPath id="piFoxClip"><rect x="-300" y="0" width="1000" height="208"/></clipPath>
  <linearGradient id="gMeadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hillTop)"/><stop offset="1" style="stop-color:var(--hillBot)"/></linearGradient>
</defs>
<g transform="translate(0 34)">${kit.SKY}</g>
${strip('piFar', FARW, FAR)}
<rect x="-5" y="152" width="370" height="100" fill="url(#gMeadow)"/>
<path d="M-5,152 H365" stroke-width="3" style="stroke:var(--hillLight)" opacity=".8"/>
${strip('piNear', NEARW, TUFTS)}
<g id="piSide"></g>
<rect x="-5" y="183" width="370" height="70" style="fill:light-dark(#7cc4ec,#27477c)"/>
<path d="M-5,183 H365" stroke-width="3" style="stroke:light-dark(#d9f1ff,#4a6da8)"/>
<g class="piWave" fill="none" stroke-width="2" stroke-linecap="round" style="stroke:light-dark(#d9f1ff,#4a6da8)">${strip('piRip', NEARW, RIPPLES)}</g>
<g id="piWorld"><path id="piBank" d="M-400,176 H-52 Q-30,190 -44,212 Q-34,236 -58,252 H-400Z" fill="url(#gMeadow)"/><g id="piStones"></g>
<g id="piFlag"><line y2="-62" stroke="#7a5532" stroke-width="3" stroke-linecap="round"/><circle cy="-63" r="2.8" fill="#ffc928"/><path class="piFlag" d="M1,-61 C9,-64 16,-57 27,-59 L22,-51.5 L27,-44 C16,-42 9,-49 1,-46Z" style="fill:var(--no)" stroke="#1d2b3a" stroke-width=".6"/></g></g>
<g clip-path="url(#piFoxClip)"><g id="piFox" style="display:none">${draw.fox()}
  <g class="piBit" id="piFluff" transform="translate(24 -14)"><circle r="3" fill="#fff"/><circle cx="2.6" cy="1" r="2.2" fill="#fff"/><circle cx="-1" cy="2.4" r="2" fill="#fff"/></g>
  <g class="piBit" id="piCarrotBit" transform="translate(23 -13) rotate(18)"><path d="M-1,0 l-5,-3.4 M-1,0 l-5.4,.8 M-1,0 l-3.6,4" stroke="#3fae3a" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M-1,-2.4 L10,0 L-1,2.4Z" fill="#ff8a1f"/></g>
</g></g>
<ellipse id="rbShadow" rx="16" ry="3.4" fill="#000" opacity=".18"/>
<g id="rabbit">${draw.rabbit()}</g>
<g id="piSplash" opacity="0" fill="#fff"><ellipse class="piFoxRing" cy="0" rx="18" ry="4"/><circle cx="-16" cy="-6" r="2.4"/><circle cx="-9" cy="-13" r="2"/><circle cx="12" cy="-10" r="2.2"/><circle cx="18" cy="-4" r="1.8"/><circle cx="2" cy="-16" r="1.8"/></g>
<g id="piCheer" class="piCheer" transform="translate(180 92)"><text text-anchor="middle" font-size="30" font-weight="700">Nieuw record!</text></g>
</svg>`;

  function create(host, opts, kit) {
    const { sleep, tween } = kit, draw = Reward.scene('rabbit').draw;
    const pairs = opts.pairs || [], best = opts.best || (() => 0), back = opts.back || (p => Math.max(0, p - 3)), steps = pairs.length;
    draw.css(); addCss();
    host.innerHTML = SVG(kit, draw) + '<span class="count"></span>';
    const svg = host.querySelector('svg'), q = s => svg.querySelector(s), count = host.querySelector('.count');
    const rabbit = q('#rabbit'), shadow = q('#rbShadow'), world = q('#piWorld'), stonesG = q('#piStones'), side = q('#piSide'), flagG = q('#piFlag'), cheer = q('#piCheer');
    const foxEl = q('#piFox'), splash = q('#piSplash'), bits = [q('#piFluff'), q('#piCarrotBit')];
    const lamps = new Set(); // stones reached with a hint, not counted yet
    let drag = true;         // does the flag follow the rabbit on this hop
    let fixed = 0, pos = 0, moving = false, at = 0, flag = 0, first = true, cheerTimer = 0; // at: where the rabbit is now, in stones; first: no cheer yet in this game
    const cls = (add, ...c) => c.forEach(n => rabbit.classList.toggle(n, add));
    const put = (el, x, y, s) => el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})${s || ''}`);

    /* the stones in view: made when they come in, removed when they are gone */
    const stones = new Map(), NS = 'http://www.w3.org/2000/svg';
    const g = (parent, html) => { const e = document.createElementNS(NS, 'g'); e.innerHTML = html; parent.appendChild(e); return e };
    function stone(i) {
      const w = 27 + (i * 7) % 4, el = g(stonesG, `<ellipse cy="33" rx="${w + 5}" ry="7" fill="#fff" opacity=".35"/>
        <path d="M${-w},2 Q${-w - 2},33 ${-w + 7},34 H${w - 7} Q${w + 2},33 ${w},2Z" fill="#d3cabb"/><ellipse cy="1" rx="${w}" ry="7.5" fill="#f1eadd"/>
        <text y="27.5" text-anchor="middle" font-size="${i ? 23 : 26}"></text>
        <g class="piBulb" transform="translate(${w - 9} -6)" style="display:none"><circle r="9.5" fill="#fff" stroke="#1d2b3a" stroke-width="1.2"/><path d="M-3.4,3.6 H3.4 M-2.4,6 H2.4" stroke="#1d2b3a" stroke-width="1.4" stroke-linecap="round"/><path d="M-4.2,.6 Q-5.6,-3 -2.6,-5.4 Q0,-7.4 2.6,-5.4 Q5.6,-3 4.2,.6 Q3,2.4 2.6,3.6 H-2.6 Q-3,2.4 -4.2,.6Z" fill="#ffd23f" stroke="#1d2b3a" stroke-width="1"/></g>`);
      put(el, i * GAP, GROUND);
      const kind = i && i % 5 === 0 ? (i / 5) % 3 : -1;
      const extra = kind < 0 ? null : g(side, kind === 1 ? draw.carrot(false) : kind === 2 ? FLOWER : MUSHROOM);
      const s = { el, text: el.querySelector('text'), bulb: el.querySelector('.piBulb'), extra, i };
      stones.set(i, s); label(s); return s;
    }
    const label = s => { s.text.textContent = !s.i ? '3,' : s.i <= pos ? pairs[s.i - 1] : ''; s.bulb.style.display = lamps.has(s.i) ? '' : 'none' };
    function view(x, lift, flip) {
      at = x;
      const cam = x * GAP - RX, mid = Math.round(x), mod = (v, m) => ((v % m) + m) % m;
      put(world, -cam, 0);
      put(q('#piFar'), -mod(cam * .3, FARW), 0); put(q('#piNear'), -mod(cam, NEARW), 0); put(q('#piRip'), -mod(cam, NEARW), 0);
      for (let i = Math.max(0, mid - 4); i <= Math.min(steps, mid + 3); i++) if (!stones.has(i)) stone(i);
      for (const [i, s] of stones) {
        if (i < mid - 5 || i > mid + 4) { s.el.remove(); if (s.extra) s.extra.remove(); stones.delete(i) }
        else if (s.extra) put(s.extra, i * GAP - cam + 33, 174, ' scale(1.25)');
      }
      put(rabbit, RX, GROUND - lift, ` scale(${flip ? -RS : RS} ${RS})`);
      put(shadow, RX, GROUND + 1, ` scale(${Math.max(.45, 1 - lift / 60).toFixed(3)})`);
      const f = drag ? Math.max(flag, x) : flag; flagG.style.display = f > 0 ? '' : 'none'; put(flagG, f * GAP + 21, GROUND);
    }
    function say() {
      count.textContent = `Steen ${pos}` + (flag > pos ? ` · vlag op ${flag}` : '');
      for (const s of stones.values()) label(s);
    }
    const hop = (to, ms, h, flip) => { const a = at; return tween(ms, k => { const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; view(a + (to - a) * e, Math.sin(Math.PI * k) * h, flip) }) };
    function record() { // the flag moves along from here; a short cheer, nothing waits for it
      first = false; clearTimeout(cheerTimer);
      cheer.classList.add('on'); cls(true, 'rb-party');
      cheerTimer = setTimeout(() => { cheer.classList.remove('on'); if (!host.classList.contains('won')) cls(false, 'rb-party') }, 1500);
    }

    const api = {
      get pos() { return pos }, get steps() { return steps }, get busy() { return moving },
      async up(o) {
        if (moving || pos >= steps) return pos >= steps;
        const fl = !(o && o.flag === false); // the flag follows, unless the stone does not count yet (a hint)
        moving = true; cls(false, 'rb-idle', 'rb-plaster'); cls(true, 'rb-hop'); drag = fl;
        await hop(pos + 1, 330, 20);
        cls(false, 'rb-hop'); pos++; drag = true;
        if (fl && pos > flag) { const had = flag; flag = pos; if (had && first) record(); else first = false }
        say(); moving = false;
        return pos >= steps;
      },
      async down() { // 3 stones back, or a shake of the head at the start
        if (moving) return;
        moving = true; cls(false, 'rb-idle', 'rb-party');
        const to = back(pos);
        if (to === pos) { cls(true, 'rb-rub'); await sleep(500); cls(false, 'rb-rub') }
        while (pos > to) { cls(true, 'rb-hop'); const n = pos - 1; await hop(n, 260, 12, true); pos = n; say() }
        cls(false, 'rb-hop'); view(pos, 0); say(); moving = false;
      },
      lamp(i, on) { if (on) lamps.add(i); else lamps.delete(i); const s = stones.get(i); if (s) label(s) },
      /* the fox: out of the water behind the rabbit, a nip, and back in. About a second; nothing else moves meanwhile */
      async fox() {
        if (moving) return;
        moving = true; cls(false, 'rb-idle', 'rb-party', 'rb-munch');
        const fx = RX - 46, UNDER = 262, TOP = 200, r = Math.random(), kind = r < .2 ? 'miss' : r < .45 ? 'peek' : 'bite';
        const place = (y, rot) => put(foxEl, fx, y, ` scale(1.25)${rot ? ` rotate(${rot})` : ''}`);
        const ring = on => { splash.setAttribute('opacity', on); put(splash, fx, 208) };
        const bit = bits[Math.random() < .5 ? 0 : 1];
        foxEl.style.display = ''; foxEl.setAttribute('class', ''); bits.forEach(b => b.classList.remove('on')); place(UNDER);
        const jump = (ms, from, to, high) => tween(ms, k => place(from + (to - from) * k - Math.sin(Math.PI * k) * high));
        if (kit.reduce()) { // a still picture: the fox next to the rabbit, the rabbit surprised
          place(TOP + 8); cls(true, 'rb-ouch'); foxEl.classList.add('fox-giggle'); if (kind !== 'miss') bit.classList.add('on');
          await new Promise(res => { fixed = setTimeout(res, 1000) });
        } else if (kind === 'miss') { // too high: the fox goes over the rabbit's rear and falls flat in the water
          ring(1); foxEl.classList.add('fox-giggle');
          await tween(560, k => place(UNDER - Math.sin(Math.PI * k) * 86, k > .5 ? -80 * (k - .5) * 2 : 0)); // and splash, flat on his nose
          cls(true, 'rb-party'); await sleep(260); cls(false, 'rb-party');
        } else {
          if (kind === 'peek') { place(224); ring(1); await sleep(380); } // only ears and eyes above the water
          ring(1); await jump(kind === 'peek' ? 220 : 300, kind === 'peek' ? 224 : UNDER, TOP, 0);
          foxEl.classList.add('fox-bite'); await sleep(110);
          cls(true, 'rb-ouch'); try { navigator.vibrate && navigator.vibrate(30) } catch (e) { }
          const up = tween(340, k => view(at, Math.sin(Math.PI * k) * 30)); // the rabbit jumps up
          await sleep(120); foxEl.classList.remove('fox-bite'); foxEl.classList.add('fox-giggle'); bit.classList.add('on');
          await up; view(at, 0); cls(false, 'rb-ouch'); await sleep(120);
          await tween(230, k => place(TOP + (UNDER - TOP) * k * k)); // and down again
        }
        clearTimeout(fixed); ring(0); foxEl.style.display = 'none'; foxEl.setAttribute('class', ''); cls(false, 'rb-ouch');
        moving = false;
      },
      win(text) { cls(false, 'rb-idle'); cls(true, 'rb-party'); kit.party(host, text) },
      reset() {
        kit.clearParty(host); clearTimeout(cheerTimer); cheer.classList.remove('on');
        cls(false, 'rb-party', 'rb-hop', 'rb-rub', 'rb-plaster', 'rb-idle');
        clearTimeout(fixed); foxEl.style.display = 'none'; foxEl.setAttribute('class', ''); splash.setAttribute('opacity', 0); cls(false, 'rb-ouch'); lamps.clear(); drag = true;
        pos = 0; moving = false; flag = Math.max(0, best() | 0); first = true; view(0, 0); say();
      },
      setSteps() { }, idleWalk() { cls(true, 'rb-idle') }
    };
    api.reset();
    return api;
  }
  Reward.register('pi', { name: 'Pi', hidden: true, create });
})();
