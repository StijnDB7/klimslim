/* Reward scene "sneeuwbal": the Christmas theme. A snowball fight in a winter world: the rabbit (Santa hat, scarf)
   and the fox (woolly hat with a pompom) each behind their own snow wall, a big Christmas tree in the middle,
   a cabin with lit windows and smoke, falling snow in three depths. In dark mode it is Christmas night:
   stars, the moon, northern lights and glowing windows.
   Right answer: the rabbit throws, the ball flies in an arc and bursts on the fox ("PATS!"); the fox gets snowier
   and his wall crumbles one piece (the wall and the bar at the top show how far the child is).
   Wrong answer: the fox throws one back, the rabbit gets snow in its face, shakes it off, and the fox's wall grows back a piece.
   Finish: a giant snowball rolls over the fox and he is a snowman (fox ears, carrot nose, his tail sticking out, smiling),
   the tree lights go on, the rabbit cheers, then the party. Nobody gets hurt: it stays soft and silly.
   Now and then, while the page is in use: Santa's sleigh passes the moon, a robin lands on the wall, a present falls.
   A theme scene: it is only offered from KERST_PERIODE.from to KERST_PERIODE.to (reward.js keeps the choice apart).
   The falling snow is CSS (moved by the compositor, cheap); every endless animation is CSS, so reward.js rests it.

   The second Christmas scene, "wortelkerst" (Kerstrace), is the rabbit race of rabbit.js in this winter world: the same play
   (Juist = hop to the next carrot and munch it, Fout = the fox sneaks up, one step back), dressed with the same Santa hat,
   scarf and woolly hat, a snowy path with paw prints behind the rabbit, carrots with a bow or a little light in heaps of snow,
   and the finish between two Christmas trees with a string of lights that goes on at the end. It shares KERST_PERIODE.
   Needs reward.js and rabbit.js first. */
