/* Reward scene "rabbit": a rabbit hops along a track to the finish line.
   Right answer: hop to the next carrot and munch it. Wrong answer: a little fox sneaks up,
   nips the rabbit's tail, the rabbit jumps up ("AU!") and lands one step back with a plaster on.
   The race can be dressed differently (snowball.js uses it for the Christmas race): create(host, opts, kit, look),
   where look fills a few slots in the drawing (hat, scarf, carrots, landscape, finish) and gets a call on every step,
   at the win and at a reset. Without a look it is the plain race.
   Needs reward.js first. */
(function () {
  const GROUND = 215;

  const CSS = `
svg.rbRace .rb-face>*{display:none}
svg.rbRace #rabbit .eyes,svg.rbRace #rabbit .rbTeeth{display:inline}
.rb-ouch .eyes,.rb-ouch .rbTeeth,.rb-munch .eyes,.rb-party .eyes{display:none!important}
.rb-ouch .rbOuch,.rb-ouch .rbO,.rb-munch .rbHappy,.rb-party .rbHappy,.rb-party .rbGrin{display:inline!important}
#rbBody{transition:transform .18s}
.rb-hop #rbBody{transform:rotate(-9deg)}
.rbEar{transition:transform .15s}
.rb-hop .rbEar{transform:rotate(-22deg)}
.rb-ouch .rbEar{transform:rotate(0deg) scaleY(1.18)!important}
.rbHead{transition:transform .15s}
.rb-munch .rbHead{animation:rbChew .15s ease-in-out infinite alternate}
@keyframes rbChew{from{transform:rotate(6deg)}to{transform:rotate(14deg) translateY(1px)}}
.rbPuff{opacity:0;transition:opacity .15s}.rb-munch .rbPuff{opacity:1}
.rb-rub #rbBody{animation:rbRub .14s ease-in-out 4 alternate}
@keyframes rbRub{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.rb-party #rbBody{animation:rbJump .42s cubic-bezier(.3,0,.5,1) infinite alternate}
@keyframes rbJump{to{transform:translateY(-12px)}}
.rb-party .rbEarB{animation:rbWig .3s ease-in-out infinite alternate}
@keyframes rbWig{to{transform:rotate(-25deg)}}
.rb-idle .rbEarB{animation:rbWig 1.2s ease-in-out infinite alternate}
.rbPlaster{opacity:0;transition:opacity .2s}.rb-plaster .rbPlaster{opacity:1}
.rbZap{opacity:0}.rb-ouch .rbZap{opacity:1}
.say{opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.rb-ouch .rbSay,.fox-bite .foxSay,.fox-giggle .foxHihi,.rb-munch .rbNom{animation:sayPop .9s cubic-bezier(.2,1.6,.4,1) forwards}
@keyframes sayPop{0%{opacity:0;transform:scale(0) rotate(-15deg)}25%{opacity:1;transform:scale(1.1) rotate(4deg)}75%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1) translateY(-6px)}}
.carrot .ck{transform-box:fill-box;transform-origin:50% 100%}
.carrot.munch .ck{animation:ckMunch .66s forwards}
@keyframes ckMunch{0%{transform:scale(1)}20%{transform:scale(1.05,.78)}40%{transform:scale(.95,.55)}60%{transform:scale(1,.32)}80%{transform:scale(.9,.12)}100%{transform:scale(0)}}
.carrot .crumbs{opacity:0}
.carrot.munch .crumbs circle{animation:crumb .5s ease-out .1s 2}
@keyframes crumb{0%{opacity:1;transform:none}100%{opacity:0;transform:translate(var(--x),var(--y))}}
.carrot.munch .crumbs{opacity:1}
.carrot.eaten .ck,.carrot.eaten .crumbs{display:none}
.carrot.eaten .mound{opacity:.55}
.carrot.grow .ck{animation:ckGrow .45s cubic-bezier(.2,1.6,.4,1)}
@keyframes ckGrow{from{transform:scale(0)}}
.carrot .ck .leaf{transform-box:fill-box;transform-origin:50% 100%;animation:leaf 2.2s ease-in-out infinite alternate}
@keyframes leaf{to{transform:rotate(8deg)}}
#fox{transition:opacity .15s}
#fox.gone{opacity:0}
.fox-run #foxBody{animation:foxBob .12s ease-in-out infinite alternate}
.fox-run .fl1,.fox-run .fl3{animation:foxLeg .12s ease-in-out infinite alternate}
.fox-run .fl2,.fox-run .fl4{animation:foxLeg .12s ease-in-out infinite alternate-reverse}
@keyframes foxLeg{from{transform:rotate(-35deg)}to{transform:rotate(35deg)}}
@keyframes foxBob{to{transform:translateY(-1.5px)}}
.foxHead,.foxJaw{transition:transform .1s}
.fox-bite .foxHead{transform:translate(3px,1px) rotate(10deg)}
.fox-bite .foxJaw{animation:foxChomp .22s ease-in-out}
@keyframes foxChomp{40%{transform:rotate(32deg)}}
.fox-giggle #foxBody{animation:foxBob .09s ease-in-out infinite alternate}
.foxTail{transform-box:fill-box;transform-origin:100% 50%;animation:foxWag .5s ease-in-out infinite alternate}
@keyframes foxWag{to{transform:rotate(14deg)}}
.won #flagCloth{animation-duration:.3s}
`;
  function addCss() {
    if (document.getElementById('rabbit-css')) return;
    const s = document.createElement('style'); s.id = 'rabbit-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* little rabbit, facing right, feet at 0,0 (drawn at unit size; the group is scaled); L: the look's slots */
  const RABBIT = L => `
<g id="rbBody">
  <ellipse cx="-7" cy="-2" rx="7.5" ry="3" fill="#e4d9cb"/>
  <g transform="translate(-14,-13)"><circle r="5.2" fill="#fff"/><circle cx="-2.5" cy="-2" r="2.6" fill="#fff"/><circle cx="-1" cy="2.2" r="2.4" fill="#fff"/>
    <g class="rbZap" stroke="#ff4f45" stroke-width="1.3" stroke-linecap="round"><line x1="-7" y1="-5" x2="-10" y2="-8"/><line x1="-8" y1="0" x2="-12" y2="0"/><line x1="-7" y1="5" x2="-10" y2="8"/></g>
    <g class="rbPlaster" transform="translate(-1,0) rotate(-35)"><rect x="-7.5" y="-2.8" width="15" height="5.6" rx="2.6" fill="#ffc48a" stroke="#c98a4a" stroke-width=".7"/><rect x="-2.2" y="-2.8" width="4.4" height="5.6" fill="#f0a868"/><circle cx="-5" cy="-.8" r=".5" fill="#c98a4a"/><circle cx="-5" cy=".9" r=".5" fill="#c98a4a"/><circle cx="5" cy="-.8" r=".5" fill="#c98a4a"/><circle cx="5" cy=".9" r=".5" fill="#c98a4a"/></g>
  </g>
  <ellipse cx="-3" cy="-12" rx="12.5" ry="10" fill="#f3ede4"/>
  <ellipse cx="3.5" cy="-9.5" rx="5.8" ry="6.5" fill="#fff"/>
  <ellipse cx="6.5" cy="-1.8" rx="4.2" ry="2.3" fill="#e4d9cb"/>
  <g transform="translate(4,-19)"><g class="rbHead"><g transform="translate(-4,19)">
    <g transform="translate(3,-31)"><g class="rbEar rbEarB"><g transform="rotate(-24)"><ellipse cy="-11" rx="3.6" ry="11.5" fill="#e9e1d6"/><ellipse cy="-10" rx="1.6" ry="8.3" fill="#ffb3c1"/></g></g></g>
    <ellipse cx="8" cy="-25" rx="9.6" ry="8.6" fill="#f3ede4"/>${L.hat || ''}
    <g transform="translate(8,-32)"><g class="rbEar"><g transform="rotate(6)"><ellipse cy="-11" rx="3.8" ry="11.8" fill="#f3ede4"/><ellipse cy="-10" rx="1.8" ry="8.6" fill="#ffb3c1"/></g></g></g>${L.brim || ''}
    <circle cx="11" cy="-21.4" r="2.4" fill="#ff9ec0" opacity=".55"/>
    <ellipse class="rbPuff" cx="12.6" cy="-21" rx="4.6" ry="4" fill="#f3ede4" stroke="#e4d9cb" stroke-width=".6"/>
    <g class="rb-face">
      <g class="eyes"><ellipse cx="11.4" cy="-27" rx="1.5" ry="2" fill="#1d2b3a"/><circle cx="11.9" cy="-27.8" r=".55" fill="#fff"/></g>
      <path class="rbHappy" d="M9.6,-26.4 Q11.4,-29.2 13.2,-26.4" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round"/>
      <path class="rbOuch" d="M9.8,-29.2 L13,-27 L9.8,-24.8" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect class="rbTeeth" x="15.2" y="-22.6" width="2.2" height="2.3" rx=".5" fill="#fff" stroke="#cfc4b6" stroke-width=".35"/>
      <ellipse class="rbO" cx="15.8" cy="-20.8" rx="1.5" ry="2" fill="#8a2a3a"/>
      <path class="rbGrin" d="M13.6,-22.4 Q15.8,-19 17.6,-22.6Z" fill="#8a2a3a"/>
    </g>
    <ellipse cx="17.4" cy="-24.4" rx="1.6" ry="1.15" fill="#ff7a9a"/>
    <path d="M14.6,-22.6 Q15.8,-21.8 17,-22.8" fill="none" stroke="#b78f86" stroke-width=".6" stroke-linecap="round"/>
    <g stroke="#b9ab99" stroke-width=".45" stroke-linecap="round"><line x1="18" y1="-23.6" x2="23.5" y2="-25"/><line x1="18" y1="-23" x2="23.5" y2="-22.4"/></g>
  </g></g></g>${L.scarf || ''}
</g>
<g transform="translate(-6,-58)"><g class="say rbSay"><path d="M0,-13 4,-7 11,-10 9,-3 16,0 9,3 11,10 4,7 0,13 -4,7 -11,10 -9,3 -16,0 -9,-3 -11,-10 -4,-7Z" fill="#ffd23f" stroke="#1d2b3a" stroke-width="1"/><text y="3.6" text-anchor="middle" font-size="10" font-weight="700" fill="#e23b2e" style="font-family:var(--ui)">AU!</text></g></g>
<g transform="translate(22,-44)"><g class="say rbNom"><text text-anchor="middle" font-size="9" font-weight="700" fill="#fff" stroke="#1d2b3a" stroke-width="2.2" paint-order="stroke" style="font-family:var(--ui)">nom!</text></g></g>`;

  /* little fox, facing right, feet at 0,0 */
  const FOX = L => `
<g id="foxBody">
  <g class="foxTail"><ellipse cx="-17" cy="-15" rx="10" ry="4.6" transform="rotate(-28 -17 -15)" fill="#f07a2a"/><ellipse cx="-24.6" cy="-19.4" rx="3.6" ry="3" transform="rotate(-28 -24.6 -19.4)" fill="#fff"/></g>
  <g stroke="#4a2e22" stroke-width="2.6" stroke-linecap="round">
    <g transform="translate(-6,-8)"><line class="fl1" x2="0" y2="8"/></g><g transform="translate(-3,-8)"><line class="fl2" x2="0" y2="8"/></g>
    <g transform="translate(5,-8)"><line class="fl3" x2="0" y2="8"/></g><g transform="translate(8,-8)"><line class="fl4" x2="0" y2="8"/></g>
  </g>
  <ellipse cx="0" cy="-11" rx="11" ry="6" fill="#f07a2a"/>
  <ellipse cx="7.5" cy="-10" rx="4" ry="4.6" fill="#fff"/>
  <g transform="translate(11,-18)"><g class="foxHead">
    <path d="M-5.5,-3 L-4.5,-12.5 L0.5,-5.5Z" fill="#d9601a"/><path d="M-4.6,-5 L-4,-10.5 L-1.4,-6.2Z" fill="#4a2e22"/>
    <path d="M-0.5,-5.5 L3,-13 L5,-3.6Z" fill="#f07a2a"/><path d="M1,-5.4 L3,-10.6 L4,-5Z" fill="#4a2e22"/>
    <circle r="6.6" fill="#f07a2a"/>${L.foxHat || ''}
    <path d="M2,-2.6 L13.2,0.4 Q12.8,2.6 9.5,3 L2,3.2Z" fill="#f07a2a"/>
    <path d="M-4,1.5 Q2,6.4 9.6,3 L2,1Z" fill="#fff"/>
    <g transform="translate(3,3)"><path class="foxJaw" d="M0,0 L7,0.6 Q5,2.8 0,2.2Z" fill="#fff" stroke="#d9601a" stroke-width=".4"/></g>
    <circle cx="13.2" cy="0.6" r="1.5" fill="#1d2b3a"/>
    <path d="M0.6,-1.6 Q2.8,-4 5,-1.6" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M0.2,-4.6 L4.6,-3.4" stroke="#1d2b3a" stroke-width=".9" stroke-linecap="round"/>
  </g></g>
</g>
<g transform="translate(26,-36)"><g class="say foxSay"><text text-anchor="middle" font-size="8" font-weight="700" fill="#fff" stroke="#1d2b3a" stroke-width="2.2" paint-order="stroke" style="font-family:var(--ui)">hap!</text></g></g>
<g transform="translate(4,-34) scale(-1 1)"><g class="say foxHihi"><text text-anchor="middle" font-size="8" font-weight="700" fill="#fff" stroke="#1d2b3a" stroke-width="2.2" paint-order="stroke" style="font-family:var(--ui)">hihi!</text></g></g>`;

  const CARROT = (gold) => `
<ellipse class="mound" cx="0" cy="1" rx="7" ry="2.4" fill="#a7744a"/>
<g class="ck">
  <g class="leaf" fill="none" stroke="${gold ? '#2aa84a' : '#3fae3a'}" stroke-width="2.2" stroke-linecap="round"><path d="M-1,-8 Q-5,-13 -3.4,-18"/><path d="M0,-8.6 Q0.6,-15 1.4,-20.6"/><path d="M1,-8 Q4.6,-12 5.6,-16"/></g>
  <path d="M-4.8,-7.6 Q0,-10.4 4.8,-7.6 L3,1.4 L-3,1.4Z" fill="${gold ? '#ffc928' : '#ff8a1f'}"/>
  <path d="M-3.2,-4.6 L-1,-4.8 M1.4,-2 L3.4,-2.2 M-2.6,-0.6 L-0.8,-0.8" stroke="${gold ? '#e0a400' : '#d9650c'}" stroke-width=".8" stroke-linecap="round"/>
  ${gold ? '<path d="M-2.2,-6.6 L-0.6,-6.8" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".8"/>' : ''}
</g>
<g class="crumbs" fill="${gold ? '#ffc928' : '#ff8a1f'}"><circle cx="-2" cy="-6" r="1" style="--x:-7px;--y:-6px"/><circle cx="1" cy="-7" r=".9" style="--x:3px;--y:-9px"/><circle cx="3" cy="-5" r="1.1" style="--x:8px;--y:-4px"/></g>
<ellipse cx="0" cy="1.6" rx="6" ry="1.2" fill="#a7744a" opacity=".9"/>`;

  const LAND = kit => `${kit.SKY}
<path d="M-10,150 C40,132 90,126 140,138 C190,150 232,122 290,126 C340,130 372,118 410,122 L410,300 L-10,300Z" style="fill:var(--far1)"/>
<use href="#pine" x="250" y="132"/><use href="#pine" x="263" y="129"/><use href="#pine" x="70" y="138"/><use href="#tree" x="170" y="150"/><use href="#tree" x="370" y="128"/>
<path d="M-10,182 C80,172 160,178 232,170 C300,163 360,170 410,166 L410,300 L-10,300Z" fill="url(#gMeadow)"/>
<path d="M-10,182 C80,172 160,178 232,170 C300,163 360,170 410,166" fill="none" stroke-width="3" style="stroke:var(--hillLight)" opacity=".8"/>
<g id="deco"></g>
<path d="M-10,205 C100,202 300,207 410,204 L410,225 C300,228 100,222 -10,225Z" style="fill:var(--dirt)"/>
<path d="M-10,224 C100,221 300,227 410,224" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="2"/>`;
  const FINISH = `
  <rect x="-4" y="-11" width="8" height="21" fill="url(#chk)" opacity=".9"/>
  <line x1="-12" y1="-10" x2="-12" y2="-64" stroke="#7a5532" stroke-width="2.6" stroke-linecap="round"/><circle cx="-12" cy="-65" r="2.6" fill="#ffc928"/>
  <path id="flagCloth" d="M-11,-63 C-3,-66 4,-59 14,-61 L12,-48 C3,-46 -3,-52 -11,-49Z" fill="url(#chk)" stroke="#1d2b3a" stroke-width=".6"/>`;
  /* a grass tuft or a flower in the meadow (k: a random number for this spot) */
  const DECO = (x, y, i, k) => k < .65 ? `<path d="M${x.toFixed(1)},${y.toFixed(1)} q1,-5 2,-.5 q1,-6 2,0 q1,-4 2,.5" fill="none" stroke-width="1.2" stroke-linecap="round" style="stroke:var(--tuft)" opacity=".75"/>`
    : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="${['#fff', '#ffe066', '#ff9ec7'][i % 3]}"/>`;

  const SVG = (vb, kit, L) => `
<svg class="rbRace" viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>${kit.SKY_DEFS}
  <linearGradient id="gMeadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hillTop)"/><stop offset="1" style="stop-color:var(--hillBot)"/></linearGradient>
  <pattern id="chk" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><rect width="3" height="3" fill="#1d2b3a"/><rect x="3" y="3" width="3" height="3" fill="#1d2b3a"/></pattern>
${L.defs || ''}</defs>
${L.land || LAND(kit)}
<g id="finish">${L.finish || FINISH}
</g>
<g id="start"><rect x="-1.5" y="-10" width="3" height="20" fill="#fff" opacity=".8"/></g>${L.trail || ''}
<g id="carrots"></g>
<ellipse id="rbShadow" cx="0" cy="0" rx="13" ry="3" fill="#000" opacity=".18"/>
<g id="rabbit">${RABBIT(L)}</g>
<ellipse id="foxShadow" cx="0" cy="0" rx="11" ry="2.6" fill="#000" opacity=".15"/>
<g id="fox" class="gone">${FOX(L)}</g>
</svg>${L.after || ''}`;

  function create(host, opts, kit, look) {
    const { reduce, sleep, tween } = kit, L = look || {};
    addCss();
    // the full scene is zoomed in a little and the animals drawn bigger, so they read well on a phone
    const RS = opts.compact ? 1.25 : 1.45, FS = opts.compact ? 1.15 : 1.3, CS = opts.compact ? 1 : 1.15;
    host.innerHTML = SVG(opts.compact ? '0 60 400 180' : '20 30 360 252', kit, L) + '<span class="count"></span>';
    const svg = host.querySelector('svg'), q = s => svg.querySelector(s);
    const rabbit = q('#rabbit'), fox = q('#fox'), rbShadow = q('#rbShadow'), foxShadow = q('#foxShadow'), carrotsG = q('#carrots');
    const count = host.querySelector('.count');
    let steps = Math.max(1, opts.steps || 8), pos = Math.min(Math.max(0, opts.pos | 0), steps), moving = false;
    const X0 = opts.compact ? 40 : 52, X1 = 310;
    const xAt = i => X0 + (X1 - X0) * i / steps;

    // grass tufts and flowers in the meadow, off the track (deterministic)
    let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    let deco = '';
    for (let i = 0; i < 80; i++) {
      const x = rnd() * 410 - 5, y = 180 + rnd() * 100;
      if (y > 200 && y < 230) continue;
      deco += (L.deco || DECO)(x, y, i, rnd());
    }
    q('#deco').innerHTML = deco;

    function place(el, x, lift, s, flip) { el.setAttribute('transform', `translate(${x.toFixed(2)} ${(GROUND - lift).toFixed(2)}) scale(${(flip ? -s : s)} ${s})`) }
    function shadow(el, x, lift) { const k = Math.max(.45, 1 - lift / 60); el.setAttribute('transform', `translate(${x.toFixed(2)} ${GROUND + 1}) scale(${k.toFixed(3)})`) }
    let rx = xAt(0), fx = -40, foxFlip = false;
    const putRabbit = (x, lift = 0) => { rx = x; place(rabbit, x, lift, RS); shadow(rbShadow, x, lift) };
    const putFox = (x, lift = 0) => { fx = x; place(fox, x, lift, FS, foxFlip); shadow(foxShadow, x, lift); foxShadow.style.opacity = fox.classList.contains('gone') ? 0 : 1 };

    function layout() {
      q('#finish').setAttribute('transform', `translate(${(xAt(steps) - 14).toFixed(1)} ${GROUND})`);
      q('#start').setAttribute('transform', `translate(${(X0 - 16).toFixed(1)} ${GROUND})`);
      let c = '';
      for (let i = 1; i <= steps; i++) {
        const gold = i === steps;
        c += `<g class="carrot${i <= pos ? ' eaten' : ''}" data-i="${i}" transform="translate(${(xAt(i) + 16 * RS / 1.25).toFixed(1)} ${GROUND}) scale(${((gold ? 1.5 : 1.15) * CS).toFixed(3)})">${(L.carrot || CARROT)(gold, i)}</g>`;
      }
      carrotsG.innerHTML = c;
    }
    const carrot = i => carrotsG.querySelector(`[data-i="${i}"]`);
    function label() { count.textContent = `${pos} / ${steps}`; if (L.step) L.step(svg, pos, steps, xAt, GROUND) }
    // hop the rabbit from where it is to x, arcing up to height h
    const hop = (x, ms, h) => { const a = rx; return tween(ms, k => { const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; putRabbit(a + (x - a) * e, Math.sin(Math.PI * k) * h) }) };
    const foxTo = (x, ms) => { const a = fx; return tween(ms, k => putFox(a + (x - a) * k)) };
    const cls = (el, add, ...c) => c.forEach(n => el.classList.toggle(n, add));

    const api = {
      get pos() { return pos }, get steps() { return steps }, get busy() { return moving },
      async up() {
        if (moving || pos >= steps) return pos >= steps;
        moving = true; cls(rabbit, false, 'rb-idle');
        const to = pos + 1;
        cls(rabbit, true, 'rb-hop');
        await hop(xAt(to), 560, 16);
        cls(rabbit, false, 'rb-hop');
        pos = to; label();
        const c = carrot(to);
        if (c && !reduce()) {
          cls(rabbit, true, 'rb-munch'); c.classList.add('munch');
          await sleep(680);
          cls(rabbit, false, 'rb-munch');
        }
        if (c) { c.classList.remove('munch'); c.classList.add('eaten') }
        moving = false;
        return pos >= steps;
      },
      async down() {
        if (moving) return;
        moving = true; cls(rabbit, false, 'rb-idle');
        const back = Math.max(0, pos - 1), was = pos;
        // the fox tiptoes in from the left
        foxFlip = false; fox.classList.remove('gone'); cls(fox, true, 'fox-run');
        putFox(-40);
        const bite = rx - 44 * RS / 1.25;
        await foxTo(bite, Math.min(650, Math.max(280, (bite + 40) * 1.6)));
        cls(fox, false, 'fox-run'); cls(fox, true, 'fox-bite');
        await sleep(160);
        // nip! the rabbit jumps up and lands one step back
        cls(rabbit, true, 'rb-ouch');
        try { navigator.vibrate && navigator.vibrate(40) } catch (e) { }
        await sleep(90);
        cls(fox, false, 'fox-bite');
        const run = (async () => { await sleep(260); foxFlip = true; cls(fox, true, 'fox-giggle'); putFox(fx); await sleep(380); cls(fox, false, 'fox-giggle'); cls(fox, true, 'fox-run'); await foxTo(-50, 520); cls(fox, false, 'fox-run'); fox.classList.add('gone'); putFox(-50) })();
        run.catch(() => { }); // a reset may cancel it
        await hop(xAt(back), 620, 34);
        pos = back; label();
        cls(rabbit, false, 'rb-ouch'); cls(rabbit, true, 'rb-plaster', 'rb-rub');
        // the carrot it had eaten grows back, ready to try again
        const c = carrot(was); if (c && was > back) { c.classList.remove('eaten'); c.classList.add('grow'); setTimeout(() => c.classList.remove('grow'), 500) }
        await sleep(560);
        cls(rabbit, false, 'rb-rub');
        await run;
        moving = false;
      },
      win(text) { cls(rabbit, false, 'rb-idle', 'rb-plaster'); cls(rabbit, true, 'rb-party'); if (L.win) L.win(svg); kit.party(host, text) },
      reset() {
        kit.clearParty(host); if (L.reset) L.reset(svg);
        cls(rabbit, false, 'rb-party', 'rb-hop', 'rb-munch', 'rb-ouch', 'rb-rub', 'rb-plaster', 'rb-idle');
        fox.setAttribute('class', 'gone'); foxFlip = false; putFox(-50);
        moving = false; pos = 0; putRabbit(xAt(0)); layout(); label();
      },
      setSteps(n) { steps = Math.max(1, n | 0); pos = Math.min(pos, steps); putRabbit(xAt(pos)); layout(); label() },
      idleWalk() { cls(rabbit, true, 'rb-idle') }
    };
    putFox(-50); putRabbit(xAt(pos)); layout(); label();
    return api;
  }
  // draw: the rabbit, a carrot and the little fox for another scene (pi.js); css() adds their styles (the svg needs the class rbRace, the rabbit the id rabbit)
  Reward.register('rabbit', { name: 'Konijn', create, race: create, draw: { css: addCss, rabbit: () => RABBIT({}), carrot: CARROT, fox: () => FOX({}) } });
})();
