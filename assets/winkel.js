/* De Familiewinkel: the children spend their wortels (assets/wortels.js) on treats at home and on snowballs for the fox hunt.
   This file is the shop's bookkeeping, without DOM (the page is winkel.html), so node can test it as it is.
   - The shelf is assets/winkel-data.js; a price is rondes × Wortels.RONDE.
   - Paying is Wortels.spend: with Samen from the family pot (the buyer first, then the one with the most), with Elk apart the buyer's own.
   - A treat goes on the list 'Nog te krijgen' with who paid how much; 'Gekregen' takes it off, undo() gives exactly those wortels back
     (Wortels.refund). Snowballs go into the bag of the player who bought them (no list, no undo) and are used by the hunt.
   Kept on this device only (localStorage 'klimslim-winkel', never in a shared link):
     {v: 1, open: [{id, item, name, who, at, from: [{id, w}]}], balls: {<player id, or '-' for nobody>: n}}
     open: the bought treats not given yet (item: the shelf id; name: what it was called then, so a thing taken off the shelf
     still shows; who: the buyer's name then, '' without players; at: ms; from: who paid how much, id null = loose).
   Winkel.WAREN, price(item), state(), owner(), balls(owner?), buy(id) -> {error} or {item, kind: 'treat' | 'balls', buy},
   given(buyId), undo(buyId) -> the record or null, useBalls(owner, n). Every change fires 'winkel' on window (also from another tab). */
(function () {
  const W = typeof window !== 'undefined' && window.Wortels || (typeof require === 'function' ? require('./wortels.js') : null);
  const WAREN = typeof window !== 'undefined' && window.WINKEL_WAREN || (typeof require === 'function' ? require('./winkel-data.js') : []);
  const KEY = 'klimslim-winkel', MAXOPEN = 200, MAXBALLS = 9999;
  const ID = /^[a-z0-9]{1,16}$/;
  const int = (v, hi) => Number.isInteger(v) && v >= 0 && v <= (hi || 1e9) ? v : 0;
  const str = (v, n) => typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '';
  const find = id => WAREN.find(x => x.id === id) || null;
  const price = it => (it && Number.isInteger(it.rondes) && it.rondes > 0 ? it.rondes : 0) * W.RONDE;

  function normBuy(b) {
    if (!b || typeof b !== 'object' || typeof b.id !== 'string' || !ID.test(b.id) || typeof b.item !== 'string' || !/^[a-z]{1,24}$/.test(b.item)) return null;
    const from = [];
    for (const f of Array.isArray(b.from) ? b.from.slice(0, 40) : []) {
      if (!f || typeof f !== 'object' || !(f.id === null || typeof f.id === 'string' && ID.test(f.id))) continue;
      const w = int(f.w); if (w) from.push({ id: f.id, w });
    }
    if (!from.length) return null; // nothing paid: nothing to give or to give back
    const it = find(b.item);
    return { id: b.id, item: b.item, name: str(b.name, 60) || (it ? it.name : '?'), who: str(b.who, 24), at: int(b.at, 9e15), from };
  }
  function norm(s) {
    const o = s && typeof s === 'object' && !Array.isArray(s) ? s : {};
    const seen = new Set(), open = [];
    for (const b of Array.isArray(o.open) ? o.open : []) {
      const x = normBuy(b); if (!x || seen.has(x.id)) continue;
      seen.add(x.id); open.push(x);
      if (open.length >= MAXOPEN) break;
    }
    const balls = {};
    if (o.balls && typeof o.balls === 'object' && !Array.isArray(o.balls))
      for (const [k, v] of Object.entries(o.balls).slice(0, 100)) if ((k === '-' || ID.test(k)) && int(v, MAXBALLS)) balls[k] = v;
    return { v: 1, open, balls };
  }
  let mem = null, failed = false; // when storage fails, the shop of this page still works (from mem)
  const store = () => typeof localStorage !== 'undefined' ? localStorage : null;
  function load() {
    if (!failed) try { const t = store().getItem(KEY); return norm(t == null ? null : JSON.parse(t)) } catch (e) { if (!(e instanceof SyntaxError)) failed = true; else return norm(null) }
    return norm(mem);
  }
  function save(s) {
    mem = s;
    try { store().setItem(KEY, JSON.stringify(s)) } catch (e) { failed = true }
    try { dispatchEvent(new CustomEvent('winkel')) } catch (e) { }
    return s;
  }
  try { addEventListener('storage', e => { if (e.key === KEY) dispatchEvent(new CustomEvent('winkel')) }) } catch (e) { }

  /* whose bag: the player who plays now, '-' when there are no players. Snowballs bought before the first name go to the first player, as loose wortels */
  const owner = () => W.state().cur || '-';
  function balls(who) {
    who = who || owner();
    const s = load();
    if (who !== '-' && s.balls['-']) { s.balls[who] = Math.min(MAXBALLS, (s.balls[who] || 0) + s.balls['-']); delete s.balls['-']; save(s) }
    return s.balls[who] || 0;
  }
  function useBalls(who, n) {
    n = int(n); if (!n) return;
    const s = load(), left = Math.max(0, (s.balls[who] || 0) - n);
    if (left) s.balls[who] = left; else delete s.balls[who];
    save(s);
  }

  function newId(s) { let id; do id = Math.random().toString(36).slice(2, 10); while (!ID.test(id) || s.open.some(b => b.id === id)); return id }
  function buy(itemId) {
    const it = find(itemId), n = price(it);
    if (!it || !n) return { error: 'Dat is er niet.' };
    if (W.shown() < n) return { error: 'Nog niet genoeg wortels.' };
    const paid = W.spend(n);
    if (!paid) return { error: 'Nog niet genoeg wortels.' };
    const st = W.state(), p = st.list.find(x => x.id === st.cur), s = load();
    if (it.balls) {
      const who = owner();
      if (who !== '-' && s.balls['-']) { s.balls[who] = (s.balls[who] || 0) + s.balls['-']; delete s.balls['-'] }
      s.balls[who] = Math.min(MAXBALLS, (s.balls[who] || 0) + it.balls);
      save(s); return { item: it, kind: 'balls', price: n };
    }
    const b = { id: newId(s), item: it.id, name: it.name, who: p ? p.name : '', at: Date.now(), from: paid.from };
    s.open.unshift(b); if (s.open.length > MAXOPEN) s.open.length = MAXOPEN;
    save(s); return { item: it, kind: 'treat', price: n, buy: b };
  }
  /* off the list; undo also gives the wortels back. The record is taken off first, so a second tap (or another tab) finds nothing */
  function take(id) { const s = load(), b = s.open.find(x => x.id === id); if (!b) return null; s.open = s.open.filter(x => x !== b); save(s); return b }
  const given = id => take(id);
  function undo(id) { const b = take(id); if (b) W.refund(b.from); return b }
  const paid = b => b.from.reduce((n, f) => n + f.w, 0);

  const api = { KEY, WAREN, find, price, paid, state: load, norm, owner, balls, useBalls, buy, given, undo };
  if (typeof window !== 'undefined') window.Winkel = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