(function () {
  /* the Christmas period: the scene is in the chooser and every device starts with it (month-day, both days included) */
  const KERST_PERIODE = { id: 'kerst', from: '12-01', to: '01-06' };

  const GROUND = 214;
  const NIGHT = 'calc(var(--stars) / .9)', DAY = 'calc(1 - var(--stars) / .9)';

  const CSS = `
.scene:is([data-reward=sneeuwbal],[data-reward=wortelkerst]),.sb-world{--sbSky1:light-dark(#79b4e4,#050b22);--sbSky2:light-dark(#d4eaf9,#22346c);
  --sbFar:light-dark(#d7e6f4,#33487e);--sbMid:light-dark(#e9f2fb,#4a5f97);--sbSnow1:light-dark(#ffffff,#c3d1ee);--sbSnow2:light-dark(#dbe8f6,#8497c9);
  --sbShade:light-dark(#b8cde6,#6c80b5);--sbWall:light-dark(#fbfdff,#dbe4f6);--sbPine1:light-dark(#2e7d55,#1b4a3d);--sbPine2:light-dark(#3f9768,#255e4b);
  --sbCloud:light-dark(#f4f8fc,#2c3c6c);--sbMoon:light-dark(#fffdf2,#fff4cf)}
.scene:is([data-reward=sneeuwbal],[data-reward=wortelkerst]) .count{z-index:2}
.sb-hud{position:absolute;left:10px;right:10px;top:8px;display:flex;align-items:flex-end;gap:6px;pointer-events:none;z-index:2}
.sb-side{flex:1;display:flex;flex-direction:column;gap:3px;min-width:0}
.sb-side b{align-self:flex-start;font:700 11px/1 var(--ui);color:#1d2b3a;background:rgba(255,255,255,.9);padding:3px 7px;border-radius:99px}
.sb-side.r b{align-self:flex-end}
.sb-side i{position:relative;display:block;height:11px;border-radius:99px;background:#1d2b3a;border:2px solid #1d2b3a;overflow:hidden}
.sb-side i s{position:absolute;top:0;bottom:0;left:0;border-radius:99px;transition:width .3s ease-out}
.sb-side i .lag{background:#bfe3ff;transition:width .5s ease-out .35s}
.sb-side i .hp{background:repeating-linear-gradient(-45deg,#e2483d 0 5px,#fff 5px 10px)}
.sb-side.r i s{left:auto;right:0}
.scene .sb-hud svg.sb-flake{position:static;inset:auto;width:20px;height:20px;flex:none;margin-bottom:-3px}
.scene.compact .sb-side b{display:none}
.scene.compact .sb-side i{height:9px}
.scene.compact .sb-hud svg.sb-flake{width:16px;height:16px;margin-bottom:-3px}
/* falling snow: three layers of dots drawn once, slid down by the compositor (one tile per loop, so it never jumps) */
.sb-snow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}
.sb-snow>i{position:absolute;left:-30px;right:-30px;top:-120px;bottom:0;animation:sbSway 6s ease-in-out infinite alternate}
.sb-snow>i>b{position:absolute;inset:0;background-size:var(--t) var(--t);animation:sbFall var(--d) linear infinite}
.sb-snow>i:nth-child(2){animation-duration:4.4s;animation-delay:-2s}
.sb-snow>i:nth-child(3){animation-duration:3.4s;animation-delay:-1s}
@keyframes sbFall{to{transform:translateY(var(--t))}}
@keyframes sbSway{from{transform:translateX(-9px)}to{transform:translateX(9px)}}
.sb-bob{animation:sbBob .9s ease-in-out infinite alternate}
#sbFox .sb-bob{animation-delay:-.45s}
@keyframes sbBob{to{transform:translateY(1.4px)}}
.sbArmF,.sbArmB,.sbHd,.sb-lean{transition:transform .13s}
.sbArmF{transform:rotate(58deg)}.sbArmB{transform:rotate(100deg)}
.p-wind .sbArmF{transform:rotate(-165deg)}.p-wind .sb-lean{transform:rotate(-8deg)}
.p-throw .sbArmF{transform:rotate(-20deg)}.p-throw .sb-lean{transform:rotate(9deg)}.p-throw .sbArmB{transform:rotate(130deg)}
.p-hit .sb-lean{transform:rotate(-10deg)}.p-hit .sbHd{transform:rotate(-14deg)}
.p-hit .sbArmF{transform:rotate(-120deg)}.p-hit .sbArmB{transform:rotate(-150deg)}
.p-oh .sbArmF{transform:rotate(-70deg)}.p-oh .sbArmB{transform:rotate(-110deg)}
.p-win .sbArmF{transform:rotate(-75deg)}.p-win .sbArmB{transform:rotate(-112deg)}
.p-win .sb-bob{animation:sbJump .38s cubic-bezier(.3,0,.5,1) infinite alternate}
@keyframes sbJump{to{transform:translateY(-11px)}}
.p-laugh .sb-bob{animation:sbBob .09s ease-in-out infinite alternate}
.p-shake .sbHd{animation:sbShake .1s ease-in-out 6 alternate}
@keyframes sbShake{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}
.sbHeld{opacity:0}.p-wind .sbHeld{opacity:1}
.sbFaceSnow{opacity:0;transition:opacity .35s}.p-face .sbFaceSnow{opacity:1;transition:none}
.sbFlick{opacity:0}
.p-shake .sbFlick{animation:sbFlick .55s ease-out forwards}
@keyframes sbFlick{0%{opacity:1;transform:none}100%{opacity:0;transform:translate(var(--x),var(--y))}}
.eH,.eX,.eO,.mO,.mY{display:none}
.p-hit .eN,.p-hit .mN,.p-face .eN{display:none}.p-hit .eX,.p-hit .mO{display:inline}
.p-oh .eN,.p-oh .mN{display:none}.p-oh .eO,.p-oh .mO{display:inline}
.p-win .eN,.p-win .mN,.p-laugh .eN,.p-laugh .mN{display:none}.p-win .eH,.p-win .mY,.p-laugh .eH,.p-laugh .mY{display:inline}
.p-throw .mN{display:none}.p-throw .mY{display:inline}
.sbScarf{transform-box:fill-box;transform-origin:50% 0;animation:sbFlap .7s ease-in-out infinite alternate}
@keyframes sbFlap{from{transform:rotate(-6deg)}to{transform:rotate(10deg)}}
.sbTail{animation:sbWag .8s ease-in-out infinite alternate}
@keyframes sbWag{to{transform:rotate(12deg)}}
.sbSp{opacity:0;transform-box:fill-box;transform-origin:50% 50%;transition:opacity .2s}
.sbSp.on{opacity:1;animation:sbSplat .35s cubic-bezier(.2,1.6,.4,1)}
@keyframes sbSplat{from{transform:scale(0)}}
.sbSay{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.sbSay.go{animation:sbPop .8s cubic-bezier(.2,1.6,.4,1) forwards}
.sbSay.big.go{animation-duration:1.5s}
@keyframes sbPop{0%{opacity:0;transform:scale(0) rotate(-18deg)}22%{opacity:1;transform:scale(1.15) rotate(5deg)}70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.05) translateY(-5px)}}
.sbPuff circle{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
.sbPuff.go circle{animation:sbPuff .75s ease-out forwards}
.sbPuff.go circle:nth-child(2n){animation-delay:.05s}
@keyframes sbPuff{0%{opacity:0;transform:scale(.2)}25%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.5) translateY(-6px)}}
#sbMan{display:none}.sb-man #sbMan{display:inline}.sb-man #sbFox{display:none}
.sb-man #sbMan>g{animation:sbGrow .5s cubic-bezier(.2,1.6,.4,1)}
@keyframes sbGrow{from{transform:scale(.6,.2)}}
/* the scenery: smoke from the cabin, the northern lights and the stars at night */
.sbSmoke circle{transform-box:fill-box;transform-origin:50% 50%;animation:sbSmoke 4.5s ease-out infinite;opacity:0}
.sbSmoke circle:nth-child(2){animation-delay:-1.5s}.sbSmoke circle:nth-child(3){animation-delay:-3s}
@keyframes sbSmoke{0%{opacity:0;transform:translate(0,0) scale(.5)}15%{opacity:.75}100%{opacity:0;transform:translate(10px,-34px) scale(2.2)}}
.sbNight{opacity:${NIGHT}}.sbDay{opacity:${DAY}}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .sbAur{animation:sbAur 9s ease-in-out infinite alternate}
  :root:not([data-theme=light]) .sbTw{animation:sbTw 1.8s ease-in-out infinite alternate}}
:root[data-theme=dark] .sbAur{animation:sbAur 9s ease-in-out infinite alternate}
:root[data-theme=dark] .sbTw{animation:sbTw 1.8s ease-in-out infinite alternate}
.sbAur.b2{animation-duration:12s!important;animation-direction:alternate-reverse!important}
.sbTw.t2{animation-delay:-.9s!important}
@keyframes sbAur{from{transform:translateX(-14px) skewX(-6deg)}to{transform:translateX(14px) skewX(6deg)}}
@keyframes sbTw{to{opacity:.25}}
/* the tree lights: dim until the finish, then on and twinkling */
.sbLt .b{opacity:.4;transition:opacity .25s}.sbLt .h{opacity:0;transition:opacity .25s}
.sb-lit .sbLt .b{opacity:1}.sb-lit .sbLt .h{opacity:.5}
.sb-lit .sbLt{animation:sbTw 1.1s ease-in-out infinite alternate}
.sb-lit .sbLt.t2{animation-delay:-.55s}
.sbStarH{opacity:0;transition:opacity .4s;transform-box:fill-box;transform-origin:50% 50%}
.sb-lit .sbStarH{opacity:.7;animation:sbPulse 1.4s ease-in-out infinite alternate}
@keyframes sbPulse{to{transform:scale(1.35);opacity:.35}}
.sbWing{transform-box:fill-box;transform-origin:20% 80%}
.sb-fly .sbWing{animation:sbFlapW .12s linear infinite alternate}
@keyframes sbFlapW{from{transform:rotate(-40deg)}to{transform:rotate(25deg)}}
`;
  function addCss() {
    if (document.getElementById('snowball-css')) return;
    const s = document.createElement('style'); s.id = 'snowball-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* a limb: an arm along +x from the shoulder with a mitten at the end (the snowball sits in it while winding up) */
  const arm = (cls, x, y, c, mit, ball) => `<g transform="translate(${x},${y})"><g class="${cls}"><path d="M0,0 L8,0" stroke="${c}" stroke-width="4.6" stroke-linecap="round"/><circle cx="10.4" r="3.7" fill="${mit}"/>${ball ? '<circle class="sbHeld" cx="12" cy="-3.6" r="3.6" fill="#fff" stroke="#9fb6d4" stroke-width=".6"/>' : ''}</g></g>`;
  const leg = (x, y, c, foot) => `<g transform="translate(${x},${y})"><path d="M0,0 L0,12" stroke="${c}" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="2.4" cy="13.6" rx="5.8" ry="2.7" fill="${foot}"/></g>`;
  const splat = (x, y, r, rot) => `<g transform="translate(${x},${y}) rotate(${rot})"><g class="sbSp"><circle r="${r}" fill="#fff"/><circle cx="${r * .9}" cy="${-r * .5}" r="${r * .55}" fill="#fff"/><circle cx="${-r * .8}" cy="${r * .6}" r="${r * .5}" fill="#fff"/><circle cx="${r * .3}" cy="${r * .95}" r="${r * .35}" fill="#fff"/><circle cx="${-r * .3}" cy="${-r * .35}" r="${r * .35}" fill="#e3eefa"/></g></g>`;

  /* the rabbit, facing right, feet at 0,0: Santa hat, red and white scarf */
  const RABBIT = `<g class="sb-lean"><g class="sb-bob">
  ${leg(-4, -15, '#e4d9cb', '#e4d9cb')}
  <circle cx="-10.5" cy="-19" r="4.4" fill="#fff"/><circle cx="-12.5" cy="-21" r="2.4" fill="#fff"/>
  ${arm('sbArmB', -1, -31, '#e4d9cb', '#2fa36b')}
  <ellipse cy="-24" rx="10" ry="12.5" fill="#f3ede4"/>
  <ellipse cx="3.2" cy="-23" rx="5.4" ry="8" fill="#fff"/>
  ${leg(3, -14, '#f3ede4', '#f3ede4')}
  <g transform="translate(-4,-34)"><path class="sbScarf" d="M0,0 L-3,13 L2,13.6 L4,0Z" fill="#e2483d"/><path d="M-1.2,5 L3.3,5.4 M-2.2,9.4 L2.6,9.8" stroke="#fff" stroke-width="1.6" fill="none"/></g>
  <g transform="translate(4,-44)"><g class="sbHd">
    <ellipse rx="10" ry="9" fill="#f3ede4"/>
    <path d="M-9.4,-6 C-10,-14 -4,-19.5 2,-19 C8,-18.5 10.4,-12 9.2,-6Z" fill="#e2483d"/>
    <path d="M-1,-18.6 C-8,-21 -14.6,-17 -17,-10.4 L-12.8,-9.6 C-11,-13.6 -7,-15 -2,-13.4Z" fill="#c9362c"/>
    <g transform="translate(-4,-9) rotate(-18)"><ellipse cy="-10" rx="3.5" ry="10.5" fill="#e9e1d6"/><ellipse cy="-9" rx="1.6" ry="7.6" fill="#ffb3c1"/></g>
    <g transform="translate(3,-10) rotate(10)"><ellipse cy="-10" rx="3.7" ry="10.8" fill="#f3ede4"/><ellipse cy="-9" rx="1.8" ry="7.8" fill="#ffb3c1"/></g>
    <rect x="-9.6" y="-8.4" width="19.2" height="5" rx="2.5" fill="#fff" stroke="#dde6f0" stroke-width=".5"/>
    <circle cx="-15.6" cy="-9.4" r="3.3" fill="#fff" stroke="#dde6f0" stroke-width=".5"/>
    <circle cx="6.6" cy="3.4" r="2.3" fill="#ff9ec0" opacity=".55"/>
    <g class="eN"><g class="eyes"><ellipse cx="5.2" cy="-.4" rx="1.6" ry="2" fill="#1d2b3a"/><circle cx="5.7" cy="-1.1" r=".55" fill="#fff"/></g></g>
    <path class="eX" d="M3.4,-2.4 L6.6,-.2 L3.4,2" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="eH" d="M3.4,.4 Q5.2,-2.4 7,.4" fill="none" stroke="#1d2b3a" stroke-width="1.3" stroke-linecap="round"/>
    <ellipse cx="10" cy="1.4" rx="1.6" ry="1.15" fill="#ff7a9a"/>
    <rect class="mN" x="7.8" y="3.6" width="2.2" height="2.3" rx=".5" fill="#fff" stroke="#cfc4b6" stroke-width=".35"/>
    <path class="mY" d="M6.6,3.4 Q9.4,8.6 10.8,3.2Z" fill="#8a2a3a"/>
    <ellipse class="mO" cx="8.6" cy="5" rx="1.5" ry="2" fill="#8a2a3a"/>
    <g class="sbFaceSnow"><circle cx="6" cy="1" r="5.6" fill="#fff"/><circle cx="10" cy="-1.6" r="3" fill="#fff"/><circle cx="2.4" cy="4.4" r="2.6" fill="#fff"/><circle cx="9.4" cy="4.6" r="2.4" fill="#fff"/><circle cx="4.6" cy="-.4" r="1.6" fill="#e3eefa"/></g>
    <g fill="#fff" stroke="#b8cde6" stroke-width=".4"><circle class="sbFlick" cx="9" cy="-2" r="1.6" style="--x:9px;--y:-8px"/><circle class="sbFlick" cx="10" cy="3" r="1.3" style="--x:11px;--y:3px"/><circle class="sbFlick" cx="3" cy="5" r="1.4" style="--x:-4px;--y:9px"/><circle class="sbFlick" cx="6" cy="-4" r="1.2" style="--x:2px;--y:-11px"/></g>
  </g></g>
  <path d="M-5.8,-36.4 Q1,-33.2 8.6,-36.6 L8.8,-32.6 Q1,-29.6 -6,-32.6Z" fill="#e2483d"/>
  <path d="M-3.4,-35.2 L-3,-31.4 M1.4,-34 L1.6,-30.6 M6,-35.4 L6.2,-31.6" stroke="#fff" stroke-width="1.5"/>
  ${arm('sbArmF', 4, -31, '#f3ede4', '#2fa36b', true)}
</g></g>`;

  /* the fox, same stance (mirrored in the scene), feet at 0,0: woolly hat with a pompom; splats show where the snow hit him */
  const SPLATS = [[6, -40, 3.4, 0], [-1, -24, 3.8, 30], [-15, -29, 3.2, 60], [5, -17, 3, 10], [8, -31, 2.8, 80], [-6, -34, 3, 20], [1, -52, 3.2, 40], [-3, -11, 3, 0]];
  const FOX = `<g class="sb-lean"><g class="sb-bob">
  <g transform="translate(-8,-20)"><g class="sbTail"><ellipse cx="-8" cy="-4" rx="11" ry="5" transform="rotate(-38 -8 -4)" fill="#f07a2a"/><ellipse cx="-15" cy="-10" rx="4" ry="3.2" transform="rotate(-38 -15 -10)" fill="#fff"/></g></g>
  ${leg(-4, -15, '#d9601a', '#4a2e22')}
  ${arm('sbArmB', -1, -31, '#d9601a', '#7b5cd6')}
  <ellipse cy="-24" rx="9.6" ry="12.5" fill="#f07a2a"/>
  <ellipse cx="3.4" cy="-24" rx="5" ry="8.4" fill="#fff"/>
  ${leg(3, -14, '#f07a2a', '#4a2e22')}
  <g transform="translate(4,-42)"><g class="sbHd">
    <circle r="7.6" fill="#f07a2a"/>
    <path d="M3,-3 L15,.4 Q14.6,3 11,3.4 L3,3.8Z" fill="#f07a2a"/>
    <path d="M-5,2 Q3,7.6 11,3.4 L3,1.6Z" fill="#fff"/>
    <path d="M-8.2,-2 Q-8,-13 0,-13 Q8,-13 8,-2Z" fill="#7b5cd6"/>
    <path d="M-7.4,-6 L7.6,-6 M-6.6,-9.4 L6.8,-9.4" stroke="#ffd23f" stroke-width="1.6"/>
    <circle cy="-14.4" r="3.6" fill="#ffd23f"/><circle cx="-1" cy="-15.4" r="1.2" fill="#fff" opacity=".6"/>
    <path d="M-7.6,-4 L-8.4,-15 L-2.8,-10Z" fill="#d9601a"/><path d="M-7,-7 L-7.4,-12.6 L-4.4,-9.6Z" fill="#4a2e22"/>
    <path d="M2.4,-10.4 L6.4,-17.4 L7.6,-6Z" fill="#f07a2a"/><path d="M4,-10 L6.2,-14.6 L6.8,-8.6Z" fill="#4a2e22"/>
    <rect x="-8.8" y="-4" width="17.4" height="4" rx="2" fill="#5b3fb8"/>
    <circle cx="15" cy=".6" r="1.6" fill="#1d2b3a"/>
    <g class="eN"><g class="eyes"><ellipse cx="5" cy="1.2" rx="1.3" ry="1.7" fill="#1d2b3a"/><circle cx="5.4" cy=".6" r=".45" fill="#fff"/></g></g>
    <path class="eX" d="M3.6,-.4 L6.4,1.4 L3.6,3" fill="none" stroke="#1d2b3a" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="eH" d="M3.2,1.6 Q5,-1 6.8,1.6" fill="none" stroke="#1d2b3a" stroke-width="1.2" stroke-linecap="round"/>
    <g class="eO"><circle cx="5" cy="1" r="2.2" fill="#fff" stroke="#1d2b3a" stroke-width=".6"/><circle cx="5.3" cy="1" r="1.1" fill="#1d2b3a"/></g>
    <path class="mN" d="M7.6,4.2 Q9.6,5.2 11.6,3.8" fill="none" stroke="#4a2e22" stroke-width=".8" stroke-linecap="round"/>
    <path class="mY" d="M7,3.6 Q10,8.4 12.4,3.4Z" fill="#8a2a3a"/>
    <ellipse class="mO" cx="9.4" cy="5" rx="1.4" ry="1.8" fill="#8a2a3a"/>
    ${SPLATS.slice(0, 1).concat(SPLATS.slice(6, 7)).map(([x, y, r, a]) => splat(x - 4, y + 42, r, a)).join('')}
  </g></g>
  ${SPLATS.filter((_, i) => i !== 0 && i !== 6).map(([x, y, r, a]) => splat(x, y, r, a)).join('')}
  ${arm('sbArmF', 4, -31, '#f07a2a', '#7b5cd6', true)}
</g></g>`;

  /* the fox as a snowman (after the giant snowball): his ears, his hat, a carrot nose and his tail sticking out, smiling */
  const MAN = `<g>
  <g transform="translate(-13,-12)"><g class="sbTail"><ellipse cx="-7" cy="-3" rx="10" ry="4.6" transform="rotate(-30 -7 -3)" fill="#f07a2a"/><ellipse cx="-13.4" cy="-7" rx="3.8" ry="3" transform="rotate(-30 -13.4 -7)" fill="#fff"/></g></g>
  <circle cy="-16" r="16" style="fill:var(--sbWall)"/><path d="M-15,-10 Q0,6 15,-10 Q10,0 0,0 Q-10,0 -15,-10Z" style="fill:var(--sbShade)" opacity=".6"/>
  <path d="M-8,-38 L-22,-48 M-18,-45 L-21,-52 M8,-38 L21,-46 M17,-43 L22,-50" stroke="#6b4a2e" stroke-width="1.6" stroke-linecap="round" fill="none"/>
  <circle cy="-38" r="11.5" style="fill:var(--sbWall)"/>
  <circle cx="3" cy="-41" r="1.3" fill="#1d2b3a"/><circle cx="3.4" cy="-36" r="1.3" fill="#1d2b3a"/><circle cx="3" cy="-31" r="1.3" fill="#1d2b3a"/>
  <path d="M-7,-48.4 Q0,-45 8,-48.6 L8.4,-45 Q0,-42 -7.2,-45Z" fill="#e2483d"/>
  <g transform="translate(1,-56)">
    <path d="M-6.6,-4 L-8,-15 L-2.2,-9Z" fill="#d9601a"/><path d="M-6.2,-7 L-6.8,-12.6 L-3.8,-9.4Z" fill="#4a2e22"/>
    <path d="M2.6,-9.6 L6.8,-16.4 L7.6,-5Z" fill="#f07a2a"/><path d="M4.2,-9.4 L6.4,-13.6 L6.8,-8Z" fill="#4a2e22"/>
    <circle r="9" style="fill:var(--sbWall)"/>
    <path d="M-8.4,-3.6 Q-8,-13.4 0,-13.4 Q8,-13.4 8.4,-3.6Z" fill="#7b5cd6"/>
    <path d="M-7.6,-7.4 L7.8,-7.4 M-6.4,-10.6 L6.6,-10.6" stroke="#ffd23f" stroke-width="1.6"/>
    <circle cy="-14.8" r="3.6" fill="#ffd23f"/>
    <rect x="-9" y="-5" width="18" height="4" rx="2" fill="#5b3fb8"/>
    <g class="eyes"><circle cx="1.6" cy="1" r="1.3" fill="#1d2b3a"/><circle cx="6" cy=".6" r="1.3" fill="#1d2b3a"/></g>
    <path d="M6.4,2.6 L17,4.4 L6.6,5.6Z" fill="#ff8a1f" stroke="#e06a10" stroke-width=".5" stroke-linejoin="round"/>
    <path d="M0,6 Q3.4,8.4 6.8,6.6" fill="none" stroke="#1d2b3a" stroke-width=".9" stroke-linecap="round"/>
    <circle cx="-1.4" cy="3.6" r="1.6" fill="#ff9ec0" opacity=".6"/>
  </g>
</g>`;

  /* the Christmas tree, base at 0,0: snowy tiers, a garland, baubles, lights (dim until the finish) and a star */
  const LIGHTS = [[-26, -16], [-12, -13], [3, -14], [18, -18], [30, -21], [-18, -40], [-5, -36], [8, -38], [19, -44], [-11, -62], [1, -59], [11, -64], [-24, -24], [24, -30], [-4, -76], [7, -80]];
  const LCOL = ['#ff4f45', '#ffd23f', '#3ddc84', '#4da3ff', '#ff6fb5'];
  const TREE = `
  <rect x="-5" y="-12" width="10" height="13" rx="1.5" fill="#7a4e2d"/>
  <path d="M-40,-10 L0,-54 L40,-10Z" style="fill:var(--sbPine1)"/><path d="M0,-54 L40,-10 L8,-10Z" style="fill:var(--sbPine2)" opacity=".55"/>
  <path d="M-40,-10 Q-34,-15 -28,-11 Q-22,-16 -15,-11 Q-8,-16 0,-11 Q8,-16 15,-11 Q22,-16 28,-11 Q34,-15 40,-10 Q20,-6 0,-7 Q-20,-6 -40,-10Z" style="fill:var(--sbWall)"/>
  <path d="M-31,-36 L0,-76 L31,-36Z" style="fill:var(--sbPine1)"/><path d="M0,-76 L31,-36 L6,-36Z" style="fill:var(--sbPine2)" opacity=".55"/>
  <path d="M-31,-36 Q-25,-41 -19,-37 Q-13,-42 -6,-37 Q0,-42 6,-37 Q13,-42 19,-37 Q25,-41 31,-36 Q15,-32 0,-33 Q-15,-32 -31,-36Z" style="fill:var(--sbWall)"/>
  <path d="M-21,-60 L0,-96 L21,-60Z" style="fill:var(--sbPine1)"/><path d="M0,-96 L21,-60 L4,-60Z" style="fill:var(--sbPine2)" opacity=".55"/>
  <path d="M-21,-60 Q-15,-65 -9,-61 Q-3,-66 3,-61 Q9,-66 15,-61 Q19,-64 21,-60 Q10,-56 0,-57 Q-10,-56 -21,-60Z" style="fill:var(--sbWall)"/>
  <path d="M0,-96 L5,-87 Q0,-85 -5,-87Z" style="fill:var(--sbWall)"/>
  <g fill="none" stroke="#ffcf3a" stroke-width="1.5" stroke-linecap="round" opacity=".9"><path d="M-30,-22 Q-2,-11 32,-27"/><path d="M-22,-46 Q0,-38 23,-50"/><path d="M-14,-68 Q0,-63 14,-71"/></g>
  <g>${[[-20, -20, '#e2483d'], [12, -17, '#2d7ff9'], [-6, -44, '#ffb020'], [14, -42, '#e2483d'], [-10, -68, '#2d7ff9'], [8, -66, '#ff6fb5'], [26, -14, '#ffb020'], [-30, -14, '#ff6fb5']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}"/><circle cx="${x - 1}" cy="${y - 1.1}" r="1" fill="#fff" opacity=".7"/>`).join('')}</g>
  <g class="sbLt">${LIGHTS.filter((_, i) => i % 2 === 0).map(([x, y], i) => `<circle class="h" cx="${x}" cy="${y}" r="4.6" fill="${LCOL[(i * 2) % 5]}"/><circle class="b" cx="${x}" cy="${y}" r="1.8" fill="${LCOL[(i * 2) % 5]}"/>`).join('')}</g>
  <g class="sbLt t2">${LIGHTS.filter((_, i) => i % 2 === 1).map(([x, y], i) => `<circle class="h" cx="${x}" cy="${y}" r="4.6" fill="${LCOL[(i * 2 + 1) % 5]}"/><circle class="b" cx="${x}" cy="${y}" r="1.8" fill="${LCOL[(i * 2 + 1) % 5]}"/>`).join('')}</g>
  <circle class="sbStarH" cy="-98" r="11" fill="#ffe680"/>
  <use href="#star5" transform="translate(0 -98) scale(1.9)" fill="#ffd23f" stroke="#d99a00" stroke-width=".6"/>
  <g transform="translate(-30,0)"><rect x="-6" y="-9" width="12" height="9" rx="1" fill="#e2483d"/><path d="M0,-9 V0 M-6,-5 H6" stroke="#ffd23f" stroke-width="1.6"/><path d="M0,-9 Q-4,-13 -4.4,-9.6 Q-2,-9 0,-9 Q4,-13 4.4,-9.6 Q2,-9 0,-9Z" fill="#ffd23f"/></g>
  <g transform="translate(29,1)"><rect x="-7" y="-11" width="14" height="11" rx="1" fill="#2d7ff9"/><path d="M0,-11 V0 M-7,-6 H7" stroke="#fff" stroke-width="1.8"/><path d="M0,-11 Q-4.6,-15.6 -5,-11.4 Q-2,-11 0,-11 Q4.6,-15.6 5,-11.4 Q2,-11 0,-11Z" fill="#fff"/></g>
  <g transform="translate(16,3)"><rect x="-5" y="-7" width="10" height="7" rx="1" fill="#22b35a"/><path d="M0,-7 V0" stroke="#ff6fb5" stroke-width="1.6"/></g>`;

  /* the cabin, base at 0,0: logs, a snowy roof, warm windows (glowing at night), a wreath and lights under the roof */
  const CABIN = `
  <circle cx="-9" cy="-12" r="15" fill="url(#sbWarm)" class="sbNight"/>
  <rect x="-20" y="-22" width="40" height="22" fill="#8a5a35"/>
  <g stroke="#6b4428" stroke-width="1"><path d="M-20,-16.5 H20 M-20,-11 H20 M-20,-5.5 H20"/></g>
  <rect x="11" y="-44" width="6" height="16" fill="#9a4a3a"/><rect x="10" y="-46" width="8" height="3" rx="1.5" style="fill:var(--sbWall)"/>
  <path d="M-25,-21 L0,-40 L25,-21Z" fill="#6d3f2a"/>
  <path d="M-27,-20 L0,-42 L27,-20 Q22,-17 18,-21 Q13,-17 8,-21 Q2,-17 -3,-21 Q-9,-17 -14,-21 Q-19,-17 -23,-20 Q-26,-17 -27,-20Z" style="fill:var(--sbWall)"/>
  <rect x="-15" y="-16" width="11" height="9" rx="1" fill="#ffcf4a"/><path d="M-9.5,-16 V-7 M-15,-11.5 H-4" stroke="#8a5a35" stroke-width="1.2"/>
  <rect x="3" y="-15" width="9" height="15" rx="1" fill="#5a3420"/><circle cx="10.4" cy="-7" r=".8" fill="#ffd23f"/>
  <circle cx="7.5" cy="-11" r="2.8" fill="none" stroke="#2e7d55" stroke-width="1.6"/><circle cx="7.5" cy="-8.4" r=".9" fill="#e2483d"/>
  <g>${[-20, -13, -6, 1, 8, 15].map((x, i) => `<circle cx="${x}" cy="${-19 - Math.abs(x) * .05}" r="1.3" fill="${LCOL[i % 5]}"/>`).join('')}</g>
  <g class="sbNight">${[-20, -13, -6, 1, 8, 15].map((x, i) => `<circle cx="${x}" cy="${-19 - Math.abs(x) * .05}" r="3.2" fill="${LCOL[i % 5]}" opacity=".4"/>`).join('')}</g>
  <g class="sbSmoke" style="fill:light-dark(#dfe6ee,#9aa7c6)"><circle cx="14" cy="-48" r="3"/><circle cx="14" cy="-48" r="3"/><circle cx="14" cy="-48" r="3"/></g>`;

  /* Santa's sleigh with a reindeer (red nose), flying to the left */
  const SLEIGH = `
  <g stroke="#6b4428" stroke-width="1" stroke-linecap="round" fill="none"><path d="M-21,-1 L-23,5 M-17,0 L-16,5 M-14,0 L-12,4.6 M-20,0 L-19.4,5.4"/><path d="M-25,-6 L-27,-10 M-26,-8 L-29,-8 M-23,-6 L-22,-10 M-22.4,-8.6 L-20,-9.6"/></g>
  <ellipse cx="-17" cy="-1" rx="6" ry="3" fill="#a06a3c"/><circle cx="-23.6" cy="-4" r="2.6" fill="#a06a3c"/>
  <circle cx="-26" cy="-3.6" r="1.3" fill="#ff3b30"/><circle cx="-26" cy="-3.6" r="2.6" fill="#ff3b30" opacity=".3"/>
  <path d="M-12,-1 Q-6,-4 -2,0" fill="none" stroke="#ffd23f" stroke-width=".8"/>
  <circle cx="7" cy="-7" r="3.4" fill="#8a5a35"/>
  <circle cx="3" cy="-5" r="3.6" fill="#e2483d"/><circle cx="2.6" cy="-10" r="2.3" fill="#ffd6b0"/>
  <path d="M.6,-9.4 Q1.6,-5.6 4.6,-9.4Z" fill="#fff"/><path d="M.4,-11 Q2.6,-15.6 5,-11Z" fill="#e2483d"/><circle cx="5.4" cy="-12.6" r="1" fill="#fff"/>
  <path d="M-3,-2 L11,-2 Q14,-2 14,-6 L16,-7 L16,1 Q16,4 12,4 L-1,4 Q-4,4 -3,-2Z" fill="#e2483d" stroke="#a82820" stroke-width=".6"/>
  <path d="M-5,6.4 L13,6.4 Q17,6.4 17.4,3" fill="none" stroke="#ffd23f" stroke-width="1.2" stroke-linecap="round"/>`;

  /* a robin, facing right, feet at 0,0 */
  const ROBIN = `<g class="sbRobin">
  <path d="M-5,-4 L-9,-6 L-8.4,-3Z" fill="#6b5442"/>
  <ellipse cx="-1" cy="-4.4" rx="4.8" ry="3.8" fill="#8a7058"/>
  <ellipse cx="1.4" cy="-3.6" rx="2.8" ry="2.8" fill="#ff7a2a"/>
  <circle cx="2.4" cy="-7.6" r="2.6" fill="#8a7058"/><circle cx="2.6" cy="-6.4" r="1.6" fill="#ff7a2a"/>
  <circle cx="3.2" cy="-8.2" r=".55" fill="#1d2b3a"/><path d="M4.8,-7.6 L6.6,-7.2 L4.8,-6.6Z" fill="#ffb020"/>
  <g transform="translate(-2,-5)"><path class="sbWing" d="M0,0 Q-4,-1 -5.4,2 Q-2,2.6 1,1Z" fill="#6b5442"/></g>
  <path d="M-1,-.8 V0 M1,-.8 V0" stroke="#6b4428" stroke-width=".6"/>
</g>`;

  const PRESENT = `<rect x="-5" y="-9" width="10" height="9" rx="1" fill="#ff6fb5"/><path d="M0,-9 V0 M-5,-4.5 H5" stroke="#ffd23f" stroke-width="1.6"/><path d="M0,-9 Q-4,-13 -4.4,-9.6 Q-2,-9 0,-9 Q4,-13 4.4,-9.6 Q2,-9 0,-9Z" fill="#ffd23f"/>`;

  const SPLASH = `<path d="M0,-13 C3,-11 4,-15 7,-12 C10,-9 14,-11 13,-6 C12,-2 17,0 13,3 C10,6 13,10 8,10 C4,10 3,15 0,12 C-3,15 -5,11 -8,11 C-13,11 -11,6 -14,3 C-17,0 -12,-3 -13,-6 C-14,-11 -9,-10 -7,-12 C-4,-15 -3,-11 0,-13Z" fill="#fff" stroke="#1d2b3a" stroke-width="1"/>
<text y="3.4" text-anchor="middle" font-size="8.6" font-weight="700" fill="#2d7ff9" style="font-family:var(--ui)"></text>`;

  const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><use href="#sbPine"/></g>`;

  /* falling snow: a few dots per tile (soft edge, a light blue rim so they show on a pale sky) */
  function flakes(t, n, r, a, speed, seed) {
    let h = seed; const rnd = () => (h = (h * 9301 + 49297) % 233280) / 233280;
    const g = [];
    for (let i = 0; i < n; i++) {
      const x = (rnd() * t).toFixed(0), y = (rnd() * t).toFixed(0);
      g.push(`radial-gradient(circle at ${x}px ${y}px,rgba(255,255,255,${a}) 0 ${r}px,rgba(150,180,220,${a * .35}) ${r + .5}px,transparent ${r + 1.2}px)`);
    }
    return `<i><b style="--t:${t}px;--d:${(t / speed).toFixed(2)}s;background-image:${g.join(',')}"></b></i>`;
  }
  const SNOW = `<div class="sb-snow" aria-hidden="true">${flakes(70, 4, 1.1, .75, 16, 1)}${flakes(100, 3, 1.8, .9, 28, 2)}${flakes(120, 2, 2.6, 1, 44, 3)}</div>`;

  const FLAKE = `<svg class="sb-flake" viewBox="-10 -10 20 20" aria-hidden="true"><g stroke="#1d2b3a" stroke-width="4.6" stroke-linecap="round">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0,-7.6 V7.6"/>`).join('')}</g><g stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0,-7.6 V7.6 M-2.4,-6 L0,-4 L2.4,-6 M-2.4,6 L0,4 L2.4,6"/>`).join('')}</g></svg>`;

  /* the winter world shared by both Christmas scenes: the defs (without star5, which the race gets from reward.js)
     and the backdrop from the sky to the middle hill with the cabin (pines: the snowy pines on that hill) */
  const DEFS = `
  <linearGradient id="sbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sbSky1)"/><stop offset="1" style="stop-color:var(--sbSky2)"/></linearGradient>
  <linearGradient id="sbField" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sbSnow1)"/><stop offset="1" style="stop-color:var(--sbSnow2)"/></linearGradient>
  <linearGradient id="sbAurG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b06bff" stop-opacity="0"/><stop offset=".45" stop-color="#7c5cff" stop-opacity=".5"/><stop offset=".8" stop-color="#3ddc97" stop-opacity=".75"/><stop offset="1" stop-color="#3ddc97" stop-opacity="0"/></linearGradient>
  <radialGradient id="sbWarm"><stop offset="0" stop-color="#ffc94a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc94a" stop-opacity="0"/></radialGradient>
  <radialGradient id="sbMoonG"><stop offset="0" stop-color="#fff6c8" stop-opacity=".7"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
  <g id="sbPine"><rect x="-1.3" y="-5" width="2.6" height="6" fill="#6b4a2e"/><path d="M0,-30 L10,-5 L-10,-5Z" style="fill:var(--sbPine1)"/>
    <path d="M0,-30 L4.4,-19 Q2,-17 0,-19 Q-2,-17 -4.4,-19Z" style="fill:var(--sbWall)"/><path d="M-7.6,-11 Q-4,-13.4 -1,-11 Q2,-13.4 5,-11 Q7,-13 7.6,-11 L9,-7.6 Q0,-5.6 -9,-7.6Z" style="fill:var(--sbWall)"/></g>`;
  const BACK = pines => `
<rect x="-50" y="-50" width="500" height="340" fill="url(#sbSky)"/>
<g class="sbNight">
  <g class="sbAur"><path d="M-80,96 C-50,90 -40,88 -20,84 C40,54 90,106 160,72 C220,44 280,94 340,64 C370,50 400,58 430,52 L430,124 C380,132 350,118 300,138 C240,160 200,118 150,140 C90,164 40,122 -20,142Z" fill="url(#sbAurG)" opacity=".75"/></g>
  <g class="sbAur b2"><path d="M-70,70 C-10,40 20,60 60,52 C120,38 170,78 240,52 C290,34 330,62 470,40 L470,88 C340,108 300,80 240,102 C180,124 130,90 60,110 C20,118 -10,100 -70,118Z" fill="url(#sbAurG)" opacity=".5"/></g>
  <g fill="#fff"><g class="sbTw">${[[30, 52], [72, 96], [118, 40], [160, 84], [236, 46], [270, 104], [300, 36], [384, 70], [52, 124], [140, 118], [372, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>
  <g class="sbTw t2">${[[90, 64], [196, 30], [258, 74], [330, 120], [12, 88], [212, 112], [366, 40], [104, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8"/>`).join('')}<use href="#star5" x="178" y="66" transform="scale(1)" opacity=".9"/></g></g>
