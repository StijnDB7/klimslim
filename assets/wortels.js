/* Wortels (carrots): what a finished round earns, and who earned them. No DOM here (the badge, the player list and the
   flying carrots are assets/spelers.js), so the winkel (shop) and node tests can use it as it is.

   1. The formula, the same for every game (a new game uses it through Round.end({pay}), never its own numbers):
        S = the length of the round: its steps (5, 8, 10, 15), or the number of items for a photo game or sheet; '1 minuut lezen' counts as 5
        J = right, F = wrong
        wortels = round(RONDE * min(S / 5, 3) * (0.5 + 0.5 * J / (J + F)))      (J / (J + F) is 0 when J + F is 0)
      Half is for finishing, half for getting it right. S is the length, not the number of right answers: the extra right
      answers a child needs after a Fout do not pay extra. RONDE is also the unit the winkel prices things in.
      A challenge (uitdaging.html) pays each of its rounds with this formula, plus STER per star, once at its end.

      Pi (pi.html) has no fixed length: S is the furthest stone reached, and only lengte differs, so every extra stone earns less:
        lengte = min(log2(1 + S / 5), 3)      without mistakes: 5 stones 10, 10: 16, 15: 20, 25: 26, 35 or more: 30; under 5 stones: 0

   2. The players and their wortels, kept on this device only (localStorage 'klimslim-spelers'; never in a shared link):
        {v: 1, list: [{id, name, w}], cur: id or null, pot: 'samen' | 'apart', loose: n}
      Wortels are always kept per player, also with Samen: the family pot is the sum of all players (plus loose), so switching
      between Samen and Elk apart never loses or doubles anything. loose: wortels earned before anybody was added; they go
      to the first name added. Every write is in a try/catch: a full or blocked storage never stops a game.
      The settings of the games per player are assets/instel.js; remove() takes those of that player away.

   Wortels.ronde({steps, right, wrong}) -> n        Wortels.RONDE, Wortels.STER
   Wortels.pi({steps, right, wrong}) -> n            the same for the game Pi, steps = the furthest stone (pay: Wortels.pi(...))
   Wortels.state() -> a copy of the stored state     Wortels.shown() -> the number at the top (the pot with Samen, the player's own with Elk apart)
   Wortels.pot(), Wortels.player(), Wortels.earn(n) -> shown
   Wortels.spend(n) -> false or {from: [{id, w}]}, Wortels.refund(from) -> shown (the winkel, assets/winkel.js)
   Wortels.add(name) -> id or an error word, rename(id, name), remove(id), choose(id), setPot('samen' | 'apart')
   Every change fires the event 'wortels' on window (also when another tab changed it). */
