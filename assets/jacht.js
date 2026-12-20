/* De vossenjacht: the end of a challenge (uitdaging.html). A winter scene (the world of the snowball fight, assets/snowball.js,
   whatever the date): the fox pops up from behind the snow walls, the snow heap under the tree, the cabin's roof and its chimney,
   or dashes across the field. The child taps where to throw; a snowball flies there in a short arc.
   Every throw costs one snowball, hit or miss; the hunt ends when the basket is empty. The last ball is a giant one: double points.
   Points: popping up 10, running 20, the golden fox (rare, quick) 50, every third hit in a row +10, the rabbit (by mistake) 0 and "Hé!".
   A hit fox gets a face full of snow and a silly look; nobody gets hurt.
   It builds up: by the share of snowballs thrown (not the clock) the fox stays shorter and more foxes show at the same time
   (LEVELS below, all the numbers in one place); the 3-4 view is milder, with a bigger fox. Taps count generously (at least 64 px around him).
   One throw hits at most one fox (the nearest to the tap).
   One time for the whole hunt (T), moved by requestAnimationFrame only: it stands still in a background tab and after 20 s without
   a touch (Reward.quiet(), the battery rule), and goes on at the next touch. With reduced motion the fox appears and disappears
   at once, a runner jumps instead of sliding, and the ball lands at once.
   Jacht.create(host, {age, total, state, change(state, info), end(state)}): state {left, score, throws, hits, streak} goes on
   from where it was (a reload); change() is called after each throw so the page can keep it. Needs reward.js and snowball.js. */