</g>
<g transform="translate(352 118)"><circle r="30" fill="url(#sbMoonG)" class="sbNight"/><g style="opacity:calc(.5 + var(--stars) / 1.8)"><circle r="11" style="fill:var(--sbMoon)"/><circle cx="-3.4" cy="-2" r="2.4" fill="#000" opacity=".06"/><circle cx="3.6" cy="3" r="1.8" fill="#000" opacity=".06"/><circle cx="2" cy="-5" r="1.1" fill="#000" opacity=".06"/></g></g>
<g style="fill:var(--sbCloud)" opacity=".85"><ellipse cx="120" cy="76" rx="26" ry="8"/><ellipse cx="134" cy="69" rx="15" ry="10"/><ellipse cx="106" cy="72" rx="10" ry="7"/><ellipse cx="266" cy="60" rx="18" ry="6"/><ellipse cx="277" cy="55" rx="10" ry="7"/></g>
<g id="sbSleigh" transform="translate(-200 0)">${SLEIGH}</g>
<path d="M-10,168 C40,148 100,146 150,158 C200,168 250,144 310,148 C350,151 380,144 410,148 L410,300 L-10,300Z" style="fill:var(--sbFar)"/>
${pine(240, 154, .75)}${pine(254, 151, .9)}${pine(270, 152, .7)}${pine(378, 150, .8)}${pine(392, 152, .65)}${pine(150, 160, .7)}${pine(14, 164, .8)}
<path d="M-10,186 C60,172 130,182 200,178 C270,174 340,184 410,174 L410,300 L-10,300Z" style="fill:var(--sbMid)"/>
<g transform="translate(46 181) scale(.95)">${CABIN}</g>
${pines}`;

  const SVG = vb => `
