/* Instel: the settings of every game, kept per player. The one place that reads and writes them; a game never touches localStorage
   for a setting itself. No DOM, so node tests can use it (tests/instel.test.js). Load it right after wortels.js.

   - A player's own settings: localStorage['klimslim-instel'] = {v: 1, p: {<player id>: {<setting key>: <the text the game stored>}}}.
     The id, not the name, so a new name loses nothing.
   - The shared settings of the device: localStorage[<setting key>], as before there were players. With a player they are only read: the start
     for everybody who has nothing of their own yet. Nobody added yet: they are read and written, as always.
   The page belongs to the player who plays when it opens (another tab may choose somebody else meanwhile): fresh() looks again.
   Nothing here checks what a text means: that is the game's own norm(). Nothing here goes into a shared link (assets/share.js).
   A full or blocked storage never stops a game: set() then gives false and the game plays on with what it has.

   Instel.get(key) -> text or null     the player's own, else the shared one
   Instel.set(key, text) -> true/false
   Instel.remove(key)                  the player's own (nobody added: the shared one)
   Instel.take(key) -> text or null    as get, but the shared one moves to this player: for something that is under way and may exist only
                                       once (the running challenge), not for settings
   Instel.player() -> {id, name} or null
   Instel.fresh() -> true when somebody else plays now than when the page opened; from then on the page belongs to that player
   Instel.forget(id)                   a player was deleted (Wortels.remove calls it)
   A new game with settings: add its key to KEYS. A key that is not in it stays one per device. */
(function () {
  const STORE = 'klimslim-instel';
  const KEYS = ['klimslim-letters', 'klimslim-letters-klein', 'klimslim-letterset', 'klimslim-woorden', 'klimslim-rekenen', 'klimslim-kleuren', 'klimslim-tellen',
    'klimslim-telverbind', 'klimslim-verbind', 'klimslim-landen', 'klimslim-planeten', 'klimslim-gekkezinnen', 'klimslim-uitdaging', 'klimslim-uitdaging-spel'];
  const MAXTEXT = 250000, MAXP = 40; // a challenge of 5 rounds with long word lists is the longest text; Wortels allows 20 players
  const W = typeof window !== 'undefined' ? window.Wortels : typeof require !== 'undefined' ? require('./wortels.js') : null;
  const okText = t => typeof t === 'string' && t.length <= MAXTEXT;
  const obj = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};

  function norm(s) {
    const from = obj(obj(s).p), p = {};
    for (const id of Object.keys(from).filter(id => /^[a-z0-9]{1,16}$/.test(id)).slice(0, MAXP)) {
      const o = obj(from[id]), mine = {};
      for (const k of KEYS) if (Object.hasOwn(o, k) && okText(o[k])) mine[k] = o[k];
      if (Object.keys(mine).length) p[id] = mine;
    }
    return { v: 1, p };
  }
  const raw = k => { try { return localStorage.getItem(k) } catch (e) { return null } };
  const write = (k, t) => { try { localStorage.setItem(k, t); return true } catch (e) { return false } };
  const drop = k => { try { localStorage.removeItem(k) } catch (e) { } };
  function load() { try { return norm(JSON.parse(raw(STORE))) } catch (e) { return norm(null) } }
  const save = s => write(STORE, JSON.stringify(s));

  const now = () => { const p = W && W.player(); return p ? { id: p.id, name: p.name } : null };
  let who = now();
  const mine = key => who && KEYS.includes(key); // kept per player
  const own = (s, key) => Object.hasOwn(s.p, who.id) && Object.hasOwn(s.p[who.id], key) ? s.p[who.id][key] : null;

  function get(key) {
    const t = mine(key) ? own(load(), key) : null;
    return t != null ? t : raw(key);
  }
  function set(key, text) {
    if (!okText(text)) return false;
    if (!mine(key)) return write(key, text);
    if (!W.state().list.some(p => p.id === who.id)) return false; // deleted meanwhile in another tab: leave nothing behind
    const s = load();
    if (!Object.hasOwn(s.p, who.id)) s.p[who.id] = {};
    s.p[who.id][key] = text;
    return save(s);
  }
  function remove(key) {
    if (!mine(key)) return drop(key);
    const s = load();
    if (own(s, key) != null) { delete s.p[who.id][key]; save(s) }
  }
  function take(key) {
    const t = get(key);
    if (!mine(key) || t == null || own(load(), key) != null) return t;
    drop(key); // first, so there is room for it
    if (!set(key, t)) write(key, t);
    return t;
  }
  function forget(id) { const s = load(); if (Object.hasOwn(s.p, id)) { delete s.p[id]; save(s) } }
  function fresh() { const was = who && who.id; who = now(); return (who && who.id) !== was }

  const api = { get, set, remove, take, forget, fresh, player: () => who && { ...who }, norm, KEYS, STORE };
  if (typeof window !== 'undefined') window.Instel = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
