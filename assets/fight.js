/* Reward scene "karate": the rabbit and the fox, both with a karate bandana, fight on a mat in the meadow.
   A cartoon fight in the spirit of an arcade game: two health bars, "POW!" bursts, a K.O. at the end.
   Right answer: the rabbit punches or kicks, the fox loses a bit of its bar and is pushed one step back.
   Wrong answer: the fox lands a kick ("BAM!"), the rabbit sees stars and is pushed one step back.
   At the finish the fox flies off the mat: K.O.! Nobody gets hurt: it stays a silly cartoon.
   Needs reward.js first. */
(function () {
  const GROUND = 215;

  const CSS = `
.fx-hud{position:absolute;left:10px;right:10px;top:8px;display:flex;align-items:flex-end;gap:6px;pointer-events:none;z-index:1}
.fx-side{flex:1;display:flex;flex-direction:column;gap:3px;min-width:0}
.fx-side b{align-self:flex-start;font:700 11px/1 var(--ui);color:#1d2b3a;background:rgba(255,255,255,.88);padding:3px 7px;border-radius:99px}
.fx-side.r b{align-self:flex-end}
.fx-side i{position:relative;display:block;height:11px;border-radius:99px;background:#1d2b3a;border:2px solid #1d2b3a;overflow:hidden}
.fx-side i s{position:absolute;top:0;bottom:0;left:0;border-radius:99px;transition:width .3s ease-out}
.fx-side i .lag{background:#ff4f45;transition:width .5s ease-out .35s}
.fx-side i .hp{background:#ffd23f}
.fx-side.r i s{left:auto;right:0}
.fx-vs{font:700 15px/1 var(--ui);color:#ffb020;text-shadow:0 2px 0 #1d2b3a,1px 0 0 #1d2b3a,-1px 0 0 #1d2b3a,0 -1px 0 #1d2b3a;padding-bottom:1px}
.scene.compact .fx-side b{display:none}
.scene.compact .fx-side i{height:9px}
.scene[data-reward=karate]>.flip{top:auto;bottom:8px}
.fx-bob{animation:fxBob .5s ease-in-out infinite alternate}
#fxFox .fx-bob{animation-delay:-.25s}
@keyframes fxBob{to{transform:translateY(1.8px)}}
.arF,.arB,.lgF,.lgB,.hd,.fx-lean{transition:transform .12s}
.arF{transform:rotate(-55deg)}.arB{transform:rotate(-78deg)}
.lgF{transform:rotate(-12deg)}.lgB{transform:rotate(16deg)}
.p-punch .arF{transform:translate(5px,1px) rotate(-4deg)}
.p-punch .arB{transform:rotate(-95deg)}
.p-punch .fx-lean{transform:rotate(8deg)}
.p-kick .lgF{transform:rotate(-94deg)}
.p-kick .arF{transform:rotate(-120deg)}.p-kick .arB{transform:rotate(-30deg)}
.p-kick .fx-lean{transform:rotate(-12deg)}
.p-hit .fx-lean{transform:rotate(-15deg)}
.p-hit .hd{transform:rotate(-16deg)}
.p-hit .arF{transform:rotate(-135deg)}.p-hit .arB{transform:rotate(-155deg)}
.p-hit .lgF{transform:rotate(-30deg)}
.p-win .arF{transform:rotate(-72deg)}.p-win .arB{transform:rotate(-118deg)}
.p-win .fx-bob{animation:fxJump .38s cubic-bezier(.3,0,.5,1) infinite alternate}
@keyframes fxJump{to{transform:translateY(-11px)}}
.p-laugh .fx-bob{animation:fxBob .09s ease-in-out infinite alternate}
.eX,.eH,.mO,.mY{display:none}
.p-hit .eN,.p-hit .mN{display:none}.p-hit .eX,.p-hit .mO{display:inline}
.p-punch .mN,.p-kick .mN{display:none}.p-punch .mY,.p-kick .mY{display:inline}
.p-win .eN,.p-win .mN,.p-laugh .eN{display:none}.p-win .eH,.p-win .mY,.p-laugh .eH{display:inline}
.fxTails{animation:fxFlap .35s ease-in-out infinite alternate}
@keyframes fxFlap{from{transform:rotate(-10deg)}to{transform:rotate(12deg)}}
.fxFoxTail{animation:fxWag .6s ease-in-out infinite alternate}
@keyframes fxWag{to{transform:rotate(12deg)}}
.fxDz{opacity:0;transition:opacity .15s}
.p-dizzy .fxDz{opacity:1}
.fxDz .spin{animation:fxSpin .7s linear infinite}
@keyframes fxSpin{to{transform:rotate(360deg)}}
.fxSay{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.fxSay.go{animation:fxPop .75s cubic-bezier(.2,1.6,.4,1) forwards}
.fxSay.big.go{animation-duration:1.6s}
@keyframes fxPop{0%{opacity:0;transform:scale(0) rotate(-18deg)}22%{opacity:1;transform:scale(1.15) rotate(5deg)}70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.05) translateY(-5px)}}
`;
  function addCss() {
    if (document.getElementById('fight-css')) return;
    const s = document.createElement('style'); s.id = 'fight-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* a limb: a thick line from the joint along +x (arm) or +y (leg), with a fist or a foot at the end */
  const arm = (cls, x, y, c, fist) => `<g transform="translate(${x},${y})"><g class="${cls}"><path d="M0,0 L8,0" stroke="${c}" stroke-width="4.6" stroke-linecap="round"/><circle cx="10.4" r="3.7" fill="${fist}"/></g></g>`;
  const leg = (cls, x, y, c, foot, fx) => `<g transform="translate(${x},${y})"><g class="${cls}"><path d="M0,0 L0,12" stroke="${c}" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="${fx}" cy="13.6" rx="5.8" ry="2.7" fill="${foot}"/></g></g>`;
  const bandana = (c, dark) => `
    <path d="M-10.2,-4.6 Q0,-10 9.8,-6.2 L10.2,-2.8 Q0,-6.6 -10.4,-1.2Z" fill="${c}"/>
    <path d="M-7,-3.6 Q0,-7.6 8,-4.8" fill="none" stroke="${dark}" stroke-width=".6" opacity=".6"/>
    <g transform="translate(-10,-3)"><g class="fxTails" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"><path d="M0,0 Q-6,-3 -12,0"/><path d="M0,0 Q-7,2 -11,7"/></g><circle r="2.3" fill="${dark}"/></g>`;
  const dizzy = (x, y) => `<g transform="translate(${x},${y}) scale(1 .45)"><g class="fxDz"><g class="spin" fill="#ffd23f" stroke="#1d2b3a" stroke-width=".5">
    <use href="#star5" x="11" y="0" transform="scale(.9)"/><use href="#star5" x="-6" y="9" transform="scale(.9)"/><use href="#star5" x="-6" y="-9" transform="scale(.9)"/></g></g></g>`;

  /* the rabbit, standing up in a fighting stance, facing right, feet at 0,0 */
  const RABBIT = `<g class="fx-lean"><g class="fx-bob">
  ${leg('lgB', -4, -15, '#e4d9cb', '#e4d9cb', 2)}
  <circle cx="-10.5" cy="-19" r="4.4" fill="#fff"/><circle cx="-12.5" cy="-21" r="2.4" fill="#fff"/>
  ${arm('arB', -1, -31, '#e4d9cb', '#e9e1d6')}
  <ellipse cy="-24" rx="10" ry="12.5" fill="#f3ede4"/>
  <ellipse cx="3.2" cy="-23" rx="5.4" ry="8" fill="#fff"/>
  <path d="M-9.7,-17.4 Q0,-14.8 9.7,-17.4 L9.3,-14.4 Q0,-11.8 -9.3,-14.4Z" fill="#1d2b3a"/>
  <path d="M-3.6,-14.6 L-6.4,-7.6 M-2,-14.6 L-1.2,-7.4" stroke="#1d2b3a" stroke-width="2" stroke-linecap="round"/>
  ${leg('lgF', 3, -14, '#f3ede4', '#f3ede4', 2.6)}
  <g transform="translate(4,-44)"><g class="hd">
    <g transform="translate(-4,-7) rotate(-18)"><ellipse cy="-10" rx="3.5" ry="10.5" fill="#e9e1d6"/><ellipse cy="-9" rx="1.6" ry="7.6" fill="#ffb3c1"/></g>
    <g transform="translate(2,-8) rotate(8)"><ellipse cy="-10" rx="3.7" ry="10.8" fill="#f3ede4"/><ellipse cy="-9" rx="1.8" ry="7.8" fill="#ffb3c1"/></g>
    <ellipse rx="10" ry="9" fill="#f3ede4"/>
    ${bandana('#e2483d', '#a82820')}
    <circle cx="6.6" cy="3.4" r="2.3" fill="#ff9ec0" opacity=".55"/>
    <g class="eN"><ellipse cx="5.2" cy="-.4" rx="1.6" ry="2" fill="#1d2b3a"/><circle cx="5.7" cy="-1.1" r=".55" fill="#fff"/></g>
    <path class="eN" d="M2.6,-3.4 L7.6,-2" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round"/>
    <path class="eX" d="M3.4,-2.4 L6.6,-.2 L3.4,2" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="eH" d="M3.4,.4 Q5.2,-2.4 7,.4" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round"/>
    <ellipse cx="10" cy="1.4" rx="1.6" ry="1.15" fill="#ff7a9a"/>
    <rect class="mN" x="7.8" y="3.6" width="2.2" height="2.3" rx=".5" fill="#fff" stroke="#cfc4b6" stroke-width=".35"/>
    <path class="mY" d="M6.6,3.4 Q9.4,8.6 10.8,3.2Z" fill="#8a2a3a"/>
    <ellipse class="mO" cx="8.6" cy="5" rx="1.5" ry="2" fill="#8a2a3a"/>
  </g></g>
  ${arm('arF', 4, -31, '#f3ede4', '#fff')}
  ${dizzy(4, -62)}
</g></g>`;

  /* the fox, same stance, drawn facing right (it is mirrored on the mat), feet at 0,0 */
  const FOX = `<g class="fx-lean"><g class="fx-bob">
  <g transform="translate(-8,-20)"><g class="fxFoxTail"><ellipse cx="-8" cy="-4" rx="11" ry="5" transform="rotate(-38 -8 -4)" fill="#f07a2a"/><ellipse cx="-15" cy="-10" rx="4" ry="3.2" transform="rotate(-38 -15 -10)" fill="#fff"/></g></g>
  ${leg('lgB', -4, -15, '#d9601a', '#4a2e22', 2)}
  ${arm('arB', -1, -31, '#d9601a', '#4a2e22')}
  <ellipse cy="-24" rx="9.6" ry="12.5" fill="#f07a2a"/>
  <ellipse cx="3.4" cy="-24" rx="5" ry="8.4" fill="#fff"/>
  <path d="M-9.3,-17.4 Q0,-14.8 9.3,-17.4 L8.9,-14.4 Q0,-11.8 -8.9,-14.4Z" fill="#4a2e22"/>
  <path d="M-3.6,-14.6 L-6.4,-7.6 M-2,-14.6 L-1.2,-7.4" stroke="#4a2e22" stroke-width="2" stroke-linecap="round"/>
  ${leg('lgF', 3, -14, '#f07a2a', '#4a2e22', 2.6)}
  <g transform="translate(4,-42)"><g class="hd">
    <path d="M-7,-3 L-6,-14 L-.6,-6.4Z" fill="#d9601a"/><path d="M-5.8,-5 L-5.2,-11.4 L-2.4,-6.8Z" fill="#4a2e22"/>
    <path d="M-1,-6.4 L2.8,-14.6 L5.2,-4.2Z" fill="#f07a2a"/><path d="M.6,-6.2 L2.8,-11.8 L4,-5.6Z" fill="#4a2e22"/>
    <circle r="7.6" fill="#f07a2a"/>
    <path d="M3,-3 L15,.4 Q14.6,3 11,3.4 L3,3.8Z" fill="#f07a2a"/>
    <path d="M-5,2 Q3,7.6 11,3.4 L3,1.6Z" fill="#fff"/>
    ${bandana('#2d7ff9', '#1a4fb0')}
    <circle cx="15" cy=".6" r="1.6" fill="#1d2b3a"/>
    <g class="eN"><ellipse cx="5" cy="-1.4" rx="1.3" ry="1.7" fill="#1d2b3a"/><circle cx="5.4" cy="-2" r=".45" fill="#fff"/></g>
    <path class="eN" d="M2.2,-4.2 L7.4,-2.8" stroke="#1d2b3a" stroke-width="1.2" stroke-linecap="round"/>
    <g class="eX" stroke="#1d2b3a" stroke-width="1.1" stroke-linecap="round"><path d="M3.6,-3 L6.4,0 M6.4,-3 L3.6,0"/></g>
    <path class="eH" d="M3.2,-1 Q5,-3.6 6.8,-1" fill="none" stroke="#1d2b3a" stroke-width="1.2" stroke-linecap="round"/>
    <path class="mN" d="M7.6,4.2 Q9.6,5.2 11.6,3.8" fill="none" stroke="#4a2e22" stroke-width=".8" stroke-linecap="round"/>
    <path class="mY" d="M7,3.6 Q10,8.4 12.4,3.4Z" fill="#8a2a3a"/>
    <ellipse class="mO" cx="9.4" cy="5" rx="1.4" ry="1.8" fill="#8a2a3a"/>
  </g></g>
  ${arm('arF', 4, -31, '#f07a2a', '#4a2e22')}
  ${dizzy(4, -60)}
</g></g>`;

  const BURST = `<path d="M0,-15 4.6,-8 13,-11 10,-3.4 18,0 10,3.4 13,11 4.6,8 0,15 -4.6,8 -13,11 -10,3.4 -18,0 -10,-3.4 -13,-11 -4.6,-8Z" fill="#ffd23f" stroke="#1d2b3a" stroke-width="1.1"/>
<text y="3.4" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e23b2e" style="font-family:var(--ui)"></text>`;

  const SVG = (vb, kit) => `
<svg viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>${kit.SKY_DEFS}
  <linearGradient id="gMeadowK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hillTop)"/><stop offset="1" style="stop-color:var(--hillBot)"/></linearGradient>
</defs>
${kit.SKY}
<path d="M-10,150 C40,132 90,126 140,138 C190,150 232,122 290,126 C340,130 372,118 410,122 L410,300 L-10,300Z" style="fill:var(--far1)"/>
<use href="#pine" x="250" y="132"/><use href="#pine" x="263" y="129"/><use href="#pine" x="70" y="138"/><use href="#tree" x="170" y="150"/><use href="#tree" x="370" y="128"/>
<path d="M-10,182 C80,172 160,178 232,170 C300,163 360,170 410,166 L410,300 L-10,300Z" fill="url(#gMeadowK)"/>
<path d="M-10,182 C80,172 160,178 232,170 C300,163 360,170 410,166" fill="none" stroke-width="3" style="stroke:var(--hillLight)" opacity=".8"/>
<g id="fxDeco"></g>
<path d="M-10,205 C100,202 300,207 410,204 L410,225 C300,228 100,222 -10,225Z" style="fill:var(--dirt)"/>
<g id="fxMat">
  <rect x="92" y="205" width="236" height="20" rx="4" style="fill:light-dark(#f1d79c,#86704a)"/>
  <rect x="96" y="207.6" width="228" height="14.8" rx="3" fill="none" stroke="#e2483d" stroke-width="1.8"/>
  <line x1="210" y1="208.6" x2="210" y2="221.4" stroke="#e2483d" stroke-width="1" stroke-dasharray="2 2" opacity=".7"/>
  <path d="M92,224 L328,224" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
</g>
<ellipse id="fxRbShadow" rx="12" ry="2.8" fill="#000" opacity=".18"/>
<ellipse id="fxFoxShadow" rx="12" ry="2.8" fill="#000" opacity=".18"/>
<g id="fxFox">${FOX}</g>
<g id="fxRb">${RABBIT}</g>
<g id="fxHit"><g class="fxSay">${BURST}</g></g>
<g id="fxHihi"><g class="fxSay"><text text-anchor="middle" font-size="8" font-weight="700" fill="#fff" stroke="#1d2b3a" stroke-width="2.2" paint-order="stroke" style="font-family:var(--ui)">hihi!</text></g></g>
<g id="fxKo" transform="translate(118 150)"><g class="fxSay big"><text text-anchor="middle" font-size="34" font-weight="700" fill="#ffd23f" stroke="#1d2b3a" stroke-width="5" paint-order="stroke" stroke-linejoin="round" style="font-family:var(--ui)">K.O.!</text></g></g>
</svg>
<div class="fx-hud"><div class="fx-side"><b>Konijn</b><i><s class="lag"></s><s class="hp"></s></i></div><span class="fx-vs">VS</span><div class="fx-side r"><b>Vos</b><i><s class="lag"></s><s class="hp"></s></i></div></div>`;

  function create(host, opts, kit) {
    const { reduce, sleep, tween } = kit;
    addCss();
    const S = opts.compact ? 1.12 : 1.3;
    host.innerHTML = SVG(opts.compact ? '0 60 400 180' : '20 30 360 252', kit) + '<span class="count"></span>';
    const svg = host.querySelector('svg'), q = s => svg.querySelector(s);
    const rb = q('#fxRb'), fox = q('#fxFox'), rbSh = q('#fxRbShadow'), foxSh = q('#fxFoxShadow');
    const hit = q('#fxHit'), hihi = q('#fxHihi'), ko = q('#fxKo');
    const count = host.querySelector('.count');
    const [rbBar, foxBar] = [...host.querySelectorAll('.fx-side i')];
    let steps = Math.max(1, opts.steps || 8), pos = Math.min(Math.max(0, opts.pos | 0), steps), moving = false;
    let rhp = 1, out = false; // rabbit's bar (dips a little on a hit, comes back on a right answer); fox off the mat
    const CX0 = 168, CX1 = 248, G = 23 * S;
    const cxAt = i => CX0 + (CX1 - CX0) * i / steps;

    // grass tufts and flowers, as in the rabbit scene (deterministic)
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    let deco = '';
    for (let i = 0; i < 80; i++) {
      const x = rnd() * 410 - 5, y = 180 + rnd() * 100;
      if (y > 200 && y < 230) continue;
      if (rnd() < .65) deco += `<path d="M${x.toFixed(1)},${y.toFixed(1)} q1,-5 2,-.5 q1,-6 2,0 q1,-4 2,.5" fill="none" stroke-width="1.2" stroke-linecap="round" style="stroke:var(--tuft)" opacity=".75"/>`;
      else deco += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="${['#fff', '#ffe066', '#ff9ec7'][i % 3]}"/>`;
    }
    q('#fxDeco').innerHTML = deco;

    let rx = 0, fx = 0;
    function place(el, sh, x, lift, rot, flip) {
      el.setAttribute('transform', `translate(${x.toFixed(2)} ${(GROUND - lift).toFixed(2)}) rotate(${rot.toFixed(1)}) scale(${flip ? -S : S} ${S})`);
      const k = Math.max(.35, 1 - lift / 70);
      sh.setAttribute('transform', `translate(${x.toFixed(2)} ${GROUND + 1}) scale(${(k * S / 1.3).toFixed(3)})`);
    }
    const putRb = (x, lift = 0) => { rx = x; place(rb, rbSh, x, lift, 0, false) };
    const putFox = (x, lift = 0, rot = 0) => { fx = x; place(fox, foxSh, x, lift, rot, true); foxSh.style.opacity = out ? 0 : 1 };
    const both = cx => { putRb(cx - G); putFox(cx + G) };
    function bars() {
      foxBar.querySelectorAll('s').forEach(s => s.style.width = (100 * (steps - pos) / steps).toFixed(1) + '%');
      rbBar.querySelectorAll('s').forEach(s => s.style.width = (100 * rhp).toFixed(1) + '%');
      count.textContent = `${pos} / ${steps}`;
    }
    const cls = (el, add, ...c) => c.forEach(n => el.classList.toggle(n, add));
    function pop(g, x, y, text) {
      g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const s = g.querySelector('.fxSay'); if (text) s.querySelector('text').textContent = text;
      s.classList.remove('go'); void s.getBoundingClientRect(); s.classList.add('go');
    }
    const slide = (from, to, ms, extra) => tween(ms, k => { const e = 1 - Math.pow(1 - k, 3); const c = from + (to - from) * e; putRb(c - G + (extra ? extra(k) : 0)); putFox(c + G) });
    const lunge = (who, d, ms) => { const a = who === rb ? rx : fx; return tween(ms, k => who === rb ? putRb(a + d * Math.sin(Math.PI * k)) : putFox(a - d * Math.sin(Math.PI * k))) };
    const buzz = n => { try { navigator.vibrate && navigator.vibrate(n) } catch (e) { } };
    const POWS = ['POW!', 'HAJA!', 'BOEM!', 'KAPOW!'];

    const api = {
      get pos() { return pos }, get steps() { return steps }, get busy() { return moving },
      async up() {
        if (moving || pos >= steps) return pos >= steps;
        moving = true;
        const from = cxAt(pos), to = pos + 1, last = to >= steps;
        const move = last || Math.random() < .4 ? 'p-kick' : 'p-punch';
        cls(rb, true, move);
        await lunge(rb, 8, 150);
        cls(rb, true, move); // keep the pose for the hit
        cls(fox, true, 'p-hit'); buzz(20);
        pos = to; rhp = Math.min(1, rhp + 1 / steps); bars();
        pop(hit, fx - 6 * S, GROUND - 34 * S, last ? 'BAM!' : POWS[Math.floor(Math.random() * POWS.length)]);
        if (!last) {
          await slide(from, cxAt(to), 300);
          await sleep(60);
          cls(rb, false, 'p-kick', 'p-punch'); cls(fox, false, 'p-hit');
        } else {
          // K.O.: the fox spins off the mat and out of the picture
          out = true; foxSh.style.opacity = 0;
          pop(ko, 118, 150);
          const a = fx;
          await tween(reduce() ? 0 : 820, k => putFox(a + 210 * k, Math.sin(Math.PI * Math.min(1, k * 1.25)) * 70, -k * 720));
          cls(rb, false, 'p-kick', 'p-punch'); cls(fox, false, 'p-hit');
          putRb(cxAt(steps) - G);
        }
        moving = false;
        return pos >= steps;
      },
      async down() {
        if (moving) return;
        moving = true;
        const from = cxAt(pos), back = Math.max(0, pos - 1);
        cls(fox, true, 'p-kick');
        await lunge(fox, 8, 150);
        cls(rb, true, 'p-hit'); buzz(40);
        pop(hit, rx + 6 * S, GROUND - 34 * S, 'BAM!');
        rhp = Math.max(.2, rhp - 1 / steps); pos = back; bars();
        // knocked one step back (at the start only a little wobble)
        await slide(from, cxAt(back), 320, back === pos && from === cxAt(back) ? k => -6 * Math.sin(Math.PI * k) : null);
        cls(fox, false, 'p-kick'); cls(fox, true, 'p-laugh');
        pop(hihi, fx + 2 * S, GROUND - 66 * S);
        cls(rb, false, 'p-hit'); cls(rb, true, 'p-dizzy');
        await sleep(620);
        cls(rb, false, 'p-dizzy'); cls(fox, false, 'p-laugh');
        moving = false;
      },
      win(text) { cls(rb, false, 'p-hit', 'p-dizzy', 'p-kick', 'p-punch'); cls(rb, true, 'p-win'); kit.party(host, text) },
      reset() {
        kit.clearParty(host);
        cls(rb, false, 'p-win', 'p-hit', 'p-dizzy', 'p-kick', 'p-punch'); fox.setAttribute('class', '');
        [hit, hihi, ko].forEach(g => g.querySelector('.fxSay').classList.remove('go'));
        pos = 0; rhp = 1; out = false; both(cxAt(0)); bars();
      },
      setSteps(n) { steps = Math.max(1, n | 0); pos = Math.min(pos, steps); if (!out) both(cxAt(pos)); bars() },
      idleWalk() { }
    };
    out = pos >= steps;
    both(cxAt(pos)); if (out) putFox(fx + 400); bars();
    return api;
  }
  Reward.register('karate', { name: 'Karate', create });
})();