window.Jacht = (() => {
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
  const f1 = n => n.toFixed(1);

  /* hiding places: x, base (below it he is out of sight), vis (what covers him starts here), size, facing, how far he comes up */
  const SPOTS = {
    wallL: { x: 92, base: 386, vis: 326, s: 1.8, f: 1, up: 16 },
    wallR: { x: 268, base: 386, vis: 326, s: 1.8, f: -1, up: 16 },
    tree: { x: 290, base: 262, vis: 249, s: 1.3, f: -1, up: 4 },
    roof: { x: 62, base: 228, vis: 157, s: 1.3, f: 1, up: 41, clipX: 46 },
    chimney: { x: 124.2, base: 122.4, vis: 122.4, s: .8, f: -1, up: -13 }
  };
  const LANE = 306, RUN_S = 1.3;
  /* how it builds up, per age view. LEVELS: one step for each part of the snowballs thrown (the share thrown so far is < `to`):
       up   = how long a fox stays in sight (ms), run = how long a runner takes to cross (ms),
       max  = foxes in sight at the same time, gap = the pause before the next one [min, max] (ms).
     The rest is the same the whole hunt: gold = the golden fox stays this long, rise = popping up and sinking, m = size, pad = extra tap edge. */
  const LEVELS = {
    5: [
      { to: 1 / 3, up: 1800, run: 3200, max: 1, gap: [400, 800] },
      { to: 2 / 3, up: 1400, run: 2600, max: 2, gap: [300, 700] },
      { to: 1.01, up: 1000, run: 2000, max: 3, gap: [200, 500] }
    ],
    3: [
      { to: 1 / 3, up: 3000, run: 4800, max: 1, gap: [700, 1300] },
      { to: 2 / 3, up: 2400, run: 4000, max: 2, gap: [600, 1100] },
      { to: 1.01, up: 1800, run: 3400, max: 2, gap: [500, 900] }
    ]
  };
  const PACE = {
    5: { gold: 1150, rise: 260, m: 1, pad: 12 },
    3: { gold: 1900, rise: 360, m: 1.25, pad: 20 }
  };
  /* spots that must not be used together (their tap areas or drawings would touch); a runner crosses in front of the low spots */
  const CLASH = { wallR: ['tree'], tree: ['wallR'], roof: ['chimney'], chimney: ['roof'] };
  const LOW = ['wallL', 'wallR', 'tree'];
  const BOX = { fox: [-20, 17, 60], rabbit: [-14, 13, 66] }; // the drawing around his feet: left, right, height

  const CSS = `
.hj{position:relative;overflow:hidden;touch-action:manipulation;cursor:pointer;-webkit-tap-highlight-color:transparent}
.hj>svg{display:block;width:100%;height:100%}
.hjActor.rb .hjFox,.hjActor:not(.rb) .hjRb{display:none}
.hjGlint{display:none}.hjActor.gold .hjGlint{display:inline}
.hjGlint use{transform-box:fill-box;transform-origin:50% 50%;animation:hjTw .5s ease-in-out infinite alternate}
.hjGlint use:nth-child(2){animation-delay:-.25s}
@keyframes hjTw{to{transform:scale(.4);opacity:.4}}
.hjActor.run .sb-bob{animation:sbBob .11s ease-in-out infinite alternate}
.hjActor.run .sb-lean{transform:rotate(10deg)}
.hjSay{opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.hjSay.go{animation:hjSay 1.1s ease-out forwards}
@keyframes hjSay{0%{opacity:0;transform:scale(.3)}18%{opacity:1;transform:scale(1.12)}30%{transform:scale(1)}75%{opacity:1;transform:translateY(-6px)}100%{opacity:0;transform:translateY(-14px)}}
@media (prefers-reduced-motion:reduce){.hjSay.go{opacity:1}}
.hjSay text{font-family:var(--ui);font-weight:700;paint-order:stroke;stroke:#1d2b3a;stroke-linejoin:round}`;

  /* the gold of the golden fox: his own colours, warmed to gold */
  const GOLD = '<filter id="hjGold" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".5 .5 .2 0 .15  .4 .42 .15 0 .08  .08 .1 .05 0 0  0 0 0 1 0"/></filter>';

  function wall(cx, base, w, h) {
    const l = cx - w / 2, r = cx + w / 2, t = base - h;
    let d = `M${f1(l)},${base} L${f1(l + 1)},${f1(t + 5)} Q${f1(l + 1)},${f1(t)} ${f1(l + 7)},${f1(t)} Q${f1(l + w * .25)},${f1(t - 3.4)} ${f1(cx - w * .08)},${f1(t + .5)} Q${f1(cx + w * .12)},${f1(t - 3.4)} ${f1(r - w * .22)},${f1(t)} Q${f1(r - 1)},${f1(t - 1)} ${f1(r - 1)},${f1(t + 5)} L${f1(r)},${base}Z`;
    let seam = '';
    const row = 13;
    for (let i = 1; i * row < h - 4; i++) seam += `M${f1(l + 2)},${f1(base - i * row)} H${f1(r - 2)}`;
    for (let i = 0; i * row < h - 4; i++) { const y0 = base - i * row, y1 = Math.max(t + 3, y0 - row); for (const k of i % 2 ? [.3, .7] : [.15, .5, .85]) seam += `M${f1(l + w * k)},${f1(y0)} V${f1(y1)}` }
    return `<path d="${d}" style="fill:var(--sbWall);stroke:var(--sbShade)" stroke-width="1.2"/><path d="${seam}" fill="none" style="stroke:var(--sbShade)" stroke-width="1"/>`;
  }
  const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><use href="#sbPine"/></g>`;
  const clip = (id, sp) => `<clipPath id="hjC-${id}"><rect x="${sp.clipX || -60}" y="-80" width="${480 - (sp.clipX || -60) - 60}" height="${sp.base + 80}"/></clipPath>`;
  const holder = id => `<g clip-path="url(#hjC-${id})"><g id="hjH-${id}"></g></g>`;
  const say = (id, size, fill) => `<g id="${id}"><g class="hjSay"><text text-anchor="middle" font-size="${size}" fill="${fill}" stroke-width="${(size / 5).toFixed(1)}"></text></g></g>`;

  function scene() {
    const S = window.Sneeuw;
    return `<svg viewBox="0 -60 360 460" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Een winterlandschap met sneeuwmuurtjes, een boom en een huisje met een schoorsteen. De vos verstopt zich.">
<defs>${S.DEFS}${GOLD}${Object.entries(SPOTS).map(([id, sp]) => clip(id, sp)).join('')}</defs>
<rect x="-60" y="-100" width="480" height="540" fill="url(#sbSky)"/>
<g class="sbNight" fill="#fff">${[[30, 40], [72, 86], [118, 30], [160, 64], [206, 22], [236, 96], [262, 40], [330, 110], [20, 120], [140, 104], [190, 120], [100, 60], [300, 20], [50, -30], [150, -10], [250, -40], [320, -20], [10, -50], [200, -55]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? .9 : 1.3}"/>`).join('')}</g>
<g transform="translate(302 66)"><circle r="34" fill="url(#sbMoonG)" class="sbNight"/><g style="opacity:calc(.5 + var(--stars) / 1.8)"><circle r="14" style="fill:var(--sbMoon)"/><circle cx="-4" cy="-3" r="3" fill="#000" opacity=".06"/><circle cx="4.6" cy="4" r="2.2" fill="#000" opacity=".06"/></g></g>
<g style="fill:var(--sbCloud)" opacity=".85"><ellipse cx="60" cy="-12" rx="22" ry="7"/><ellipse cx="72" cy="-18" rx="12" ry="8"/><ellipse cx="110" cy="84" rx="28" ry="9"/><ellipse cx="125" cy="76" rx="16" ry="11"/><ellipse cx="96" cy="80" rx="11" ry="7"/><ellipse cx="236" cy="50" rx="20" ry="6.5"/><ellipse cx="248" cy="45" rx="11" ry="7.5"/></g>
<path d="M-20,170 C40,146 110,144 170,156 C230,168 280,140 340,146 C360,148 380,150 400,148 L400,420 L-20,420Z" style="fill:var(--sbFar)"/>
${pine(176, 160, .8)}${pine(192, 157, .95)}${pine(208, 160, .7)}${pine(336, 150, .85)}${pine(352, 154, .7)}${pine(12, 166, .8)}
<path d="M-20,206 C60,192 140,200 210,197 C280,194 330,204 400,196 L400,420 L-20,420Z" style="fill:var(--sbMid)"/>
${holder('roof')}${holder('chimney')}
<g transform="translate(92 228) scale(2.3)">${S.CABIN}</g>
${pine(170, 232, 1.3)}${pine(214, 230, 1.05)}
${pine(290, 260, 2.5)}
${holder('tree')}
<path d="M246,264 Q250,247 270,248 Q290,240 308,249 Q330,248 336,264Z" style="fill:var(--sbWall);stroke:var(--sbShade)" stroke-width="1.2"/>
<path d="M-20,270 C80,262 260,274 400,264 L400,420 L-20,420Z" fill="url(#sbField)"/>
<g fill="#fff" opacity=".9">${[[30, 300], [150, 290], [196, 318], [232, 296], [340, 292], [56, 340], [180, 360], [330, 350]].map(([x, y]) => `<use href="#star5" transform="translate(${x} ${y}) scale(.4)"/>`).join('')}</g>
<g id="hjH-run"></g>
${holder('wallL')}${holder('wallR')}
${wall(SPOTS.wallL.x, SPOTS.wallL.base, 118, 60)}${wall(SPOTS.wallR.x, SPOTS.wallR.base, 118, 60)}
<path d="M-20,392 C60,384 120,394 180,388 C250,382 310,394 400,386 L400,420 L-20,420Z" style="fill:var(--sbSnow1);stroke:var(--sbShade)" stroke-width="1"/>
<g id="hjPark" display="none"><g id="hjActor" class="hjActor"><g class="hjBody">
  <g class="hjFox">${S.FOX}</g><g class="hjRb">${S.RABBIT}</g>
  <g class="hjGlint" fill="#fff6b0"><use href="#star5" transform="translate(-16 -58) scale(1.1)"/><use href="#star5" transform="translate(20 -44) scale(.9)"/><use href="#star5" transform="translate(-22 -26) scale(.8)"/></g>
</g></g></g>
<g id="hjPuff"><g class="sbPuff" fill="#fff">${[[-10, -4, 7], [0, -10, 8], [10, -4, 7], [-6, 5, 6], [6, 5, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g></g>
${say('hjWord', 17, '#fff')}${say('hjPts', 15, '#ffd23f')}${say('hjMore', 11, '#bfe3ff')}
<g id="hjBall" opacity="0"><circle r="7" fill="#fff" stroke="#9fb6d4" stroke-width="1.2"/><circle cx="-2.2" cy="-2.2" r="2.2" fill="#e3eefa"/></g>
</svg>${S.SNOW}`;
  }

  function create(host, opts) {
    window.Sneeuw.addCss();
    if (!document.getElementById('jacht-css')) { const s = document.createElement('style'); s.id = 'jacht-css'; s.textContent = CSS; document.head.appendChild(s) }
    host.classList.add('hj', 'sb-world');
    host.innerHTML = scene();
    const svg = host.querySelector('svg'), q = s => svg.querySelector(s);
    const tpl = q('#hjActor'), park = q('#hjPark'), ballEl = q('#hjBall');
    tpl.remove();
    const P = PACE[opts.age === 3 ? 3 : 5], LV = LEVELS[opts.age === 3 ? 3 : 5], total = Math.max(1, opts.total | 0);
    const level = () => { const k = st.throws / total; return LV.find(l => k < l.to) || LV[LV.length - 1] };
    const st = Object.assign({ left: total, score: 0, throws: 0, hits: 0, streak: 0 }, opts.state || {});
    let T = 0, last = 0, raf = 0, sleeping = false, ended = false, ball = null, nextAt = 900, spawns = 0, lastSpot = '', endAt = 0;
    const acts = []; // the foxes in sight; each has its own drawing (el, body, fox)
    if (st.left <= 0) endAt = 1; // came back to a hunt that was already over

    const place = a => a.el.setAttribute('transform', `translate(${f1(a.x)} ${f1(a.y)}) scale(${(a.f * a.s).toFixed(3)} ${a.s.toFixed(3)})`);
    const pose = (a, ...c) => { a.body.setAttribute('class', 'hjBody ' + c.join(' ')) };
    function pop(id, x, y, t) {
      const g = q('#' + id), s = g.firstElementChild;
      g.setAttribute('transform', `translate(${f1(x)} ${f1(y)})`); s.querySelector('text').textContent = t;
      s.classList.remove('go'); void s.getBoundingClientRect(); s.classList.add('go');
      clearTimeout(s._t); s._t = setTimeout(() => s.classList.remove('go'), 1150);
    }

    /* a spot is free when nobody is there, nothing clashing is, and (while a runner crosses) it is not one of the low spots */
    const runner = () => acts.some(a => a.kind === 'run');
    const taken = id => acts.some(a => a.id === id || (CLASH[id] || []).includes(a.id));
    const freeSpots = () => Object.keys(SPOTS).filter(id => id !== lastSpot && !taken(id) && !(runner() && LOW.includes(id)));

    /* a new appearance: mostly the fox popping up, sometimes running; now and then the golden fox, or the rabbit by mistake */
    function spawn() {
      const lv = level(), k = st.throws / total, r = Math.random();
      let who = spawns >= 3 && r < .08 ? 'gold' : r < .2 ? 'rabbit' : 'fox';
      const canRun = who === 'fox' && !acts.length; // a runner crosses an empty field
      const run = canRun && Math.random() < .3, spots = freeSpots();
      if (!run && !spots.length) return;
      spawns++;
      const el = tpl.cloneNode(true), a = { el, body: el.firstElementChild, fox: el.querySelector('.hjFox'), who };
      el.setAttribute('class', 'hjActor' + (who === 'rabbit' ? ' rb' : '') + (who === 'gold' ? ' gold' : ''));
      if (who === 'gold') a.fox.setAttribute('filter', 'url(#hjGold)');
      pose(a);
      if (run) { // dashes across the field
        const ltr = Math.random() < .5;
        Object.assign(a, { kind: 'run', t0: T, dur: lv.run, x0: ltr ? -40 : 400, x1: ltr ? 400 : -40, x: ltr ? -40 : 400, y: LANE, s: RUN_S * P.m, f: ltr ? 1 : -1, vis: LANE, phase: 'run' });
        el.classList.add('run'); q('#hjH-run').appendChild(el);
      } else {
        const id = spots[Math.floor(Math.random() * spots.length)]; lastSpot = id;
        const sp = SPOTS[id], s = sp.s * P.m, h = (who === 'rabbit' ? BOX.rabbit : BOX.fox)[2] * s;
        Object.assign(a, { kind: 'pop', id, t0: T, up: who === 'gold' ? P.gold : lv.up, x: sp.x, hid: sp.base + h + 4, shown: sp.base - sp.up, y: sp.base + h + 4, s, f: sp.f, vis: sp.vis, phase: 'rise' });
        q('#hjH-' + id).appendChild(el);
      }
      acts.push(a); place(a);
      nextAt = T + lerp(lv.gap[0], lv.gap[1], Math.random()) + 250; // the next one comes a little later
    }
    function gone(a) {
      a.el.remove(); const i = acts.indexOf(a); if (i >= 0) acts.splice(i, 1);
      if (!acts.length) { const g = level().gap; nextAt = T + lerp(g[0], g[1], Math.random()) * (st.left > 0 ? 1 : 0) }
    }

    function update() {
      for (const a of acts.slice()) updateOne(a);
    }
    function updateOne(a) {
      const rise = reduce() ? 0 : P.rise;
      if (a.kind === 'pop' && (a.phase === 'rise' || a.phase === 'up' || a.phase === 'sink')) {
        const t = T - a.t0;
        if (t < rise) { a.phase = 'rise'; a.y = lerp(a.hid, a.shown, ease(t / rise)) }
        else if (t < rise + a.up) { a.phase = 'up'; a.y = a.shown }
        else if (t < 2 * rise + a.up) { a.phase = 'sink'; a.y = lerp(a.shown, a.hid, ease((t - rise - a.up) / rise)) }
        else return gone(a);
        place(a);
      } else if (a.phase === 'run') {
        let k = (T - a.t0) / a.dur;
        if (k >= 1) return gone(a);
        if (reduce()) k = Math.floor(k * 6) / 5; // jumps instead of sliding
        a.x = lerp(a.x0, a.x1, k); place(a);
      } else if (a.phase === 'hit') {
        const t = T - a.tHit;
        if (t > 850) {
          if (a.kind === 'run' || rise === 0) return gone(a);
          const k = Math.min(1, (t - 850) / rise); a.y = lerp(a.yHit, a.hid, ease(k)); place(a);
          if (k >= 1) return gone(a);
        }
      }
    }

    /* where is he, in scene units: the part that can be seen, made at least 64 px big, plus a generous edge */
    function hittable(a, p, giant) {
      if (a.phase === 'hit' || a.phase === 'locked') return false;
      const [l, r, h] = a.who === 'rabbit' ? BOX.rabbit : BOX.fox;
      const xs = [a.x + l * a.s * a.f, a.x + r * a.s * a.f];
      let x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = a.y - h * a.s, y2 = Math.min(a.y, a.vis);
      if (y2 - y1 < 3) return false;
      const px = 1 / (svg.getScreenCTM() || { a: 1 }).a, min = 64 * px, pad = (P.pad + (giant ? 14 : 0)) * px;
      if (x2 - x1 < min) { const c = (x1 + x2) / 2; x1 = c - min / 2; x2 = c + min / 2 }
      if (y2 - y1 < min) { const c = (y1 + y2) / 2; y1 = c - min / 2; y2 = c + min / 2 }
      return p.x >= x1 - pad && p.x <= x2 + pad && p.y >= y1 - pad && p.y <= y2 + pad;
    }
    function toScene(e) {
      const m = svg.getScreenCTM(); if (!m) return null;
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      return pt.matrixTransform(m.inverse());
    }

    function throwAt(e) {
      if (ended) return;
      if (sleeping) go();
      if (ball || st.left <= 0) return;
      const p = toScene(e); if (!p) return;
      st.left--; st.throws++;
      const giant = st.left === 0;
      let target = null, best = 1e9; // one throw hits at most one fox: the nearest to the tap
      for (const a of acts) if (hittable(a, p, giant)) { const d = Math.hypot(p.x - a.x, p.y - (a.y - 30 * a.s)); if (d < best) { best = d; target = a } }
      if (target) { target.phase = 'locked'; pose(target, 'p-oh'); target.el.classList.remove('run') } // he sees it coming and stands still
      ball = { x0: 180, y0: 420, x1: p.x, y1: p.y, t0: T, dur: reduce() ? 0 : 340, giant, target };
      opts.change && opts.change(st, { flying: true });
    }
    function moveBall() {
      const b = ball, k = b.dur ? Math.min(1, (T - b.t0) / b.dur) : 1;
      const x = lerp(b.x0, b.x1, k), y = lerp(b.y0, b.y1, k) - Math.sin(Math.PI * k) * 60;
      const sc = lerp(1.7, .55 + .5 * (b.y1 / 400), k) * (b.giant ? 2.1 : 1);
      ballEl.setAttribute('opacity', k < 1 ? 1 : 0);
      ballEl.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) scale(${sc.toFixed(2)}) rotate(${(k * 400).toFixed(0)})`);
      if (k >= 1) land();
    }
    function land() {
      const b = ball, a = b.target; ball = null;
      if (a && acts.includes(a)) {
        a.phase = 'hit'; a.tHit = T; a.yHit = a.y;
        const top = a.y - (a.who === 'rabbit' ? 70 : 64) * a.s;
        if (a.who === 'rabbit') { // oops: the rabbit, he is not cross, only surprised
          st.streak = 0; pose(a, 'p-face', 'p-oh');
          pop('hjWord', a.x, top - 4, 'Hé!');
        } else {
          const base = a.who === 'gold' ? 50 : a.kind === 'run' ? 20 : 10;
          st.streak++; st.hits++;
          const three = st.streak % 3 === 0, pts = (base + (three ? 10 : 0)) * (b.giant ? 2 : 1);
          st.score += pts;
          a.fox.querySelectorAll('.sbSp').forEach(s => s.classList.add('on')); pose(a, 'p-hit');
          pop('hjWord', a.x, top - 2, b.giant ? 'BOEM!' : ['PATS!', 'FLATS!', 'SPLASH!'][Math.floor(Math.random() * 3)]);
          pop('hjPts', a.x + (a.x > 300 ? -30 : 30), top + 16, '+' + pts);
          if (three || b.giant) pop('hjMore', a.x + (a.x > 300 ? -30 : 30), top + 30, b.giant ? 'reuzebal ×2' : '3 op een rij!');
          try { navigator.vibrate && navigator.vibrate(30) } catch (x) { }
        }
      } else {
        st.streak = 0;
        if (!reduce()) { const g = q('#hjPuff'); g.setAttribute('transform', `translate(${f1(b.x1)} ${f1(b.y1)}) scale(${b.giant ? 1.6 : .8})`); const c = g.firstElementChild; c.classList.remove('go'); void c.getBoundingClientRect(); c.classList.add('go') }
        if (a && a.phase === 'locked') { a.phase = 'hit'; a.tHit = T - 600; a.yHit = a.y }
      }
      if (st.left <= 0) endAt = T + 1300;
      opts.change && opts.change(st, { flying: false });
    }

    function tick() {
      if (ball) moveBall();
      update();
      if (!ended && st.left > 0 && acts.length < level().max && T >= nextAt) spawn();
      if (endAt && !ball && T >= endAt) finish();
    }
    function finish() {
      if (ended) return; ended = true; stop();
      opts.end && opts.end(st);
    }
    /* the clock: only while the page is seen and touched (battery) */
    const sleepy = () => document.hidden || (!ball && Reward.quiet() > 20000);
    function frame(now) {
      raf = 0;
      if (ended) return;
      if (sleepy()) { sleeping = true; opts.sleep && opts.sleep(true); return }
      T += Math.min(50, Math.max(0, now - last)); last = now;
      tick();
      raf = requestAnimationFrame(frame);
    }
    function go() {
      if (raf || ended) return;
      if (sleeping) { sleeping = false; opts.sleep && opts.sleep(false) }
      last = performance.now(); raf = requestAnimationFrame(frame);
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0 }
    const onVis = () => { if (!document.hidden && sleeping) go() };
    document.addEventListener('visibilitychange', onVis);
    host.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); throwAt(e) });

    return {
      start: go, stop,
      get state() { return Object.assign({}, st) },
      get playing() { return !!raf },
      destroy() { ended = true; stop(); document.removeEventListener('visibilitychange', onVis) }
    };
  }
  return { create };
})();
