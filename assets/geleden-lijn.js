/* Hoe lang geleden?: the time line. Everything on it is years / span (Geleden.deel, .lijn), at every moment of a zoom too, so twice as far is
   always twice as long. A longer time zooms out: the line before shrinks to a coloured piece at 'nu' and stays.
   GeledenLijn.create(host) -> {
     stap(from, to, ev)  zoom from step to step (Geleden.STEPS; from null: at once). ev: {e, age, more: [{e, age}]}: the event with its
                         picture and the smaller ones already played. A promise: true when it was not cut short by another call
     kloof(cmp)          the line of a comparison: three pictures, two gaps, and under it the gaps from the same start }
   One <svg>; a zoom only changes numbers in it (requestAnimationFrame, only while it moves). Reduced motion: no zoom, the still picture. */
window.GeledenLijn = (() => {
  const W = 360, H = 210, X0 = 18, X1 = 334, L = X1 - X0, Y = 124, G = Geleden, P = GeledenPrent;
  const K = ['var(--pink)', 'var(--g2)', 'var(--yes)', 'var(--g1)', 'var(--pur)', 'var(--teal)', 'var(--glOud)'];
  const MENSEN = 300000, OPA = 70, JIJ = 6;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  const f = n => n.toFixed(3);
  const tile = (id, w) => `<g transform="scale(${w / 200})"><rect x="-108" y="-90" width="216" height="180" rx="22" class="glTile"/><g transform="translate(-100 -82)">${P.g(id)}</g></g>`;
  /* pictures next to each other (w: with their edge), each as close as possible above its own place */
  function naast(a) {
    a.sort((p, q) => p.x - q.x);
    let at = 5; for (const p of a) { p.cx = Math.max(p.x, at + p.w / 2); at = p.cx + p.w / 2 + 3 }
    at = W - 5; for (const p of [...a].reverse()) { p.cx = Math.min(p.cx, at - p.w / 2); at = p.cx - p.w / 2 - 3 }
  }
  function create(host) {
    let run = 0;
    /* t: 0..1 over ms; false when another run started */
    const loop = (ms, fn, me) => still() || !ms ? (fn(1), Promise.resolve(true)) : new Promise(ok => {
      let t0 = null; const go = t => {
        if (me !== run) return ok(false);
        if (t0 == null) t0 = t; const k = Math.min(1, (t - t0) / ms); fn(k); if (k < 1) requestAnimationFrame(go); else ok(true);
      }; requestAnimationFrame(go);
    });
    let ev = null, el = null;
    function build(next) {
      ev = next;
      host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img">
        <g class="glStems"></g>${[6, 5, 4, 3, 2, 1, 0].map(k => `<rect data-k="${k}" rx="4" style="fill:${K[k]}"/>`).join('')}<rect class="glMens" y="${Y - 5}" height="24"/>
        <g class="glTicks"></g><text class="glNu" x="${X1 + 4}" y="${Y + 12}">nu</text>
        <g class="glOpa">${P.has('opaoma') ? `<g transform="scale(.29)"><g transform="translate(-100 0)">${P.g('opaoma')}</g></g>` : ''}<text y="58">opa en oma</text></g>
        <g class="glJij"><g transform="scale(.29)"><g transform="translate(-100 0)">${P.g('nu')}</g></g><text y="58">jij</text></g>
        <g class="glRust"></g><g class="glPics">${[ev, ...ev.more].map((o, i) => `<g data-i="${i}">${tile(o.e.id, i ? 40 : 84)}</g>`).join('')}</g></svg>`;
      const q = s => host.querySelector(s), svg = q('svg');
      el = { svg, bars: [...svg.querySelectorAll('[data-k]')], mens: q('.glMens'), stems: q('.glStems'), ticks: q('.glTicks'), opa: q('.glOpa'), jij: q('.glJij'), rust: q('.glRust'), pics: [...svg.querySelectorAll('[data-i]')] };
    }
    /* the line of `span` years */
    function draw(span) {
      const parts = G.lijn(span, L, X1);
      for (const b of el.bars) {
        const k = +b.dataset.k, p = parts.find(q => q.k === k);
        b.style.display = p ? '' : 'none'; if (!p) continue;
        const h = 14 + 8 * Math.min(1, Math.max(0, Math.log10(span / p.s))); // an earlier line is a bit higher, so its small piece stands out
        b.setAttribute('x', f(p.x)); b.setAttribute('width', f(p.w)); b.setAttribute('y', f(Y + 7 - h / 2)); b.setAttribute('height', f(h)); b.setAttribute('rx', f(Math.min(4, p.w / 2)));
      }
      const m = L * G.deel(MENSEN, span); el.mens.style.display = span >= 5e7 ? '' : 'none'; el.mens.setAttribute('x', f(X1 - m)); el.mens.setAttribute('width', f(m));
      const fade = Math.max(0, 1 - Math.log10(span / 100) / .5);
      for (const [g, age] of [[el.opa, OPA], [el.jij, JIJ]]) { g.style.opacity = fade; g.style.display = fade ? '' : 'none'; g.setAttribute('transform', `translate(${f(X1 - L * G.deel(age, span))} ${Y + 22})`) }
      const all = [ev, ...ev.more].map((o, i) => ({ i, age: o.age, w: i ? 44 : 92, fits: o.age <= span * 1.0001, x: X1 - L * Math.min(1, G.deel(o.age, span)) }));
      const on = all.filter(o => o.fits || !o.i); naast(on);
      for (const o of all) { const g = el.pics[o.i]; g.style.display = on.includes(o) ? '' : 'none'; g.style.opacity = o.fits ? 1 : .4; if (on.includes(o)) g.setAttribute('transform', `translate(${f(o.cx)} ${o.i ? 71 : 48})`) }
      el.stems.innerHTML = on.filter(o => o.fits).map(o => `<path d="M${f(o.cx)} ${o.i ? 88 : 82} L${f(o.x)} ${Y - 5}"/><circle cx="${f(o.x)}" cy="${Y - 6}" r="4"/>`).join('');
    }
    /* what stands next to a line that does not move */
    function rust(k) {
      const span = G.STEPS[k], fits = ev.age <= span, n = k === 6 ? 14 : 10; let t = '';
      el.ticks.innerHTML = Array.from({ length: n - 1 }, (_, i) => `<path d="M${f(X1 - L * (i + 1) / n)} ${Y + 3} v8"/>`).join('');
      t += `<text x="${X0}" y="${k ? Y + 34 : Y - 14}" class="glVer">${G.tekst(span)}</text>`;
      if (!fits) t += `<path d="M100 26 H124 M107 19 L100 26 L107 33" class="glPijl"/><text x="131" y="31" class="glOver">nog veel langer geleden</text>`;
      if (k) {
        const w = L * G.deel(G.STEPS[k - 1], span), x = X1 - w;
        t += `<text x="${f(x - 14)}" y="${Y + 57}" text-anchor="end">de lijn van ${G.tekst(G.STEPS[k - 1])}</text><path d="M${f(x - 10)} ${Y + 52} Q${f(X1 - w / 2)} ${Y + 50} ${f(X1 - w / 2)} ${Y + 22}" class="glPijl"/><path d="M${f(X1 - w / 2 - 4)} ${Y + 27} l4 -6 l4 6" class="glPijl"/>`;
      }
      if (span >= 1e8) t += `<text x="318" y="${Y + 80}" text-anchor="end">alle mensen samen: ${span > 1e8 ? 'dunner dan' : 'zo dun als'} een haar</text><path d="M322 ${Y + 75} Q353 ${Y + 68} 338 ${Y + 25}" class="glPijl"/><path d="M336 ${Y + 31} l1 -7 l6 4" class="glPijl"/>`;
      el.rust.innerHTML = t;
      el.svg.setAttribute('aria-label', `Een tijdlijn van ${G.tekst(span)}. ${ev.e.name}: ${fits ? G.tekst(G.rond(ev.e)) + ' geleden' : 'nog veel langer geleden'}.`);
    }
    async function stap(from, to, next) {
      const me = ++run; if (next) build(next);
      const b = G.STEPS[to], a = typeof from === 'number' ? from : b; // from: a number of years
      if (a !== b) { el.rust.innerHTML = ''; el.ticks.innerHTML = '' }
      const ok = await loop(a === b ? 0 : 700 + 200 * Math.abs(Math.log10(b / a)), t => { api.span = G.tussen(a, b, ease(t)); draw(api.span) }, me);
      if (!ok) return false;
      api.span = b; draw(b); rust(to); return true;
    }
    async function kloof(c) {
      const me = ++run, { ages, gaps, span, lang } = G.kloof(c), KL = ['var(--g1)', 'var(--g2)'], x = a => X1 - L * a / span;
      const pics = c.on.map((id, i) => ({ id, x: x(ages[i]), w: 90 })); naast(pics);
      const bar = (i, y) => { const w = L * gaps[i] / span, inn = w > 130; return `<rect x="${X0}" y="${y}" width="${f(w)}" height="22" rx="5" data-g="${i}" style="fill:${KL[i]}"/><text x="${f(X0 + (inn ? 8 : w + 7))}" y="${y + 16}" data-t="${i}" class="${inn ? 'glIn' + i : ''}">${G.kloofTekst(gaps[i])}</text>` };
      host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${c.zeg}"><rect x="${f(X0)}" y="${Y}" width="${L}" height="14" rx="4" class="glLeeg"/>
        ${gaps.map((g, i) => `<rect x="${f(x(ages[i]))}" y="${Y - 3}" width="${f(L * g / span)}" height="20" data-l="${i}" style="fill:${KL[i]}"/>`).join('')}<text class="glNu" x="${X1 + 4}" y="${Y + 12}">nu</text>
        <g class="glStems">${pics.map(p => `<path d="M${f(p.cx)} 82 L${f(p.x)} ${Y - 5}"/><circle cx="${f(p.x)}" cy="${Y - 5}" r="4.500"/>`).join('')}</g>${pics.map(p => `<g transform="translate(${f(p.cx)} 48)">${tile(p.id, 82)}</g>`).join('')}${bar(0, Y + 30)}${bar(1, Y + 58)}</svg>`;
      const set = (i, t) => { for (const s of ['l', 'g']) { const r = host.querySelector(`[data-${s}="${i}"]`); r.setAttribute('width', f(L * gaps[i] / span * t)) } host.querySelector(`[data-t="${i}"]`).style.opacity = t < 1 ? 0 : 1 };
      set(0, 0); set(1, 0);
      const eerst = 1 - lang; // the short one first
      if (!await loop(1100, t => set(eerst, ease(t)), me)) return false;
      return loop(1500, t => set(lang, ease(t)), me);
    }
    const api = { stap, kloof, span: 100, stop: () => { run++; host.innerHTML = '' } };
    return api;
  }
  return { create, KLEUR: K };
})();
