/* Reward scenes: the little game that moves forward on a right answer and back on a wrong one.
   Each scene registers itself (see rabbit.js) and returns the same small API:
     pos, steps, busy, up() -> Promise<reachedEnd>, down() -> Promise, win(text), reset(), setSteps(n), idleWalk()
   Usage on a page: const r = Reward(el, {steps: 8, compact: false})  // builds the scene chosen on this device
   (the reward is chosen on the home page only, by tapping its scene: r.next())
   The choice is kept per device in localStorage ('beloning').
   A scene registered with hidden: true (demir.js) is never offered or remembered: only a page that asks for it with
   opts.game gets it (the Demir sheets, a small surprise).
   A scene registered with season: {id, from: 'MM-DD', to: 'MM-DD'} (snowball.js, the Christmas theme) is a theme scene:
   only in that period (the dates included, it may run over New Year) is it in the chooser, and every device starts with it
   (the first theme scene registered). Several scenes may share a theme (Christmas: the snowball fight and the Christmas race);
   while a theme is on, the chooser offers only its scenes, the normal ones are back after the period.
   A choice made in the period is kept apart (localStorage 'beloning-<season id>', with the year the period started),
   so the choice from before ('beloning') stays untouched and comes back by itself after the period.
   The page gets the class thema-<id> on <html> while it is on (the home page dresses up).
   Reward.party(host, text) / Reward.clearParty(host): the party without a scene (the end of a challenge).
   For testing: ?thema=<id> forces a theme on, ?thema=uit forces every theme off (kept for this tab in sessionStorage). */
(function () {
  const KEY = 'beloning', DEFAULT = 'rabbit';
  const games = {}, order = []; // order: every scene that can be offered, in the order they registered
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = ms => new Promise(r => setTimeout(r, reduce() ? 0 : ms));

  /* party effects shared by every scene */
  let partyTimers = [], bannerTimer = 0;
  const COLS = ['#ff4f45', '#ffb020', '#22b35a', '#2d7ff9', '#ff6fb5', '#8b5cf6', '#ffd23f'];
  function overlay(id) { let e = document.getElementById(id); if (!e) { e = document.createElement('div'); e.id = id; document.body.appendChild(e) } return e }
  function confetti(n) {
    if (reduce()) return;
    const c = overlay('confetti');
    let h = '';
    for (let i = 0; i < n; i++) {
      const round = Math.random() < .4;
      h += `<i style="left:${(Math.random() * 100).toFixed(1)}%;background:${COLS[i % COLS.length]};--dx:${Math.round(Math.random() * 160 - 80)}px;--r:${Math.round(Math.random() * 1440 - 720)}deg;animation-duration:${(1.8 + Math.random() * 2).toFixed(2)}s;animation-delay:${(Math.random() * .6).toFixed(2)}s;${round ? 'border-radius:50%;width:10px;height:10px;' : ''}"></i>`;
    }
    c.insertAdjacentHTML('beforeend', h);
    partyTimers.push(setTimeout(() => { for (const i of [...c.children].slice(0, n)) i.remove() }, 4800));
  }
  function banner(text) {
    const b = overlay('banner'); b.textContent = text; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go');
    clearTimeout(bannerTimer); bannerTimer = setTimeout(() => b.classList.remove('go'), 2700); // also hides it when animations are off
  }
  function party(host, text) {
    host.classList.add('won'); document.body.classList.add('won');
    banner(text || 'Hoera!');
    confetti(90); partyTimers.push(setTimeout(() => confetti(70), 900), setTimeout(() => confetti(60), 1900));
    try { navigator.vibrate && navigator.vibrate([80, 60, 80, 60, 200]) } catch (e) { }
  }
  function clearParty(host) {
    partyTimers.forEach(clearTimeout); partyTimers = [];
    const c = document.getElementById('confetti'); if (c) c.innerHTML = '';
    const b = document.getElementById('banner'); if (b) b.classList.remove('go');
    host.classList.remove('won'); document.body.classList.remove('won');
  }
  /* animate a 0..1 value over ms; resolves at the end */
  function tween(ms, fn) {
    if (reduce() || ms <= 0) { fn(1); return Promise.resolve() }
    return new Promise(res => {
      const t0 = performance.now();
      const f = t => { const k = Math.min(1, (t - t0) / ms); fn(k); if (k < 1) requestAnimationFrame(f); else res() };
      requestAnimationFrame(f);
    });
  }

  /* sky, sun, stars and clouds shared by the scenes (uses the colours in base.css) */
  const SKY_DEFS = `
  <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
  <radialGradient id="gGlow"><stop offset="0" style="stop-color:var(--glow);stop-opacity:.9"/><stop offset="1" style="stop-color:var(--glow);stop-opacity:0"/></radialGradient>
  <g id="tree"><rect x="-1.6" y="-8" width="3.2" height="9" rx="1" fill="#8a5a35"/><circle cy="-14" r="8" style="fill:var(--tree1)"/><circle cx="-3" cy="-17" r="5.5" style="fill:var(--tree2)"/><circle cx="2.5" cy="-11" r="1.4" fill="#ff6b6b"/><circle cx="-4" cy="-10" r="1.2" fill="#ff6b6b"/></g>
  <g id="pine"><rect x="-1.3" y="-6" width="2.6" height="7" fill="#7a4e2d"/><path d="M0,-30 L9,-6 L-9,-6Z" style="fill:var(--tree1)"/><path d="M0,-30 L5,-17 L-1,-6 L-9,-6Z" style="fill:var(--tree2)"/></g>
  <path id="star5" d="M0,-5 1.5,-1.6 5,-1.5 2.3,.9 3.1,4.5 0,2.5 -3.1,4.5 -2.3,.9 -5,-1.5 -1.5,-1.6Z"/>`;
  const SKY = `
<rect x="-50" y="-50" width="500" height="340" fill="url(#gSky)"/>
<g transform="translate(66,50)">
  <circle r="46" fill="url(#gGlow)"/>
  <g id="sunG"><g id="rays" stroke-width="3" stroke-linecap="round" style="stroke:var(--sun)">${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<line x1="${(Math.cos(a) * 27).toFixed(1)}" y1="${(Math.sin(a) * 27).toFixed(1)}" x2="${(Math.cos(a) * 34).toFixed(1)}" y2="${(Math.sin(a) * 34).toFixed(1)}"/>` }).join('')}</g>
  <circle r="20" style="fill:var(--sun)"/><circle cx="-6" cy="-6" r="7" fill="#fff" opacity=".25"/></g>