<svg viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>
  <path id="star5" d="M0,-5 1.5,-1.6 5,-1.5 2.3,.9 3.1,4.5 0,2.5 -3.1,4.5 -2.3,.9 -5,-1.5 -1.5,-1.6Z"/>${DEFS}
</defs>${BACK(pine(84, 184, 1.05) + pine(330, 180, 1.1) + pine(350, 184, .85))}
<g id="sbTree" transform="translate(201 194) scale(.84)">${TREE}</g>
<path d="M-10,198 C100,190 300,200 410,192 L410,300 L-10,300Z" fill="url(#sbField)"/>
<g fill="#fff" opacity=".9">${[[30, 232], [150, 226], [176, 248], [232, 236], [372, 228], [56, 252], [318, 250], [260, 222]].map(([x, y]) => `<use href="#star5" transform="translate(${x} ${y}) scale(.35)"/>`).join('')}</g>
<ellipse id="sbRbSh" rx="12" ry="2.8" fill="#24406e" opacity=".18"/>
<ellipse id="sbFoxSh" rx="12" ry="2.8" fill="#24406e" opacity=".18"/>
<g id="sbPileR"></g><g id="sbPileF"></g>
<g id="sbFox">${FOX}</g>
<g id="sbMan">${MAN}</g>
<g id="sbRb">${RABBIT}</g>
<path id="sbWallR" style="fill:var(--sbWall);stroke:var(--sbShade)" stroke-width="1"/><path id="sbSeamR" fill="none" style="stroke:var(--sbShade)" stroke-width=".9"/>
<path id="sbWallF" style="fill:var(--sbWall);stroke:var(--sbShade)" stroke-width="1"/><path id="sbSeamF" fill="none" style="stroke:var(--sbShade)" stroke-width=".9"/>
<g id="sbChunks" style="fill:var(--sbWall);stroke:var(--sbShade)" stroke-width=".7" opacity="0"><circle r="3"/><circle r="2.4"/><circle r="3.4"/><circle r="2"/><circle r="2.6"/></g>
<g id="sbGiant" transform="translate(-200 0)"><circle r="16" style="fill:var(--sbWall);stroke:var(--sbShade)" stroke-width=".8"/><g class="sbRoll" fill="none" style="stroke:var(--sbShade)" stroke-width="1.2" stroke-linecap="round"><path d="M-9,-6 Q-2,-9 4,-4"/><path d="M2,7 Q8,5 10,-1"/><path d="M-11,4 Q-8,8 -3,9"/></g></g>
<g id="sbPuffG"><g class="sbPuff" fill="#fff">${[[-14, -6, 9], [0, -14, 11], [14, -6, 9], [-8, 6, 8], [8, 6, 8], [0, -30, 8], [-12, -24, 7], [12, -24, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g></g>
<g id="sbBall" opacity="0"><circle r="3.6" fill="#fff" stroke="#9fb6d4" stroke-width=".7"/><circle cx="-1" cy="-1" r="1.1" fill="#e3eefa"/></g>
<g id="sbRobinG" transform="translate(-200 0)">${ROBIN}</g>
<g id="sbGift" transform="translate(-200 0)">${PRESENT}</g>
<g id="sbHit"><g class="sbSay">${SPLASH}</g></g>
<g id="sbHihi"><g class="sbSay"><text text-anchor="middle" font-size="8" font-weight="700" fill="#fff" stroke="#1d2b3a" stroke-width="2.2" paint-order="stroke" style="font-family:var(--ui)">hihi!</text></g></g>
<g id="sbCheer"><g class="sbSay"><text text-anchor="middle" font-size="9" font-weight="700" fill="#ffd23f" stroke="#1d2b3a" stroke-width="2.4" paint-order="stroke" style="font-family:var(--ui)">Joepie!</text></g></g>
<g id="sbBoem" transform="translate(300 128)"><g class="sbSay big"><text text-anchor="middle" font-size="26" font-weight="700" fill="#fff" stroke="#1d2b3a" stroke-width="4.6" paint-order="stroke" stroke-linejoin="round" style="font-family:var(--ui)">BOEM!</text></g></g>
</svg>
${SNOW}
<div class="sb-hud"><div class="sb-side"><b>Konijn</b><i><s class="lag"></s><s class="hp"></s></i></div>${FLAKE}<div class="sb-side r"><b>Vos</b><i><s class="lag"></s><s class="hp"></s></i></div></div>`;

  function create(host, opts, kit) {
    const { reduce, sleep, tween } = kit;
    addCss();
    const S = opts.compact ? 1.12 : 1.3;
    host.innerHTML = SVG(opts.compact ? '0 60 400 180' : '20 22 360 236') + '<span class="count"></span>';
    const svg = host.querySelector('svg'), q = s => svg.querySelector(s);
    const rb = q('#sbRb'), fox = q('#sbFox'), man = q('#sbMan'), ball = q('#sbBall'), giant = q('#sbGiant'), puff = q('#sbPuffG');
    const hit = q('#sbHit'), hihi = q('#sbHihi'), cheer = q('#sbCheer'), boem = q('#sbBoem');
    const wallF = q('#sbWallF'), seamF = q('#sbSeamF'), chunks = [...q('#sbChunks').children];
    const count = host.querySelector('.count');
    const [rbBar, foxBar] = [...host.querySelectorAll('.sb-side i')];
    const splats = [...fox.querySelectorAll('.sbSp')];
    let steps = Math.max(1, opts.steps || 8), pos = Math.min(Math.max(0, opts.pos | 0), steps), moving = false;
    let rhp = 1, out = false, wonTok = 0;
    const RX = 100, FX = 300, WH = 24 * S, WW = 30 * S, BASE = GROUND + 4;
    const WRX = RX + 12 * S, WFX = FX - 12 * S;
    const hF = p => WH * (steps - p) / steps; // the fox's wall: full at the start, gone at the finish
    let wallH = hF(pos);

    const place = (el, x, y, sx, sy) => el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${sx} ${sy})`);
    place(rb, RX, GROUND, S, S); place(fox, FX, GROUND, -S, S); place(man, FX, GROUND, -S, S);
    q('#sbRbSh').setAttribute('transform', `translate(${RX} ${GROUND + 1}) scale(${(S / 1.3).toFixed(3)})`);
    q('#sbFoxSh').setAttribute('transform', `translate(${FX} ${GROUND + 1}) scale(${(S / 1.3).toFixed(3)})`);
    // a pile of snowballs behind each of them
    const pile = (x, f) => { let h = ''; [[-8, 0], [0, 0], [8, 0], [-4, -6.6], [4, -6.6], [0, -13]].forEach(([dx, dy]) => { h += `<circle cx="${(x + dx * f * S / 1.3).toFixed(1)}" cy="${(GROUND + 1 + dy * S / 1.3 - 3.6 * S / 1.3).toFixed(1)}" r="${(4 * S / 1.3).toFixed(2)}"/>` }); return `<g style="fill:var(--sbWall);stroke:var(--sbShade)" stroke-width=".7">${h}</g>` };
    q('#sbPileR').innerHTML = pile(RX - 24 * S, 1);
    q('#sbPileF').innerHTML = pile(FX + 24 * S, -1);

    /* a snow wall: a bumpy top, and the seams of the snow blocks it is built from (below a low heap: a little mound) */
    function wall(path, seam, cx, h) {
      const l = cx - WW / 2, r = cx + WW / 2, t = BASE - h, f = n => n.toFixed(1);
      if (h < 3.5) { path.setAttribute('d', `M${f(l - 4)},${f(BASE)} Q${f(cx - 6)},${f(BASE - 6)} ${f(cx)},${f(BASE - 5)} Q${f(cx + 9)},${f(BASE - 6)} ${f(r + 4)},${f(BASE)}Z`); seam.setAttribute('d', ''); return }
      path.setAttribute('d', `M${f(l)},${f(BASE)} L${f(l + 1)},${f(t + 4)} Q${f(l + 1)},${f(t)} ${f(l + 5)},${f(t)} Q${f(l + WW * .25)},${f(t - 2.6)} ${f(cx - WW * .08)},${f(t + .4)} Q${f(cx + WW * .12)},${f(t - 2.6)} ${f(r - WW * .22)},${f(t)} Q${f(r - 1)},${f(t - 1)} ${f(r - 1)},${f(t + 4)} L${f(r)},${f(BASE)}Z`);
      let d = '';
      const row = 8 * S;
      for (let i = 1; i * row < h - 3; i++) { const y = BASE - i * row; d += `M${f(l + 1.4)},${f(y)} H${f(r - 1.4)}` }
      for (let i = 0; i * row < h - 3; i++) {
        const y0 = BASE - i * row, y1 = Math.max(t + 2, y0 - row);
        for (const k of i % 2 ? [.33, .73] : [.5]) d += `M${f(l + WW * k)},${f(y0)} V${f(y1)}`;
      }
      seam.setAttribute('d', d);
    }
    wall(q('#sbWallR'), q('#sbSeamR'), WRX, 20 * S);
    const wallFox = h => { wallH = h; wall(wallF, seamF, WFX, h) };

    function bars() {
      foxBar.querySelectorAll('s').forEach(s => s.style.width = (100 * (steps - pos) / steps).toFixed(1) + '%');
      rbBar.querySelectorAll('s').forEach(s => s.style.width = (100 * rhp).toFixed(1) + '%');
      count.textContent = `${pos} / ${steps}`;
    }
    function snowy() { // the fox gets snowier with every hit
      const n = Math.round(splats.length * pos / steps);
      splats.forEach((s, i) => s.classList.toggle('on', i < n));
    }
    const cls = (el, add, ...c) => c.forEach(n => el.classList.toggle(n, add));
    function pop(g, x, y, text) {
      g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const s = g.querySelector('.sbSay'); if (text) s.querySelector('text').textContent = text;
      s.classList.remove('go'); void s.getBoundingClientRect(); s.classList.add('go');
    }
    const buzz = n => { try { navigator.vibrate && navigator.vibrate(n) } catch (e) { } };
    /* a snowball in an arc from (x0,y0) to (x1,y1) */
    async function fly(x0, y0, x1, y1, ms) {
      ball.setAttribute('opacity', 1);
      await tween(reduce() ? 0 : ms, k => {
        const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - Math.sin(Math.PI * k) * 46;
        ball.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(k * 540).toFixed(0)})`);
      });
      ball.setAttribute('opacity', 0);
    }
    /* chunks of the fox's wall fly off (when it crumbles) */
    function crumble(n) {
      if (reduce()) return;
      const g = q('#sbChunks'), top = BASE - wallH, v = chunks.slice(0, n).map((c, i) => ({ c, x: WFX + (i - n / 2) * 5, vx: (i - n / 2) * 20 + 14, vy: -50 - i * 9 }));
      g.setAttribute('opacity', 1);
      tween(620, k => {
        const t = k * .62;
        for (const p of v) p.c.setAttribute('transform', `translate(${(p.x + p.vx * t).toFixed(1)} ${(top + p.vy * t + 260 * t * t).toFixed(1)})`);
        g.setAttribute('opacity', (1 - k * k).toFixed(2));
      }).then(() => g.setAttribute('opacity', 0), () => g.setAttribute('opacity', 0)); // a reset cancels it too
    }
    const wallTo = (h, ms) => { const a = wallH; return tween(ms, k => wallFox(a + (h - a) * (1 - Math.pow(1 - k, 3)))) };
    const WORDS = ['PATS!', 'FLATS!', 'SPLASH!'];
    const rbHand = () => [RX + 2 * S, GROUND - 50 * S], foxHand = () => [FX - 2 * S, GROUND - 50 * S];

    const snowman = on => svg.classList.toggle('sb-man', on);
    function giantAt(x, sc, a) { giant.setAttribute('transform', `translate(${x.toFixed(1)} ${(GROUND + 2 - 16 * sc).toFixed(1)}) scale(${sc.toFixed(3)}) rotate(${a.toFixed(0)})`) }

    const api = {
      get pos() { return pos }, get steps() { return steps }, get busy() { return moving },
      async up() {
        if (moving || pos >= steps) return pos >= steps;
        moving = true;
        const to = pos + 1, last = to >= steps;
        cls(rb, true, 'p-wind'); await sleep(170);
        cls(rb, false, 'p-wind'); cls(rb, true, 'p-throw');
        const [hx, hy] = rbHand();
        await fly(hx, hy, FX - 7 * S, GROUND - 44 * S, 380);
        cls(fox, true, 'p-hit'); buzz(20);
        pos = to; rhp = Math.min(1, rhp + 1 / steps); bars(); snowy();
        pop(hit, FX - 6 * S, GROUND - 60 * S, last ? 'SPLASH!' : WORDS[Math.floor(Math.random() * WORDS.length)]);
        crumble(last ? 5 : 3);
        await wallTo(hF(pos), 300);
        cls(rb, false, 'p-throw');
        if (!last) {
          await sleep(120);
          cls(fox, false, 'p-hit');
        } else {
          // the finish: a giant snowball rolls in from the right, and the fox is a snowman
          cls(fox, false, 'p-hit'); cls(fox, true, 'p-oh');
          await sleep(260);
          const x0 = 450;
          await tween(reduce() ? 0 : 900, k => { const e = k * k * (3 - 2 * k), x = x0 + (FX + 2 - x0) * e, sc = (.55 + .45 * e) * S; giantAt(x, sc, -(x0 - x) / (16 * sc) * 57.3) });
          out = true;
          if (!reduce()) { puff.setAttribute('transform', `translate(${FX} ${GROUND - 14 * S}) scale(${S})`); const p = puff.firstElementChild; p.classList.remove('go'); void p.getBoundingClientRect(); p.classList.add('go') }
          buzz(60);
          await sleep(160);
          giantAt(-200, 1, 0); cls(fox, false, 'p-oh'); snowman(true);
          q('#sbFoxSh').style.opacity = 1;
          pop(boem, FX, GROUND - 92 * S);
          await sleep(450);
        }
        moving = false;
        return pos >= steps;
      },
      async down() {
        if (moving) return;
        moving = true;
        const back = Math.max(0, pos - 1);
        cls(fox, true, 'p-wind'); await sleep(170);
        cls(fox, false, 'p-wind'); cls(fox, true, 'p-throw');
        const [hx, hy] = foxHand();
        await fly(hx, hy, RX + 9 * S, GROUND - 44 * S, 380);
        cls(rb, true, 'p-face'); buzz(40);
        pop(hit, RX + 8 * S, GROUND - 62 * S, 'PLOF!');
        rhp = Math.max(.2, rhp - 1 / steps); pos = back; bars(); snowy();
        cls(fox, false, 'p-throw'); cls(fox, true, 'p-laugh');
        pop(hihi, FX + 2 * S, GROUND - 74 * S);
        const grow = wallTo(hF(pos), 380); grow.catch(() => { }); // the fox pats his wall back up (a reset may cancel it)
        await sleep(330);
        cls(rb, true, 'p-shake'); cls(rb, false, 'p-face'); // shake it off
        await Promise.all([grow, sleep(620)]);
        cls(rb, false, 'p-shake'); cls(fox, false, 'p-laugh');
        moving = false;
      },
      async win(text) {
        cls(rb, false, 'p-face', 'p-shake', 'p-wind', 'p-throw'); cls(rb, true, 'p-win');
        svg.classList.add('sb-lit'); // the tree lights go on
        pop(cheer, RX + 2 * S, GROUND - 80 * S);
        const t = ++wonTok;
        await sleep(450);
        if (t === wonTok && svg.isConnected) kit.party(host, text);
      },
      reset() {
        wonTok++; ball.setAttribute('opacity', 0);
        kit.clearParty(host);
        rb.setAttribute('class', ''); fox.setAttribute('class', '');
        svg.classList.remove('sb-lit'); snowman(false); giantAt(-200, 1, 0);
        [hit, hihi, cheer, boem].forEach(g => g.querySelector('.sbSay').classList.remove('go'));
        moving = false; pos = 0; rhp = 1; out = false; wallFox(hF(0)); bars(); snowy();
      },
      setSteps(n) { steps = Math.max(1, n | 0); pos = Math.min(pos, steps); if (!out) wallFox(hF(pos)); bars(); snowy() },
      idleWalk() { }
    };
    out = pos >= steps;
    wallFox(hF(pos)); snowman(out); bars(); snowy();
    surprises(svg, host, kit.raw || kit, { id: 'sneeuwbal', robin: [WRX + 4, BASE - 20 * S + 1], gift: [248, 204] });
    return api;
  }

  /* now and then, while the page is in use: the sleigh passes the moon, a robin lands on the wall (at.robin: where),
     a present falls (at.gift: where it lands). Only when it can finish before the scene rests (20 s after the last touch);
     stops when the scene (at.id) is gone. */
  async function surprises(svg, host, kit, at) {
    if (kit.reduce()) return;
    const alive = () => svg.isConnected && host.dataset.reward === at.id;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const q = s => svg.querySelector(s);
    const PLAY = [
      async () => { // Santa's sleigh, right to left, past the moon
        const g = q('#sbSleigh');
        await kit.tween(7000, k => g.setAttribute('transform', `translate(${(430 - 480 * k).toFixed(1)} ${(122 - 34 * k + Math.sin(k * 18) * 2.4).toFixed(1)}) scale(1.4)`));
        g.setAttribute('transform', 'translate(-200 0)');
      },
      async () => { // a robin lands on the rabbit's wall, looks around, flies off
        const g = q('#sbRobinG'), [x1, y1] = at.robin;
        g.classList.add('sb-fly');
        await kit.tween(1500, k => { const e = 1 - Math.pow(1 - k, 2); g.setAttribute('transform', `translate(${(-20 + (x1 + 20) * e).toFixed(1)} ${(70 + (y1 - 70) * e - Math.sin(Math.PI * k) * 14).toFixed(1)}) scale(1.6)`) });
        g.classList.remove('sb-fly');
        for (let i = 0; i < 3; i++) { await wait(700); await kit.tween(220, k => g.setAttribute('transform', `translate(${(x1 + (i % 2 ? -3 : 3) * k).toFixed(1)} ${(y1 - Math.sin(Math.PI * k) * 3).toFixed(1)}) scale(${i % 2 ? -1.6 : 1.6} 1.6)`)) }
        await wait(600);
        g.classList.add('sb-fly');
        await kit.tween(1400, k => g.setAttribute('transform', `translate(${(x1 + 10 + 60 * k).toFixed(1)} ${(y1 - 110 * k * k).toFixed(1)}) scale(1.6)`));
        g.classList.remove('sb-fly'); g.setAttribute('transform', 'translate(-200 0)');
      },
      async () => { // a present falls from the sky, bounces in the snow next to the tree, and melts away
        const g = q('#sbGift'), [x, y] = at.gift;
        g.removeAttribute('opacity');
        await kit.tween(1300, k => { const b = k < .8 ? (k / .8) ** 2 : 1 - Math.sin(Math.PI * (k - .8) / .2) * .06; g.setAttribute('transform', `translate(${(x - 10 + 10 * k).toFixed(1)} ${(20 + (y - 20) * b).toFixed(1)}) rotate(${(Math.sin(k * 14) * 18 * (1 - k)).toFixed(1)}) scale(1.1)`) });
        await wait(2600);
        await kit.tween(600, k => g.setAttribute('opacity', (1 - k).toFixed(2)));
        g.setAttribute('transform', 'translate(-200 0)'); g.removeAttribute('opacity');
      }
    ].filter((_, i) => i !== 1 || at.robin);
    let last = -1;
    await wait(6000 + Math.random() * 4000);
    while (alive()) {
      await Reward.awake();
      if (!alive()) return;
      if (!document.hidden && Reward.quiet() < 11000) {
        let i; do { i = Math.floor(Math.random() * PLAY.length) } while (i === last && PLAY.length > 1);
        last = i;
        await PLAY[i]();
      }
      await wait(12000 + Math.random() * 10000);
    }
  }

  Reward.register('sneeuwbal', { name: 'Sneeuwballengevecht', season: KERST_PERIODE, create });
  /* ---- the Christmas race (wortelkerst): rabbit.js's race with a Christmas look ---- */
  const RACE_CSS = `
.kPaw{opacity:.9}
.carrot .kLt{transform-box:fill-box;transform-origin:50% 50%;animation:sbTw 1.3s ease-in-out infinite alternate}
.carrot .kLt.t2{animation-delay:-.65s}
.carrot.eaten .kBow{display:none}
.sb-lit .kGar .h{opacity:.55}
`;
  function addRaceCss() {
    addCss();
    if (document.getElementById('wortelkerst-css')) return;
    const s = document.createElement('style'); s.id = 'wortelkerst-css'; s.textContent = RACE_CSS; document.head.appendChild(s);
  }
  const RACE = {
    defs: DEFS + `
  <pattern id="kCandy" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="3" height="6" fill="#e2483d"/></pattern>`,
    /* the winter world, a snowy meadow and the track: a path trodden in the snow with a bank of snow along both edges */
    land: BACK(pine(98, 186, .9) + pine(214, 181, .8) + pine(228, 184, .65)) + `
<path d="M-10,192 C80,184 170,190 240,186 C310,182 360,188 410,184 L410,300 L-10,300Z" fill="url(#sbField)"/>
<g id="deco"></g>
<g id="sbGift" transform="translate(-200 0)">${PRESENT}</g>
<path d="M-10,205 C100,202 300,207 410,204 L410,225 C300,228 100,222 -10,225Z" style="fill:light-dark(#cddcee,#53659b)"/>
<path d="M-10,212 C100,209 300,214 410,211 M-10,219 C100,216 300,221 410,218" fill="none" style="stroke:var(--sbShade)" stroke-width="1" opacity=".55"/>
<path d="M-10,206 C20,201 40,206 70,203 C100,200 120,206 150,204 C190,201 210,207 250,205 C290,202 320,208 350,205 C380,202 395,206 410,204 L410,201 C300,197 100,199 -10,201Z" style="fill:var(--sbSnow1)"/>
<path d="M-10,224 C30,228 60,223 100,226 C140,229 170,223 210,226 C250,229 290,224 330,227 C360,229 390,224 410,225 L410,230 C300,232 100,230 -10,230Z" style="fill:var(--sbSnow1)"/>`,
    /* little snow humps and sparkles in the meadow */
    deco: (x, y, i, k) => k < .55 ? `<path d="M${(x - 4).toFixed(1)},${y.toFixed(1)} q4,-3.4 8,0" fill="none" stroke-width="1.1" stroke-linecap="round" style="stroke:var(--sbShade)" opacity=".7"/>`
      : k < .8 ? `<use href="#star5" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.3)" fill="#fff" opacity=".95"/>` : '',
    /* the finish: a candy-cane line between two decorated trees, a string of lights between them (on at the end) */
    finish: (() => {
      const a = [-12, -44], c = [24, -22], b = [61, -44], n = 9;
      let bulbs = '';
      for (let i = 1; i < n; i++) {
        const t = i / n, x = (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], y = (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1], col = LCOL[i % 5];
        bulbs += `<g class="sbLt${i % 2 ? ' t2' : ''}"><circle class="h" cx="${x.toFixed(1)}" cy="${(y + 2.6).toFixed(1)}" r="4.4" fill="${col}"/><circle class="b" cx="${x.toFixed(1)}" cy="${(y + 2.6).toFixed(1)}" r="1.9" fill="${col}"/></g>`;
      }
      return `
  <g transform="translate(-12 -9) scale(.56)">${TREE}</g>
  <g transform="translate(61 -9) scale(.56)">${TREE}</g>
  <rect x="-4" y="-11" width="8" height="21" fill="url(#kCandy)" opacity=".95"/>
  <g class="kGar"><path d="M${a} Q${c} ${b}" fill="none" stroke="#2e7d55" stroke-width="1.2"/>${bulbs}</g>`;
    })(),
    trail: '<g id="kTrail" class="kPaw" style="fill:var(--sbShade)"></g>',
    /* Santa hat on the rabbit's head (the front ear pokes out through it), the white brim and pompom after that ear */
    hat: `<path d="M-1,-29.8 C-1.4,-37.4 3.6,-42 9,-41.6 C14.4,-41.2 17.2,-36.6 16.4,-30.2Z" fill="#e2483d"/>
    <path d="M5,-41.4 C-1,-43.6 -6.6,-40.6 -8.4,-34.6 L-4.6,-33.8 C-3.4,-37 0,-38.6 4,-37.6Z" fill="#c9362c"/>`,
    brim: `<rect x="-2" y="-34.2" width="19.4" height="4.6" rx="2.3" fill="#fff" stroke="#dde6f0" stroke-width=".5" transform="rotate(4 8 -32)"/>
    <circle cx="-7.6" cy="-34.4" r="3" fill="#fff" stroke="#dde6f0" stroke-width=".5"/>`,
    /* red and white scarf round the neck, one end flapping behind */
    scarf: `<g transform="translate(-1,-19)"><path class="sbScarf" d="M0,0 L-4.6,10 L-.6,11 L2.6,0Z" fill="#e2483d"/></g>
  <path d="M-2,-21.6 Q6,-16.6 13.6,-20 L14,-16.2 Q6,-12.6 -2.4,-17.6Z" fill="#e2483d"/>
  <path d="M2,-19 L2.4,-15 M6.6,-17.6 L6.8,-13.8 M11,-18.4 L11.2,-14.6" stroke="#fff" stroke-width="1.4"/>`,
    /* woolly hat on the fox, his ears poking out, a pompom between them */
    foxHat: `<path d="M-6.6,-5 Q-6.8,-15 .2,-15 Q7.2,-15 7,-5Z" fill="#7b5cd6"/>
    <path d="M-6.2,-8.4 L6.6,-8.4 M-5,-11.6 L5.4,-11.6" stroke="#ffd23f" stroke-width="1.4"/>
    <path d="M-5.8,-9.6 L-7.4,-18 L-2.6,-13.2Z" fill="#d9601a"/><path d="M-5.6,-12 L-6.2,-16 L-4,-13.6Z" fill="#4a2e22"/>
    <path d="M2.6,-13.4 L6,-18.6 L6.8,-10Z" fill="#f07a2a"/><path d="M4,-13.2 L5.6,-16.2 L6,-11.6Z" fill="#4a2e22"/>
    <circle cx=".2" cy="-16" r="2.8" fill="#ffd23f"/><circle cx="-.6" cy="-16.8" r=".9" fill="#fff" opacity=".6"/>
    <rect x="-7.2" y="-7.6" width="14.6" height="3" rx="1.5" fill="#5b3fb8"/>`,
    /* a carrot in a heap of snow, with a red bow (odd) or a little light (even); the golden one gets both and a glow */
    carrot: (gold, i) => `
<path d="M-8.6,1.4 Q-7.6,-3.6 -3,-3 Q0,-5 3.4,-3 Q8,-3.6 8.6,1.4Z" style="fill:var(--sbShade)" opacity=".8"/>
${gold ? '<circle cy="-8" r="11" fill="#ffe680" opacity=".35"/>' : ''}
<g class="ck">
  <g class="leaf" fill="none" stroke="${gold ? '#2aa84a' : '#3fae3a'}" stroke-width="2.2" stroke-linecap="round"><path d="M-1,-8 Q-5,-13 -3.4,-18"/><path d="M0,-8.6 Q0.6,-15 1.4,-20.6"/><path d="M1,-8 Q4.6,-12 5.6,-16"/></g>
  <path d="M-4.8,-7.6 Q0,-10.4 4.8,-7.6 L3,1.4 L-3,1.4Z" fill="${gold ? '#ffc928' : '#ff8a1f'}"/>
  <path d="M-3.2,-4.6 L-1,-4.8 M1.4,-2 L3.4,-2.2" stroke="${gold ? '#e0a400' : '#d9650c'}" stroke-width=".8" stroke-linecap="round"/>
  ${gold || i % 2 ? `<g class="kBow"><path d="M0,-8.4 C-4.6,-12.6 -6,-6.2 0,-8.4 C6,-6.2 4.6,-12.6 0,-8.4Z" fill="#e2483d" stroke="#a82820" stroke-width=".4"/><path d="M-.4,-8.2 L-2.4,-4.6 M.4,-8.2 L2.4,-4.6" stroke="#e2483d" stroke-width="1.1" stroke-linecap="round"/><circle cy="-8.4" r="1.1" fill="#c9362c"/></g>` : ''}
  ${gold || !(i % 2) ? `<path d="M-4.4,-6.2 Q0,-3.6 4,-6.4" fill="none" stroke="#2e7d55" stroke-width=".6"/><circle class="kLt" cx="-2.2" cy="-4.8" r="1.2" fill="${LCOL[i % 5]}"/><circle class="kLt t2" cx="1.8" cy="-4.9" r="1.2" fill="${LCOL[(i + 2) % 5]}"/>` : ''}
</g>
<g class="crumbs" fill="${gold ? '#ffc928' : '#ff8a1f'}"><circle cx="-2" cy="-6" r="1" style="--x:-7px;--y:-6px"/><circle cx="1" cy="-7" r=".9" style="--x:3px;--y:-9px"/><circle cx="3" cy="-5" r="1.1" style="--x:8px;--y:-4px"/></g>
<path d="M-9.4,2.4 Q-9,-2.2 -5,-1.6 Q-3,-4 0,-2.2 Q3,-4.2 5.4,-1.8 Q9.2,-2 9.4,2.4 Q0,4 -9.4,2.4Z" style="fill:var(--sbWall);stroke:var(--sbShade)" stroke-width=".5"/>`,
    after: SNOW,
    /* paw prints in the snow from the start to just behind the rabbit */
    step(svg, pos, steps, xAt, ground) {
      const g = svg.querySelector('#kTrail'), end = xAt(pos) - 14;
      let h = '';
      for (let x = xAt(0) + 6, n = 0; x < end; x += 11, n++) {
        const y = ground + 5 + (n % 2 ? 1.6 : 0);
        h += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.4" ry="1.1"/><ellipse cx="${(x + 1).toFixed(1)}" cy="${(y + 2.6).toFixed(1)}" rx="2.4" ry="1.1"/><circle cx="${(x - 4.4).toFixed(1)}" cy="${(y + .6).toFixed(1)}" r=".9"/><circle cx="${(x - 4).toFixed(1)}" cy="${(y + 2.2).toFixed(1)}" r=".9"/>`;
      }
      g.innerHTML = h;
    },
    win: svg => svg.classList.add('sb-lit'),   // the lights on the trees and the string go on
    reset: svg => svg.classList.remove('sb-lit')
  };
  const raceScene = Reward.scene && Reward.scene('rabbit');
  if (raceScene && raceScene.race) Reward.register('wortelkerst', {
    name: 'Kerstrace', season: KERST_PERIODE,
    create(host, opts, kit) {
      addRaceCss();
      const api = raceScene.race(host, opts, kit, RACE);
      surprises(host.querySelector('svg'), host, kit.raw || kit, { id: 'wortelkerst', gift: [176, 197] });
      return api;
    }
  });

  /* the winter world for the fox hunt of the challenge (assets/jacht.js), whatever the date: the drawings, the defs
     (with star5), the falling snow and the CSS (its colours are on .sb-world as well as on the scenes) */
  window.Sneeuw = { addCss, DEFS: '<path id="star5" d="M0,-5 1.5,-1.6 5,-1.5 2.3,.9 3.1,4.5 0,2.5 -3.1,4.5 -2.3,.9 -5,-1.5 -1.5,-1.6Z"/>' + DEFS, RABBIT, FOX, CABIN, SNOW, SPLASH, FLAKE };
})();
