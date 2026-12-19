/* Kaart: a map to point at. A few dots on a map, the child taps the place that is asked ("Waar ligt Japan?").
   Used by the Wereldkaart (verbind.html, EXAMPLES.wereldkaart.map) and made to be used again by other map games.
   It only shows and answers taps: what is asked, the score and the reward stay with the game.

   A map file is our own SVG (voorbeelden/<name>.svg, drawn by voorbeelden/bron/kaart.py, which explains the format), put inline in the page:
     - every region of a place has the class k-<id>; regions that nest carry both ids ("k-azi k-cn": China is in Asia)
     - <metadata id="k-places">: [{id, name, q, at: [x, y], dot: [x, y], in: [ids], no: [ids], ring}] in viewBox units:
       at is where the place's line points, dot where its dot sits (the same spot for a big place: no line),
       in and no: places it is never shown with (it lies in them, or they would be confusing together),
       ring: a ring of that radius around a tiny place when it lights up (België)
     - an empty <g id="k-lines">, where the lines from the dots to their places are drawn
   The dots are HTML buttons placed in % of the map: they stay exactly on their spot when the map scales, and keep their size
   on the screen (a TAP px tap area, the visible dot smaller). Two dots shown together never overlap: pick() only takes dots that are
   at least TAP px apart at the current width (counted as REF px for a wider map, so a phone and a tablet get the same questions).

     const map = await Kaart.create(host, {src: 'voorbeelden/wereldkaart.svg', onTap(place, how) {...}})
     map.places              the places in file order; place.i is the index (the key for weetjes)
     map.ask(place, max)     shows the dots of a question: the place and up to max - 1 others, in random choice; returns them
     map.right(place)        it lights up, its dot becomes a green ring (the lit place shows through) and its name appears next to it
     map.wrong(place)        its dot shakes and is red for a moment
     map.hint(place)         Toon: the same, with a blue ring that pulses
     map.clear()             no dots, lines, names or light (ask does this first)
   onTap(place, how) is called at once for a tap on a shown dot (how 'dot') or on the region of a shown place ('area').
   A tap anywhere else on the map does nothing. Kaart.pick(places, place, max, gap) is the choice on its own. */