</g>
<g fill="#fff" style="opacity:var(--stars)"><circle cx="120" cy="-20" r="1"/><circle cx="200" cy="-8" r="1.3"/><circle cx="250" cy="10" r="0.9"/><circle cx="330" cy="-22" r="1.2"/><circle cx="30" cy="0" r="1"/><circle cx="380" cy="20" r="0.9"/><circle cx="160" cy="72" r="0.8"/><circle cx="280" cy="62" r="1"/><circle cx="360" cy="-30" r="0.8"/><circle cx="100" cy="20" r="0.7"/></g>
<g class="cloud" style="fill:var(--cloud)" opacity=".92"><ellipse cx="160" cy="44" rx="24" ry="9"/><ellipse cx="176" cy="37" rx="15" ry="11"/><ellipse cx="146" cy="40" rx="10" ry="7"/></g>
<g class="cloud c2" style="fill:var(--cloud)" opacity=".8"><ellipse cx="292" cy="26" rx="19" ry="7"/><ellipse cx="304" cy="21" rx="11" ry="8"/></g>`;

  const kit = { reduce, sleep, tween, party, clearParty, SKY_DEFS, SKY };

  /* theme periods (see the top of this file). forced: 'uit', a season id, or null (go by the date) */
  let forced = null, season = null; // season: the theme that is on now, {id: its first scene, s: its season}
  try {
    const q = new URLSearchParams(location.search).get('thema');
    if (q) { if (/^[a-z]{2,12}$/.test(q)) { forced = q; sessionStorage.setItem('klimslim-thema', q) } else sessionStorage.removeItem('klimslim-thema') }
    else forced = sessionStorage.getItem('klimslim-thema');
  } catch (e) { }
  const md = s => { const m = /^(\d\d)-(\d\d)$/.exec(s || ''); return m ? +m[1] * 100 + +m[2] : 0 };
  function inSeason(s) {
    if (forced) return forced === s.id;
    const d = new Date(), now = (d.getMonth() + 1) * 100 + d.getDate(), a = md(s.from), b = md(s.to);
    return a <= b ? now >= a && now <= b : now >= a || now <= b;
  }
  /* the year the period started (6 January 2027 belongs to the period of December 2026) */
  function seasonYear(s) {
    const d = new Date(), now = (d.getMonth() + 1) * 100 + d.getDate();
    return d.getFullYear() - (md(s.from) > md(s.to) && now <= md(s.to) ? 1 : 0);
  }
  const seasonKey = () => 'beloning-' + season.s.id;

  /* Battery: the clouds, the flag, the leaves and the other endless animations keep the screen drawing 60 times a second.
     They rest after a while without a touch and in a background tab, and go on at the next touch. */
  const REST_MS = 20000;
  let resting = false, restTimer = 0, paused = [], wakers = [];
  const endless = a => !!a.effect && a.effect.getComputedTiming().iterations === Infinity;
  function rest() {
    clearTimeout(restTimer); resting = true;
    paused = paused.filter(a => a.playState === 'paused');
    for (const a of document.getAnimations()) if (endless(a) && a.playState === 'running') { a.pause(); paused.push(a) }
  }
  let lastWake = performance.now();
  function wake() {
    if (document.hidden) return;
    lastWake = performance.now();
    clearTimeout(restTimer); restTimer = setTimeout(rest, REST_MS);
    if (!resting) return;
    resting = false;
    for (const a of paused) if (a.playState === 'paused') a.play();
    paused = [];
    wakers.splice(0).forEach(f => f());
  }
  for (const e of ['pointerdown', 'keydown', 'touchstart', 'touchmove', 'wheel']) addEventListener(e, wake, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? rest() : wake());
  addEventListener('pageshow', wake);
  /* something endless that starts while resting (the party at the end of a 1-minute round) gets its turn */
  document.addEventListener('animationstart', e => {
    if (!resting || !e.target.getAnimations || !e.target.getAnimations().some(a => endless(a) && a.playState === 'running')) return;
    if (document.hidden) rest(); else wake();
  }, true);
  wake();

  /* the scenes in the chooser now: in a theme period only that theme's scenes, otherwise the normal ones */
  const offered = () => order.filter(id => season ? (games[id].season || {}).id === season.s.id : !games[id].season);
  function chosen() {
    const list = offered();
    if (season) { // in the period: the first theme scene, unless another one of the theme was tapped in this same period
      let v = null; try { v = localStorage.getItem(seasonKey()) } catch (e) { }
      const [id, y] = (v || '').split('@');
      return list.includes(id) && +y === seasonYear(season.s) ? id : season.id;
    }
    let v = null; try { v = localStorage.getItem(KEY) } catch (e) { }
    return list.includes(v) ? v : (list.includes(DEFAULT) ? DEFAULT : list[0]);
  }

  /* build the chosen scene (or opts.game) in host. The returned object stays the same when the
     scene is switched (next() or use(id)), so pages can keep one reference. */
  const Reward = function (host, opts) {
    opts = opts || {};
    let id, inner, wonText = null, pending = null, waiting = 0;
    /* A reset during a hop must not let the old hop finish: it would put the scene back on its old step.
       So the scene gets a kit whose sleep and tween throw CANCEL once reset() was called (epoch changed);
       the hop stops at its next wait, and up() / down() below swallow that. kit.raw is the plain kit. */
    const CANCEL = { cancelled: true };
    let epoch = 0;
    const live = () => { const e = epoch; return v => { if (e !== epoch) throw CANCEL; return v } };
    const cancellable = Object.assign({}, kit, {
      raw: kit,
      sleep: ms => { const ok = live(); return kit.sleep(ms).then(ok) },
      tween: (ms, fn) => { const ok = live(), e = epoch; return kit.tween(ms, k => { if (e === epoch) fn(k) }).then(ok) }
    });
    const quiet = p => Promise.resolve(p).catch(err => { if (err !== CANCEL) throw err });
    function build(next, pos, steps) {
      id = next;
      host.className = 'scene' + (opts.compact ? ' compact' : '');
      host.dataset.reward = id;
      inner = games[id].create(host, Object.assign({}, opts, { pos, steps }), cancellable);
    }
    const api = {
      get pos() { return inner.pos }, get steps() { return inner.steps }, get busy() { return inner.busy },
      get game() { return id },
      up: o => quiet(inner.up(o)).then(r => r === undefined ? inner.pos >= inner.steps : r), down: () => quiet(inner.down()),
      /* only the scene 'pi' has these (pi.html): the fox after a mistake, a light bulb on a stone reached with a hint */
      fox: () => quiet(inner.fox && inner.fox()), lamp: (i, on) => { if (inner.lamp) inner.lamp(i, on) },
      win(text) { wonText = text || 'Hoera!'; quiet(inner.win(text)) },
      reset() { wonText = null; epoch++; inner.reset() },
      setSteps: n => inner.setSteps(n), idleWalk: () => inner.idleWalk(),
      /* switch to another scene, keeping how far along the child is */
      use(next, now) { // now: switch at once, even mid-hop (fine for a preview; in a game, wait so no step is lost)
        if (!games[next] || next === id) return false;
        if (now && waiting) { clearInterval(waiting); waiting = 0 }
        if (inner.busy && !now) { // flip as soon as the current hop or fall is done
          pending = next;
          if (!waiting) { waiting = setInterval(() => { if (inner.busy) return; clearInterval(waiting); waiting = 0; api.use(pending) }, 80) }
          return true;
        }
        Reward.set(next);
        const w = wonText; kit.clearParty(host);
        build(next, inner.pos, inner.steps);
        if (w) inner.win(w);
        host.dispatchEvent(new CustomEvent('rewardchange', { bubbles: true, detail: next }));
        return true;
      },
      next() { const list = offered(); return api.use(list[(list.indexOf(id) + 1) % list.length]) }
    };
    build(games[opts.game] ? opts.game : chosen(), 0, opts.steps);
    return api;
  };
  /* def: {name: 'shown in the chooser', create(host, opts, kit) -> api, hidden: true to keep it out of the chooser,
     season: {id, from: 'MM-DD', to: 'MM-DD'} for a theme scene that is only offered in that period}.
     Scenes register one after another: a normal scene that registered first drops out of the chooser once a theme scene turns the theme on. */
  Reward.register = (id, def) => {
    const on = def.season ? inSeason(def.season) : !def.hidden;
    if (!games[id] && on) order.push(id);
    games[id] = def;
    if (def.season && on && !season) { season = { id, s: def.season }; document.documentElement.classList.add('thema-' + def.season.id) }
  };
  /* the definition of a registered scene (a theme scene may build on a normal one: snowball.js uses the rabbit race) */
  Reward.scene = id => games[id] || null;
  Reward.list = () => offered().map(id => ({ id, name: games[id].name }));
  Reward.get = chosen;
  Reward.set = id => { if (!offered().includes(id)) return; try { if (season) localStorage.setItem(seasonKey(), id + '@' + seasonYear(season.s)); else localStorage.setItem(KEY, id) } catch (e) { } };
  /* the party (confetti, banner, a buzz) without a scene, for a page's own finish (the end of a challenge, uitdaging.html) */
  Reward.party = (host, text) => party(host, text);
  Reward.clearParty = host => clearParty(host);
  /* the theme that is on now ('kerst'), or null */
  Reward.theme = () => season ? season.s.id : null;
  /* ms since the last touch: something that plays by itself and takes a while starts only when it can finish before the rest */
  Reward.quiet = () => performance.now() - lastWake;
  /* resolves at once while the page is in use; otherwise at the next touch (for anything that plays by itself) */
  Reward.awake = () => resting || document.hidden ? new Promise(r => wakers.push(r)) : Promise.resolve();
  window.Reward = Reward;
})();