(function () {
  const RONDE = 10, STER = 2, MAXLEN = 3;
  function loon(lengte, o) {
    const J = Math.max(0, +o.right || 0), F = Math.max(0, +o.wrong || 0);
    const juist = J + F ? J / (J + F) : 0;
    return Math.round(RONDE * Math.min(lengte, MAXLEN) * (0.5 + 0.5 * juist));
  }
  function ronde(o) {
    o = o || {};
    const S = Number.isFinite(+o.steps) && +o.steps > 0 ? +o.steps : 5;
    return loon(S / 5, o);
  }
  const PIMIN = 5;
  function pi(o) {
    o = o || {};
    const S = +o.steps;
    return Number.isFinite(S) && S >= PIMIN ? loon(Math.log2(1 + S / 5), o) : 0;
  }

  const KEY = 'klimslim-spelers', NAMELEN = 24, MAXP = 20;
  const int = v => Number.isInteger(v) && v >= 0 && v <= 1e9 ? v : 0;
  const clean = n => typeof n === 'string' ? n.replace(/\s+/g, ' ').trim().slice(0, NAMELEN) : '';
  function norm(s) {
    const o = s && typeof s === 'object' ? s : {};
    const seen = new Set(), list = [];
    for (const p of Array.isArray(o.list) ? o.list : []) {
      if (!p || typeof p !== 'object' || typeof p.id !== 'string' || !/^[a-z0-9]{1,16}$/.test(p.id) || seen.has(p.id)) continue;
      const name = clean(p.name); if (!name) continue;
      seen.add(p.id); list.push({ id: p.id, name, w: int(p.w) });
      if (list.length >= MAXP) break;
    }
    return { v: 1, list, cur: list.some(p => p.id === o.cur) ? o.cur : list.length ? list[0].id : null, pot: o.pot === 'apart' ? 'apart' : 'samen', loose: int(o.loose) };
  }
  let mem = null; // when storage fails, the wortels of this page still count up
  function load() {
    try { const t = localStorage.getItem(KEY); if (t != null) return norm(JSON.parse(t)) } catch (e) { }
    return mem ? norm(mem) : norm(null);
  }
  function save(s) {
    mem = s;
    try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (e) { }
    try { dispatchEvent(new CustomEvent('wortels')) } catch (e) { }
    return s;
  }
  try { addEventListener('storage', e => { if (e.key === KEY) dispatchEvent(new CustomEvent('wortels')) }) } catch (e) { }

  const find = (s, id) => s.list.find(p => p.id === id) || null;
  const pot = (s = load()) => s.list.reduce((n, p) => n + p.w, s.loose);
  const player = (s = load()) => find(s, s.cur);
  function shown(s = load()) { const p = player(s); return s.pot === 'apart' && p ? p.w : pot(s) }
  function earn(n) {
    n = int(Math.round(+n || 0)); const s = load();
    if (n) { const p = player(s); if (p) p.w += n; else s.loose += n; save(s) }
    return shown(s);
  }
  /* for the winkel (assets/winkel.js): with Samen from the family pot: the buyer first, then the others, the one with the most first
     (so nobody is left far behind), loose last; with Elk apart only the buyer's own.
     -> false (not enough), or {from: [{id, w}]}: who paid how much (id null: loose), so refund() can give exactly that back */
  function spend(n) {
    n = int(Math.round(+n || 0)); const s = load();
    if (!n) return { from: [] };
    if (shown(s) < n) return false;
    const p = player(s), others = s.list.filter(x => x !== p).sort((a, b) => b.w - a.w); // sort is stable: a tie keeps the list order
    const from = [], take = (id, have) => { const t = Math.min(have, n); n -= t; if (t) from.push({ id, w: t }); return t };
    for (const x of s.pot === 'apart' && p ? [p] : [p, ...others].filter(Boolean)) x.w -= take(x.id, x.w);
    if (n) s.loose -= take(null, s.loose);
    if (n) return false; // cannot happen (shown() said there was enough); nothing is saved
    save(s); return { from };
  }
  /* an undone purchase: every part goes back to the player it came from. A player who was deleted meanwhile: with Samen to the
     player who plays now, with Elk apart (or when nobody is left) to loose, the family pot. Nothing is lost, nobody gets more */
  function refund(from) {
    const s = load();
    for (const f of Array.isArray(from) ? from : []) {
      const w = f && int(f.w); if (!w) continue;
      const p = f.id && find(s, f.id) || (s.pot === 'samen' ? player(s) : null);
      if (p) p.w = int(p.w + w) || p.w; else s.loose = int(s.loose + w) || s.loose;
    }
    save(s); return shown(s);
  }
  const same = (s, name, id) => s.list.some(p => p.id !== id && p.name.toLocaleLowerCase('nl-BE') === name.toLocaleLowerCase('nl-BE'));
  /* a new player becomes the one who plays; the first one gets the wortels earned before anybody was added */
  function add(name) {
    const s = load(); name = clean(name);
    if (!name) return { error: 'Typ een naam.' };
    if (same(s, name)) return { error: 'Die naam is er al.' };
    if (s.list.length >= MAXP) return { error: 'Er zijn al genoeg spelers.' };
    let id; do id = Math.random().toString(36).slice(2, 10); while (!/^[a-z0-9]{1,16}$/.test(id) || find(s, id));
    const p = { id, name, w: s.list.length ? 0 : s.loose };
    if (!s.list.length) s.loose = 0;
    s.list.push(p); s.cur = id; save(s); return { id };
  }
  function rename(id, name) {
    const s = load(), p = find(s, id); name = clean(name);
    if (!p) return { error: 'Die speler is er niet meer.' };
    if (!name) return { error: 'Typ een naam.' };
    if (same(s, name, id)) return { error: 'Die naam is er al.' };
    p.name = name; save(s); return { id };
  }
  /* with Samen the wortels stay in the family pot (they go to the player who plays next, or to loose when nobody is left);
     with Elk apart they go with the player */
  function remove(id) {
    const s = load(), p = find(s, id); if (!p) return;
    s.list = s.list.filter(x => x !== p);
    if (s.cur === id) s.cur = s.list.length ? s.list[0].id : null;
    if (s.pot === 'samen') { const to = find(s, s.cur); if (to) to.w += p.w; else s.loose += p.w }
    save(s);
    if (globalThis.Instel) globalThis.Instel.forget(id); // the player's own settings of the games (assets/instel.js)
  }
  function choose(id) { const s = load(); if (find(s, id) && s.cur !== id) { s.cur = id; save(s) } }
  function setPot(m) { const s = load(); m = m === 'apart' ? 'apart' : 'samen'; if (s.pot !== m) { s.pot = m; save(s) } }
  const state = () => load();

  const api = { RONDE, STER, ronde, pi, state, shown, pot: () => pot(), player: () => player(), earn, spend, refund, add, rename, remove, choose, setPot, KEY };
  if (typeof window !== 'undefined') window.Wortels = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