window.Kaart = (() => {
  const TAP = 46, REF = 340, NS = 'http://www.w3.org/2000/svg';
  const files = {};
  const load = src => files[src] || (files[src] = fetch(src).then(r => { if (!r.ok) throw new Error('kaart'); return r.text(); }).catch(e => { delete files[src]; throw e; }));
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const segDist = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0;
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  };
  /* two places may be shown together: neither lies in the other, and neither says no to the other */
  const fits = (a, b) => !(a.in.includes(b.id) || b.in.includes(a.id) || a.no.includes(b.id) || b.no.includes(a.id));
  /* ...and they are far enough apart: the dots (gap, in map units) and no line running under the other's dot */
  const apart = (a, b, gap) => dist(a.dot, b.dot) >= gap && segDist(b.dot, a.at, a.dot) >= gap / 2 && segDist(a.dot, b.at, b.dot) >= gap / 2;
  /* the dots of one question: the place itself, then others at random that fit with every one chosen so far */
  function pick(places, place, max, gap) {
    const out = [place];
    for (const p of shuffle(places)) {
      if (out.length >= max) break;
      if (p !== place && out.every(q => fits(p, q) && apart(p, q, gap))) out.push(p);
    }
    return out;
  }

  /* the look of the dots, lines and names; the map's own colours are in its SVG */
  const CSS = `
.kaart{position:relative;line-height:0;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.kaart>svg{display:block;width:100%;height:auto;border-radius:14px}
.k-dots{position:absolute;inset:0;pointer-events:none}
.k-dot{position:absolute;width:${TAP}px;height:${TAP}px;margin:${-TAP / 2}px 0 0 ${-TAP / 2}px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent}
.k-dot::before{content:"";position:absolute;inset:10px;border-radius:50%;background:#fff;border:4.5px solid #1d2b3a;box-shadow:0 0 0 2px rgba(255,255,255,.9),0 3px 3px rgba(0,0,0,.3);transition:transform .1s,background-color .15s,border-color .15s}
.k-dot:active::before{transform:scale(.85)}
.k-dot.k-ok::before,.k-dot.k-hint::before{background:transparent;border-color:var(--yes,#1fa553);box-shadow:0 0 0 2px #fff,inset 0 0 0 2px #fff}
.k-dot.k-bad::before{background:var(--no,#f0533f);border-color:#fff;box-shadow:0 0 0 2.5px #c23a28,0 3px 3px rgba(0,0,0,.3)}
.k-dot.k-bad{animation:k-shake .4s}
.k-dot.k-hint::before{border-color:#1b6fd8;animation:k-pulse .8s ease-in-out infinite alternate}
.k-dots.k-done .k-dot:not(.k-ok):not(.k-hint){opacity:.35;transition:opacity .2s}
@keyframes k-shake{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
@keyframes k-pulse{to{transform:scale(1.25)}}
.k-name{position:absolute;white-space:nowrap;pointer-events:none;font:700 18px/1.2 var(--read,sans-serif);color:var(--ink,#1d2b3a);background:var(--card,#fffdf8);
  border:2.5px solid var(--wood,#8a5a35);border-radius:999px;padding:3px 12px 4px;box-shadow:0 3px 0 rgba(0,0,0,.15);animation:k-pop .2s ease-out}
@keyframes k-pop{from{opacity:0;transform:scale(.7)}}
.k-line{fill:none;stroke-linecap:round;vector-effect:non-scaling-stroke;pointer-events:none}
.k-line.halo{stroke:rgba(255,255,255,.85);stroke-width:4.5}.k-line.ink{stroke:#1d2b3a;stroke-width:2}
.k-end{fill:#1d2b3a;stroke:#fff;stroke-width:1.5;vector-effect:non-scaling-stroke;pointer-events:none}
.k-ring{fill:none;stroke:#1d2b3a;stroke-width:2.5;vector-effect:non-scaling-stroke;pointer-events:none}
.k-ring.halo{stroke:#fff07a;stroke-width:6}`;
  let styled = false;
  function style() { if (styled) return; styled = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }

  async function create(host, opts) {
    style();
    const text = await load(opts.src);
    host.classList.add('kaart');
    host.innerHTML = text; // our own map file from this site, never anything a user sent
    const svg = host.querySelector('svg');
    svg.removeAttribute('width'); svg.removeAttribute('height');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Kaart');
    const vb = svg.viewBox.baseVal, W = vb.width, H = vb.height;
    const places = JSON.parse(svg.querySelector('#k-places').textContent).map((p, i) => ({ in: [], no: [], ...p, i }));
    const byId = new Map(places.map(p => [p.id, p]));
    const lines = svg.querySelector('#k-lines');
    const layer = document.createElement('div'); layer.className = 'k-dots'; host.appendChild(layer);
    let shown = [];
    const dots = new Map(), names = new Map(), timers = new Set();
    const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };

    function regions(p) { return svg.querySelectorAll('.k-' + p.id); }
    function light(p) {
      for (const r of regions(p)) r.classList.add('k-lit');
      if (p.ring) { el('circle', { class: 'k-ring halo', cx: p.at[0], cy: p.at[1], r: p.ring }, lines); el('circle', { class: 'k-ring', cx: p.at[0], cy: p.at[1], r: p.ring }, lines); }
    }
    /* the name next to the dot: above it, or below it near the top of the map; always inside the map's width */
    function place(p, n) {
      const w = host.clientWidth, h = host.clientHeight, x = p.dot[0] / W * w, y = p.dot[1] / H * h, nw = n.offsetWidth, nh = n.offsetHeight;
      n.style.left = Math.max(2, Math.min(w - nw - 2, x - nw / 2)) + 'px';
      n.style.top = (y > nh + TAP / 2 + 4 ? y - TAP / 2 - nh + 4 : y + TAP / 2 - 4) + 'px';
    }
    function name(p) {
      if (names.has(p)) return;
      const n = document.createElement('div'); n.className = 'k-name'; n.textContent = p.name; layer.appendChild(n); names.set(p, n); place(p, n);
    }
    new ResizeObserver(() => { for (const [p, n] of names) place(p, n); }).observe(host);

    function clear() {
      for (const t of timers) clearTimeout(t); timers.clear();
      layer.textContent = ''; layer.classList.remove('k-done'); lines.textContent = '';
      dots.clear(); names.clear(); shown = [];
      for (const r of svg.querySelectorAll('.k-lit')) r.classList.remove('k-lit');
    }
    function ask(p, max = 8) {
      clear();
      const w = host.clientWidth || REF, gap = TAP * W / Math.min(w, REF);
      shown = pick(places, p, max, gap);
      for (const q of [...shown].sort((a, b) => a.dot[0] - b.dot[0] || a.dot[1] - b.dot[1])) {
        if (dist(q.at, q.dot) > 1) { // a dot beside its place: a line to it, with a small dot at the place's end
          for (const c of ['halo', 'ink']) el('line', { class: 'k-line ' + c, x1: q.at[0], y1: q.at[1], x2: q.dot[0], y2: q.dot[1] }, lines);
          el('circle', { class: 'k-end', cx: q.at[0], cy: q.at[1], r: 4 }, lines);
        }
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'k-dot'; b.setAttribute('aria-label', 'Plek ' + (dots.size + 1));
        b.style.left = q.dot[0] / W * 100 + '%'; b.style.top = q.dot[1] / H * 100 + '%';
        b.addEventListener('click', e => { e.stopPropagation(); if (opts.onTap) opts.onTap(q, 'dot'); });
        layer.appendChild(b); dots.set(q, b);
      }
      return shown;
    }
    /* a tap on a region: the shown place it belongs to (a region can carry a continent and a country, but those are never shown together) */
    svg.addEventListener('click', e => {
      for (let n = e.target; n && n !== svg; n = n.parentNode) {
        for (const c of n.classList || []) {
          const p = c.startsWith('k-') && byId.get(c.slice(2));
          if (p && shown.includes(p)) { if (opts.onTap) opts.onTap(p, 'area'); return; }
        }
      }
    });
    function right(p) { light(p); name(p); layer.classList.add('k-done'); const d = dots.get(p); if (d) d.classList.add('k-ok'); }
    function hint(p) { light(p); name(p); layer.classList.add('k-done'); const d = dots.get(p); if (d) d.classList.add('k-hint'); }
    function wrong(p) {
      const d = dots.get(p); if (!d) return;
      d.classList.remove('k-bad'); void d.offsetWidth; d.classList.add('k-bad');
      const t = setTimeout(() => { d.classList.remove('k-bad'); timers.delete(t); }, still() ? 600 : 450); timers.add(t);
    }
    return { places, byId, ask, right, wrong, hint, clear, get shown() { return shown.slice(); } };
  }
  return { create, pick, fits, TAP, REF };
})();
