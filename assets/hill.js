/* Reward scene "hill": a little hero climbs a hillside to a flag. Needs reward.js first. */
(function () {
  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const easeIn = k => k * k;
  const TRAIL = 'M14,212 C80,209 146,194 207,158 C256,130 298,90 336,77 C348,73 358,71 366,70';

  let SKY_DEFS = '', SKY = '';
  const SVG = (vb, par) => `
<svg viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">
<defs>
${SKY_DEFS}
  <linearGradient id="gHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hillTop)"/><stop offset="1" style="stop-color:var(--hillBot)"/></linearGradient>
  <linearGradient id="gMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--mid)"/><stop offset="1" style="stop-color:var(--hillBot)"/></linearGradient>
</defs>
${SKY}
<path d="M-10,172 C30,150 64,128 104,138 C140,148 166,112 210,102 C252,93 280,122 322,106 C352,96 380,98 410,92 L410,250 L-10,250Z" style="fill:var(--far1)"/>
<path d="M-10,196 C50,176 118,168 170,178 C230,189 300,154 410,150 L410,250 L-10,250Z" fill="url(#gMid)"/>
<use href="#pine" x="296" y="116"/><use href="#pine" x="309" y="113"/><use href="#pine" x="96" y="140"/><use href="#tree" x="128" y="176"/><use href="#tree" x="60" y="186"/><use href="#tree" x="196" y="176"/>
<path d="M-10,250 L-10,213 C70,211 140,197 205,161 C255,133 300,89 345,75 C365,69 385,68 410,68 L410,250Z" fill="url(#gHill)"/>
<path d="M-10,213 C70,211 140,197 205,161 C255,133 300,89 345,75 C365,69 385,68 410,68" fill="none" stroke-width="3" style="stroke:var(--hillLight)" opacity=".8"/>
<g id="deco"></g>
<path d="${TRAIL}" transform="translate(0,5)" fill="none" stroke-width="8" stroke-linecap="round" style="stroke:var(--dirt)" opacity=".75"/>
<path id="trail" d="${TRAIL}" fill="none" stroke="none"/>
<g id="stones"></g>
<g id="flag"><line x1="0" y1="0" x2="0" y2="-50" stroke="#7a5532" stroke-width="2.6" stroke-linecap="round"/><circle cy="-51" r="2.6" fill="#ffc928"/>
  <path id="flagCloth" d="M1,-49 C9,-52 16,-45 26,-47 L24,-34 C15,-32 9,-38 1,-35Z" fill="#ff4f45"/><path d="M8,-45 l1.6,3.3 3.6,.4-2.7,2.4.8,3.6-3.3-1.8-3.3,1.8.8-3.6-2.7-2.4 3.6-.4z" fill="#fff" opacity=".9"/></g>
<g id="hero">
  <ellipse cx="0" cy="1.5" rx="10" ry="2.6" fill="#000" opacity=".18"/>
  <g id="heroBody">
    <g transform="translate(-3.4,-13)"><g class="legA"><line x1="0" y1="0" x2="0" y2="11" stroke-width="5" stroke-linecap="round" style="stroke:var(--pants)"/><ellipse cx="1.6" cy="12.6" rx="3.6" ry="2" fill="#1d2b3a"/></g></g>
    <g transform="translate(3.4,-13)"><g class="legB"><line x1="0" y1="0" x2="0" y2="11" stroke-width="5" stroke-linecap="round" style="stroke:var(--pants)"/><ellipse cx="1.6" cy="12.6" rx="3.6" ry="2" fill="#1d2b3a"/></g></g>
    <g transform="translate(-7.5,-25)"><g class="armA"><line x1="0" y1="0" x2="-1" y2="10" stroke-width="4.2" stroke-linecap="round" style="stroke:var(--coatD)"/><circle cx="-1" cy="11.2" r="2.4" style="fill:var(--skin)"/></g></g>
    <path d="M-7.5,-27 Q0,-30.5 7.5,-27 L9.5,-11.5 Q0,-8.5 -9.5,-11.5Z" style="fill:var(--coat)"/>
    <path d="M-1,-27 L-1,-10" stroke="#000" stroke-opacity=".12" stroke-width="1"/>
    <circle cx="1.6" cy="-21" r="1" fill="#fff" opacity=".8"/><circle cx="1.6" cy="-16" r="1" fill="#fff" opacity=".8"/>
    <g transform="translate(7.5,-25)"><g class="armB"><line x1="0" y1="0" x2="1" y2="10" stroke-width="4.2" stroke-linecap="round" style="stroke:var(--coat)"/><circle cx="1" cy="11.2" r="2.4" style="fill:var(--skin)"/></g></g>
    <path d="M-8,-28.5 Q0,-24.5 8,-28.5 L8,-25.5 Q0,-21.5 -8,-25.5Z" style="fill:var(--scarf)"/><path d="M4,-25 L7,-17 L3.5,-17.5Z" style="fill:var(--scarf)"/>
    <circle cx="0" cy="-38.5" r="11.2" style="fill:var(--skin)"/>
    <circle cx="-6.4" cy="-35.4" r="2.4" fill="#ff8f8f" opacity=".55"/><circle cx="6.4" cy="-35.4" r="2.4" fill="#ff8f8f" opacity=".55"/>
    <g class="eyes" fill="#1d2b3a"><ellipse cx="-3.9" cy="-39" rx="1.45" ry="1.95"/><ellipse cx="3.9" cy="-39" rx="1.45" ry="1.95"/><circle cx="-3.4" cy="-39.7" r=".5" fill="#fff"/><circle cx="4.4" cy="-39.7" r=".5" fill="#fff"/></g>
    <path class="m-smile" d="M-3,-34.4 Q0,-31.6 3,-34.4" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round"/>
    <path class="m-sad" d="M-2.6,-32.6 Q0,-35 2.6,-32.6" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round"/>
    <path class="m-big" d="M-3.6,-34.8 Q0,-29.4 3.6,-34.8Z" fill="#b8323a"/>
    <path d="M-11.4,-40.5 Q-11.6,-53 0,-53.2 Q11.6,-53 11.4,-40.5Z" style="fill:var(--hat)"/>
    <rect x="-12.2" y="-43.6" width="24.4" height="4.8" rx="2.4" style="fill:var(--hatL)"/>
    <circle cx="0" cy="-54.4" r="3.6" fill="#fff"/>
    <g id="dizzy" transform="translate(0,-58)"><g fill="#ffc928"><use href="#star5" x="-9" y="0" transform="scale(.7)"/><use href="#star5" x="10" y="-3" transform="scale(.6)"/><use href="#star5" x="0" y="6" transform="scale(.5)"/></g></g>
  </g>
</g>
</svg>`;

  function create(host, opts, kit) {
    const { reduce, sleep } = kit;
    ({ SKY_DEFS, SKY } = kit);
    // compact: the strip must still show the top of the hill (the flag, and the hero when he gets there),
    // so it is a bit taller than other compact scenes and, if a short screen squeezes it, it loses ground, not the top
    host.innerHTML = SVG(opts.compact ? '0 12 400 222' : '0 -40 400 280', opts.compact ? 'xMidYMin slice' : opts.whole ? 'xMidYMid slice' : 'xMidYMax slice') + '<span class="count"></span>';
    const svg = host.querySelector('svg'), trail = svg.querySelector('#trail'), hero = svg.querySelector('#hero');
    const count = host.querySelector('.count');
    const L = trail.getTotalLength(), a0 = L * .04, a1 = L * .9;
    let steps = Math.max(1, opts.steps || 8), pos = Math.min(Math.max(0, opts.pos | 0), steps), moving = false;
    const lenAt = i => a0 + (a1 - a0) * i / steps;

    // flag at end of trail
    const end = trail.getPointAtLength(L);
    svg.querySelector('#flag').setAttribute('transform', `translate(${end.x + 4} ${end.y + 2})`);

    // scattered grass + flowers below the hill surface (deterministic)
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    let deco = '';
    for (let i = 0; i < 46; i++) {
      const p = trail.getPointAtLength(rnd() * L), x = p.x + rnd() * 30 - 15, y = p.y + 14 + rnd() * 70;
      if (y > 238) continue;
      if (rnd() < .65) deco += `<path d="M${x.toFixed(1)},${y.toFixed(1)} q1,-5 2,-.5 q1,-6 2,0 q1,-4 2,.5" fill="none" stroke-width="1.2" stroke-linecap="round" style="stroke:var(--tuft)" opacity=".75"/>`;
      else deco += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="${['#fff', '#ffe066', '#ff9ec7'][i % 3]}"/>`;
    }
    deco += `<g transform="translate(22,226)"><circle r="12" style="fill:var(--tree1)"/><circle cx="12" cy="3" r="9" style="fill:var(--tree2)"/><circle cx="-4" cy="-3" r="1.5" fill="#ff6b6b"/><circle cx="8" cy="-2" r="1.5" fill="#ff6b6b"/></g>`;
    svg.querySelector('#deco').innerHTML = deco;

    function stones() {
      let s = '';
      for (let i = 0; i <= steps; i++) {
        const p = trail.getPointAtLength(lenAt(i));
        s += `<ellipse cx="${p.x.toFixed(1)}" cy="${(p.y + 4.5).toFixed(1)}" rx="${i === steps ? 7 : 5.5}" ry="2.3" style="fill:var(--stone)" opacity="${i <= pos ? .95 : .6}"/>`;
      }
      svg.querySelector('#stones').innerHTML = s;
    }
    function put(len) { const p = trail.getPointAtLength(len); hero.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) scale(1.3)`) }
    function label() { count.textContent = `${pos} / ${steps}` }
    function moveTo(i, ms, fn) {
      const a = lenAt(pos), b = lenAt(i);
      if (reduce() || ms === 0) { pos = i; put(b); return Promise.resolve() }
      return new Promise(res => {
        const t0 = performance.now();
        const f = t => { const k = Math.min(1, (t - t0) / ms); put(a + (b - a) * fn(k)); if (k < 1) requestAnimationFrame(f); else { pos = i; res() } };
        requestAnimationFrame(f);
      });
    }

    const api = {
      get pos() { return pos }, get steps() { return steps }, get busy() { return moving },
      async up() {
        if (moving || pos >= steps) return pos >= steps;
        moving = true; hero.classList.add('hero-walk');
        await moveTo(pos + 1, 550, ease);
        hero.classList.remove('hero-walk'); moving = false; stones(); label();
        return pos >= steps;
      },
      async down() {
        if (moving) return;
        moving = true; hero.classList.add('hero-fall');
        await sleep(reduce() ? 0 : 260);
        await moveTo(Math.max(0, pos - 1), 420, easeIn);
        stones(); label();
        await sleep(reduce() ? 0 : 250);
        hero.classList.remove('hero-fall');
        await sleep(reduce() ? 0 : 120);
        moving = false;
      },
      win(text) { hero.classList.add('hero-party'); kit.party(host, text) },
      reset() { kit.clearParty(host); hero.classList.remove('hero-party', 'hero-fall', 'hero-walk'); pos = 0; put(lenAt(0)); stones(); label() },
      setSteps(n) { steps = Math.max(1, n | 0); pos = Math.min(pos, steps); put(lenAt(pos)); stones(); label() },
      idleWalk() { hero.classList.add('hero-walk') }
    };
    put(lenAt(pos)); stones(); label();
    return api;
  }
  Reward.register('hill', { name: 'Mannetje', create });
})();
