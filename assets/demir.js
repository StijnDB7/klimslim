/* Reward scene "demir": Demir the ant builds a pyramid in the desert, by the Nile.
   Right answer: she puts down the block she carries (a new layer) and climbs onto it.
   Wrong answer: "oei!", the top layer slides off and she slips one layer down. At the finish the top turns gold.
   A hidden scene: never in the chooser on home and never remembered as the device's choice.
   Only the Demir sheets and Planeten ask for it (Reward(el, {game: 'demir'})), as a small surprise. Needs reward.js first. */
(function () {
  const GROUND = 214, CX = 222, HALF = 104, PH = 116; // pyramid: centre, half the base, height

  const CSS = `
.antLegs line{transform-box:fill-box;transform-origin:50% 0}
.ant-walk .antLegs .la{animation:antLeg .16s ease-in-out infinite alternate}
.ant-walk .antLegs .lb{animation:antLeg .16s ease-in-out infinite alternate-reverse}
@keyframes antLeg{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
.antAnt{transform-box:fill-box;transform-origin:0 100%;animation:antWave 1.4s ease-in-out infinite alternate}
@keyframes antWave{to{transform:rotate(-12deg)}}
#antBody{transition:transform .15s}
.ant-oops #antBody{transform:rotate(-14deg)}
.ant-oops .antEye{display:none}.antX{display:none}.ant-oops .antX{display:inline}
.antGrin{display:none}.ant-party .antGrin{display:inline}.ant-party .antSmile{display:none}
.ant-party #antBody{animation:antJump .42s cubic-bezier(.3,0,.5,1) infinite alternate}
@keyframes antJump{to{transform:translateY(-10px)}}
.antSay{opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.ant-oops .antOei,.ant-hup .antHup{animation:antPop .9s cubic-bezier(.2,1.6,.4,1) forwards}
@keyframes antPop{0%{opacity:0;transform:scale(0) rotate(-15deg)}25%{opacity:1;transform:scale(1.1) rotate(4deg)}75%{opacity:1;transform:scale(1)}100%{opacity:0;transform:translateY(-6px)}}
.pyrRow.ghost path{fill:none;stroke:#b8914f;stroke-dasharray:4 4;stroke-width:1.2;opacity:.55}
.pyrRow.ghost line{display:none}
[data-reward=demir].won .pyrRow.top path{fill:#ffd23f}
.pyrShine{opacity:0}[data-reward=demir].won .pyrShine{opacity:1;animation:antWave .6s ease-in-out infinite alternate}
`;
  function addCss() {
    if (document.getElementById('demir-css')) return;
    const s = document.createElement('style'); s.id = 'demir-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* Demir, facing right, feet at 0,0 (unit size; the group is scaled). Reddish brown, like iron ("demir"). */
  const ANT = `
<g id="antBody">
  <g class="antLegs" stroke="#5a2416" stroke-width="1.5" stroke-linecap="round">
    <line class="la" x1="-2" y1="-8" x2="-6" y2="0"/><line class="lb" x1="2" y1="-8" x2="1" y2="0"/><line class="la" x1="5" y1="-8" x2="8" y2="0"/>
  </g>
  <rect id="antBlock" x="-15" y="-25" width="17" height="10" rx="1.5" fill="#e8c27a" stroke="#a87b3c" stroke-width="1"/>
  <ellipse cx="-10" cy="-10" rx="7.5" ry="6" fill="#a8432b"/>
  <ellipse cx="-12" cy="-12" rx="3" ry="2" fill="#fff" opacity=".18"/>
  <circle cx="-2.4" cy="-9.4" r="1.8" fill="#8a3420"/>
  <ellipse cx="2.4" cy="-10.4" rx="4.6" ry="3.8" fill="#a8432b"/>
  <g class="antLegs" stroke="#7a2e1c" stroke-width="1.6" stroke-linecap="round">
    <line class="lb" x1="0" y1="-8" x2="-4" y2="0"/><line class="la" x1="3" y1="-8" x2="3" y2="0"/><line class="lb" x1="6" y1="-8" x2="10" y2="0"/>
  </g>
  <g fill="none" stroke="#5a2416" stroke-width="1.2" stroke-linecap="round">
    <path class="antAnt" d="M9,-20 Q7,-26 3,-28"/><path class="antAnt" d="M12,-20 Q14,-27 18,-28"/>
  </g>
  <circle cx="3" cy="-28" r="1.4" fill="#5a2416"/><circle cx="18" cy="-28" r="1.4" fill="#5a2416"/>
  <circle cx="11" cy="-15" r="6.4" fill="#b84d31"/>
  <circle cx="9.6" cy="-12.4" r="1.6" fill="#ff8f8f" opacity=".6"/>
  <g class="antEye"><circle cx="13" cy="-16.6" r="2.5" fill="#fff"/><circle cx="13.7" cy="-16.4" r="1.4" fill="#1d2b3a"/><circle cx="14.1" cy="-17" r=".45" fill="#fff"/></g>
  <path class="antX" d="M11.6,-18 L14.4,-15.4 M14.4,-18 L11.6,-15.4" stroke="#1d2b3a" stroke-width="1.1" stroke-linecap="round"/>
  <path class="antSmile" d="M13.4,-12.6 Q15.4,-11.2 16.8,-13" fill="none" stroke="#1d2b3a" stroke-width="1" stroke-linecap="round"/>
  <path class="antGrin" d="M12.8,-12.8 Q15,-9.6 17.2,-13Z" fill="#8a2a3a"/>
</g>
<g transform="translate(2,-40)"><g class="antSay antOei"><text text-anchor="middle" font-size="9" font-weight="700" fill="#fff" stroke="#1d2b3a" stroke-width="2.2" paint-order="stroke" style="font-family:var(--ui)">oei!</text></g></g>
<g transform="translate(4,-40)"><g class="antSay antHup"><text text-anchor="middle" font-size="9" font-weight="700" fill="#fff" stroke="#1d2b3a" stroke-width="2.2" paint-order="stroke" style="font-family:var(--ui)">hup!</text></g></g>`;

  const PALM = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0,0 Q-3,-20 3,-42" fill="none" stroke="#8a5a35" stroke-width="4" stroke-linecap="round"/>
  <g fill="#3fae3a"><path d="M3,-42 Q-14,-50 -24,-38 Q-12,-44 3,-40Z"/><path d="M3,-42 Q20,-52 30,-38 Q16,-45 3,-40Z"/>
  <path d="M3,-42 Q-6,-60 -18,-58 Q-6,-54 2,-41Z"/><path d="M3,-42 Q14,-60 24,-56 Q12,-52 4,-41Z"/></g>
  <circle cx="1" cy="-40" r="2.2" fill="#8a5a35"/><circle cx="5" cy="-39" r="2" fill="#8a5a35"/></g>`;

  const SVG = (vb, kit) => `
<svg viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>${kit.SKY_DEFS}
  <linearGradient id="gSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d79a"/><stop offset="1" stop-color="#e2b866"/></linearGradient>
  <linearGradient id="gStone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f1cf86"/><stop offset=".5" stop-color="#e6bd6c"/><stop offset=".5" stop-color="#d4a553"/><stop offset="1" stop-color="#c9984a"/></linearGradient>
</defs>
${kit.SKY}
<g opacity=".75"><path d="M28,186 L62,150 L96,186Z" style="fill:var(--far1)"/><path d="M70,186 L92,163 L114,186Z" style="fill:var(--far1)"/></g>
<path d="M-10,184 C60,174 130,180 200,176 C280,171 340,178 410,172 L410,300 L-10,300Z" fill="url(#gSand)"/>
<path d="M-10,184 C60,174 130,180 200,176 C280,171 340,178 410,172" fill="none" stroke="#fff3c9" stroke-width="2.5" opacity=".7"/>
${PALM(352, 190, 1)}${PALM(376, 196, .8)}${PALM(44, 200, .9)}
<g id="pyr"></g>
<path d="M-10,232 C90,226 200,236 300,229 C350,226 390,230 410,228 L410,300 L-10,300Z" fill="#5fb4e6"/>
<path d="M-10,232 C90,226 200,236 300,229 C350,226 390,230 410,228" fill="none" stroke="#d8f1ff" stroke-width="2" opacity=".8"/>
<g stroke="#d8f1ff" stroke-width="1.4" stroke-linecap="round" opacity=".7"><line x1="40" y1="246" x2="56" y2="246"/><line x1="150" y1="252" x2="170" y2="252"/><line x1="268" y1="244" x2="282" y2="244"/></g>
<g id="pyrShine" class="pyrShine" fill="#fff"><use href="#star5" transform="scale(.9)"/></g>
<ellipse id="antShadow" cx="0" cy="0" rx="11" ry="2.4" fill="#000" opacity=".16"/>
<g id="ant">${ANT}</g>
</svg>`;

  function create(host, opts, kit) {
    const { reduce, sleep, tween } = kit;
    addCss();
    const AS = opts.compact ? 1.1 : 1.3;
    host.innerHTML = SVG(opts.compact ? '0 60 400 180' : '20 30 360 252', kit) + '<span class="count"></span>';
    const svg = host.querySelector('svg'), q = s => svg.querySelector(s);
    const ant = q('#ant'), shadowEl = q('#antShadow'), pyr = q('#pyr'), block = q('#antBlock');
    const count = host.querySelector('.count');
    let steps = Math.max(1, opts.steps || 8), pos = Math.min(Math.max(0, opts.pos | 0), steps), moving = false;
    const h = () => PH / steps;                       // height of one layer
    const yAt = i => GROUND - i * h();                // top of layer i (0 = the ground)
    const half = y => HALF * (GROUND - y >= PH ? 0 : 1 - (GROUND - y) / PH);

    // one layer: a trapezoid (the top one is the point), with the joints of the blocks
    function rowPath(i) {
      const y0 = yAt(i), y1 = yAt(i + 1), a = half(y0), b = half(y1);
      let joints = '';
      if (i < steps - 1) {
        const n = Math.max(1, Math.round(a * 2 / 26));
        for (let k = 1; k < n; k++) {
          const x = CX - a + (2 * a) * (k + (i % 2 ? .5 : 0)) / n;
          if (x > CX - b + 2 && x < CX + b - 2) joints += `<line x1="${x.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#b8873f" stroke-width=".8" opacity=".6"/>`;
        }
      }
      return `<path d="M${(CX - a).toFixed(1)},${y0.toFixed(1)} L${(CX + a).toFixed(1)},${y0.toFixed(1)} L${(CX + b).toFixed(1)},${y1.toFixed(1)} L${(CX - b).toFixed(1)},${y1.toFixed(1)}Z" fill="url(#gStone)" stroke="#b8873f" stroke-width=".8"/>${joints}`;
    }
    function layout() {
      let s = '';
      for (let i = 0; i < steps; i++) s += `<g class="pyrRow${i >= pos ? ' ghost' : ''}${i === steps - 1 ? ' top' : ''}" data-i="${i}">${rowPath(i)}</g>`;
      pyr.innerHTML = s;
      q('#pyrShine').setAttribute('transform', `translate(${CX} ${GROUND - PH - 4})`);
    }
    const row = i => pyr.querySelector(`[data-i="${i}"]`);
    let ay = yAt(pos);
    function putAnt(y, lift = 0) {
      ay = y;
      ant.setAttribute('transform', `translate(${(CX - 4).toFixed(1)} ${(y - lift).toFixed(2)}) scale(${AS})`);
      const k = Math.max(.45, 1 - lift / 40);
      shadowEl.setAttribute('transform', `translate(${(CX - 4).toFixed(1)} ${(y + 1).toFixed(2)}) scale(${k.toFixed(3)})`);
    }
    function label() { count.textContent = `${pos} / ${steps}` }
    const cls = (add, ...c) => c.forEach(n => ant.classList.toggle(n, add));
    const climb = (to, ms, lift) => { const a = ay; return tween(ms, k => { const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; putAnt(a + (to - a) * e, Math.sin(Math.PI * k) * lift) }) };

    const api = {
      get pos() { return pos }, get steps() { return steps }, get busy() { return moving },
      async up() {
        if (moving || pos >= steps) return pos >= steps;
        moving = true; cls(false, 'ant-oops'); cls(true, 'ant-walk');
        const r = row(pos);
        // she puts the block down: the new layer drops into place
        block.style.opacity = 0; r.classList.remove('ghost');
        await tween(200, k => { r.setAttribute('transform', `translate(0 ${(-8 * (1 - k)).toFixed(2)})`); r.style.opacity = k });
        r.removeAttribute('transform'); r.style.opacity = '';
        pos++; label();
        cls(true, 'ant-hup');
        await climb(yAt(pos), 340, 6 + h() * .4);
        cls(false, 'ant-walk', 'ant-hup');
        if (pos < steps) block.style.opacity = 1;
        moving = false;
        return pos >= steps;
      },
      async down() {
        if (moving) return;
        moving = true; cls(false, 'ant-walk'); cls(true, 'ant-oops');
        try { navigator.vibrate && navigator.vibrate(40) } catch (e) { }
        if (pos > 0) {
          const r = row(pos - 1);
          pos--; label();
          await Promise.all([
            tween(420, k => { r.setAttribute('transform', `translate(${(36 * k).toFixed(2)} ${(18 * k * k).toFixed(2)})`); r.style.opacity = 1 - k }),
            climb(yAt(pos), 420, 4)
          ]);
          r.removeAttribute('transform'); r.style.opacity = ''; r.classList.add('ghost');
        } else await sleep(420);
        await sleep(260);
        cls(false, 'ant-oops'); block.style.opacity = 1;
        moving = false;
      },
      win(text) { block.style.opacity = 0; cls(false, 'ant-walk', 'ant-oops'); cls(true, 'ant-party'); kit.party(host, text) },
      reset() {
        kit.clearParty(host);
        cls(false, 'ant-party', 'ant-walk', 'ant-oops', 'ant-hup');
        block.style.opacity = 1; moving = false; pos = 0; layout(); putAnt(yAt(0)); label();
      },
      setSteps(n) { steps = Math.max(1, n | 0); pos = Math.min(pos, steps); layout(); putAnt(yAt(pos)); label() },
      idleWalk() { }
    };
    layout(); putAnt(yAt(pos)); label();
    return api;
  }
  Reward.register('demir', { name: 'Demir', hidden: true, create });
})();
