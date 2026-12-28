/* Wie speelt er? The player's name and the wortels at the top of every page, next to the "?" (the numbers and the storage
   are assets/wortels.js). Help.bar puts Spelers.badge() in every game's bar; the home page puts Spelers.badge({pick: true, shop}) in
   its header (the name opens the list, the wortels the winkel) and the winkel a badge({pick: true}) (data-pick on its bar): only there
   is the name a button, which opens the list to choose who plays, add a name ('Nieuwe speler'), change or
   delete one, and choose Samen (one family pot) or Elk apart. In a game it only shows, so nobody switches by accident.
   Spelers.gain(n) is called by Round.end (assets/round.js) when a round pays: the badges keep their old number, and the
   returned function shows '+n' with the party and lets the carrot fly to the counter (without movement under reduced motion).
   The styles are in base.css ('Wie speelt er?'). Nothing here leaves the device. */
window.Spelers = (() => {
  const W = window.Wortels;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  /* the carrot of the logo (without its "!"), also used in the list and the '+n' */
  const CARROT = '<svg class="wc" viewBox="0 0 24 46" aria-hidden="true"><g fill="#3fae49"><path d="M12 13C9 7 5 4 1 4c2 4 6 8 10 10z"/><path d="M12 13c0-5 1-10 3-13 1 4 0 9-2 13z"/><path d="M12 13c3-5 7-8 11-8-1 4-5 8-10 10z"/></g><path d="M3.5 15.5Q12 10.5 20.5 15.5L14 44.5Q12 47.5 10 44.5z" fill="#ff8a2a" stroke="#e06a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 22h5M8.2 29h4.3M9.4 36h3.4" stroke="#e06a10" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const PEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
  const wortels = n => n === 1 ? 'wortel' : 'wortels';

  /* the badges on this page; held: a '+n' is on its way, so they keep the number from before the round paid */
  const badges = [];
  let held = 0, before = null;
  function draw(el, n) {
    const s = W.state(), p = s.list.find(x => x.id === s.cur), name = p ? p.name : 'Wie speelt?';
    el.querySelector('.wbName').textContent = name;
    el.querySelector('.wbNum b').textContent = n;
    el.title = name;
    const who = `${p ? p.name + ' speelt' : 'Wie speelt?'}`;
    if (el.tagName === 'BUTTON') el.setAttribute('aria-label', `${who}, ${n} ${wortels(n)}. Kies wie er speelt.`);
    else if (el.classList.contains('wbHome')) {
      el.querySelector('.wbWho').setAttribute('aria-label', `${who}. Kies wie er speelt.`);
      el.querySelector('.wbShop').setAttribute('aria-label', `${n} ${wortels(n)}. Naar de winkel.`);
    }
  }
  function refresh() { const n = held && before != null ? before : W.shown(); badges.forEach(el => draw(el, n)) }
  addEventListener('wortels', () => { refresh(); if (sheet && sheet.classList.contains('on')) list() });
  addEventListener('pageshow', e => { if (e.persisted) refresh() }); // back from a game: the kept page shows old numbers

  /* badge(): only shows (in a game). badge({pick: true}): a button that opens the list. badge({pick: true, shop: 'winkel.html'}) (home):
     two halves of one pill, the name opens the list, the wortels open the winkel */
  function badge(o) {
    const pick = !!(o && o.pick), shop = pick && o.shop;
    const el = document.createElement(shop ? 'div' : pick ? 'button' : 'span');
    el.className = 'wb' + (pick ? ' wbPick' : '') + (shop ? ' wbHome' : '');
    const num = `<span class="wbNum">${CARROT}<b></b><span class="vh"> wortels</span></span>`;
    if (shop) {
      el.innerHTML = `<button type="button" class="wbWho"><span class="wbName"></span></button><a class="wbShop" href="${esc(shop)}">${num}</a>`;
      el.querySelector('.wbWho').addEventListener('click', e => open(e.currentTarget));
    } else el.innerHTML = `<span class="wbName"></span>${num}`;
    if (pick && !shop) { el.type = 'button'; el.addEventListener('click', () => open(el)) }
    else if (!pick) el.setAttribute('role', 'status');
    badges.push(el); draw(el, held && before != null ? before : W.shown());
    return el;
  }

  /* a round paid n: hold the number now, show '+n' when the returned function is called (with the party).
     show(false): the round is gone (Nog eens while waiting): only the number is set */
  function gain(n) {
    if (!held) before = W.shown();
    held++;
    let done = false;
    const release = bump => {
      if (done) return; done = true;
      held = Math.max(0, held - 1); if (!held) before = null;
      refresh();
      if (bump) badges.forEach(el => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump') });
    };
    return (play, delay) => {
      if (play === false) return release(false);
      setTimeout(() => plus(n, release), delay == null ? 350 : delay);
    };
  }
  function plus(n, release) {
    const p = document.createElement('div');
    p.className = 'wPlus'; p.setAttribute('role', 'status');
    p.innerHTML = `<b>+${n}</b>${CARROT}<span class="vh"> ${wortels(n)}</span>`;
    document.body.appendChild(p);
    const target = badges.find(el => el.offsetParent && el.getBoundingClientRect().width);
    if (reduce() || !p.animate) { // a still '+n', the number is set at once
      release(false);
      setTimeout(() => p.remove(), 2600);
      return;
    }
    p.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.12)', opacity: 1, offset: .6 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }],
      { duration: 420, easing: 'cubic-bezier(.2,1.6,.4,1)', fill: 'both' });
    setTimeout(() => {
      if (!target) { p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => { p.remove(); release(false) }; return }
      const a = p.getBoundingClientRect(), c = target.querySelector('.wc').getBoundingClientRect();
      const dx = c.left + c.width / 2 - (a.left + a.width / 2), dy = c.top + c.height / 2 - (a.top + a.height / 2);
      const f = p.animate([
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * .45}px),calc(-50% + ${dy * .45 - 60}px)) scale(.8)`, opacity: 1, offset: .45 },
        { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.25)`, opacity: .6 }
      ], { duration: 750, easing: 'cubic-bezier(.45,.05,.55,1)', fill: 'forwards' });
      f.onfinish = f.oncancel = () => { p.remove(); release(true) };
    }, 1500);
  }

  /* the list (home only): choose who plays, Nieuwe speler, change or delete a name, Samen or Elk apart */
  let sheet = null, back = null, mode = null; // mode: null (the list), {edit: id or null} (the name field), {ask: id} (delete?)
  const $s = sel => sheet.querySelector(sel);
  function build() {
    sheet = document.createElement('div');
    sheet.className = 'sheet'; sheet.id = 'spSheet';
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'spTitle');
    sheet.innerHTML = `<div class="panel sp"><h2 id="spTitle" tabindex="-1">Wie speelt?</h2><div id="spBody"></div>
      <h3 id="spPotLbl">Wortels</h3><div class="seg" id="spPot" role="group" aria-labelledby="spPotLbl"><button type="button" data-v="samen">Samen</button><button type="button" data-v="apart">Elk apart</button></div>
      <button type="button" class="done" data-close>Klaar</button></div>`;
    sheet.addEventListener('click', e => {
      const t = e.target;
      if (t === sheet || t.closest('[data-close]')) return close();
      const b = t.closest('button'); if (!b) return;
      if (b.dataset.pick) { W.choose(b.dataset.pick); return close() }
      if (b.dataset.edit) { mode = { edit: b.dataset.edit }; return list(true) }
      if (b.dataset.new != null) { mode = { edit: null }; return list(true) }
      if (b.dataset.save != null) return keep();
      if (b.dataset.cancel != null) { const id = mode && (mode.edit || mode.ask); mode = null; list(); return focusRow(id) }
      if (b.dataset.del) { mode = { ask: b.dataset.del }; list(); return $s('[data-yes]').focus() }
      if (b.dataset.yes) { W.remove(b.dataset.yes); mode = null; list(); return $s('#spTitle').focus() }
      if (b.dataset.v) { W.setPot(b.dataset.v); pot() }
    });
    sheet.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.id === 'spName') { e.preventDefault(); keep() }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) { if (mode) { mode = null; list() } else close() } });
    document.body.appendChild(sheet);
  }
  function focusRow(id) { const b = id && $s(`[data-pick="${id}"]`); (b || $s('#spTitle')).focus() }
  function pot() {
    const s = W.state();
    for (const b of $s('#spPot').children) { const on = b.dataset.v === s.pot; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) }
    if (!mode) list();
  }
  function keep() {
    const v = $s('#spName').value, r = mode.edit ? W.rename(mode.edit, v) : W.add(v);
    if (r.error) { $s('#spWarn').textContent = r.error; $s('#spName').focus(); return }
    mode = null; list(); focusRow(r.id);
  }
  const num = n => `<span class="spW">${CARROT}${n}</span>`;
  function list(focus) {
    const s = W.state(), samen = s.pot === 'samen', total = s.list.reduce((n, p) => n + p.w, s.loose);
    let h = '';
    if (mode && 'ask' in mode) {
      const p = s.list.find(x => x.id === mode.ask);
      if (!p) mode = null;
      else h = `<div class="spAsk" role="alertdialog" aria-labelledby="spAskT"><p id="spAskT"><b>${esc(p.name)} wissen?</b> De instellingen van ${esc(p.name)} gaan weg. ${samen
        ? (s.list.length > 1 ? `De wortels van ${esc(p.name)} blijven in de familiepot.` : 'De wortels blijven in de familiepot.')
        : (p.w ? `De ${p.w} ${wortels(p.w)} van ${esc(p.name)} gaan ook weg.` : '')}</p>
        <div class="spBtns"><button type="button" class="spBtn no" data-yes="${p.id}">Wissen</button><button type="button" class="spBtn" data-cancel>Niet wissen</button></div></div>`;
    }
    if (mode && 'edit' in mode) {
      const p = mode.edit && s.list.find(x => x.id === mode.edit);
      if (mode.edit && !p) mode = null;
      else h = `<div class="spForm"><label for="spName">${p ? 'Naam' : 'Nieuwe speler'}</label>
        <input id="spName" type="text" maxlength="24" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${p ? esc(p.name) : ''}">
        <p class="warn" id="spWarn" aria-live="polite"></p>
        <div class="spBtns"><button type="button" class="spBtn ok" data-save>${p ? 'Bewaren' : 'Toevoegen'}</button><button type="button" class="spBtn" data-cancel>Annuleren</button></div>
        ${p ? `<button type="button" class="spDel" data-del="${p.id}">${esc(p.name)} wissen</button>` : ''}</div>`;
    }
    if (!mode) {
      h = s.list.length ? `<div class="spList">${s.list.map(p => `<div class="spRow"><button type="button" class="spPick" data-pick="${p.id}" aria-pressed="${p.id === s.cur}"><span class="spN">${esc(p.name)}</span>${samen ? '' : num(p.w)}</button><button type="button" class="icon spEdit" data-edit="${p.id}" aria-label="${esc(p.name)} aanpassen">${PEN}</button></div>`).join('')}</div>`
        : `<p class="spNone">Nog geen spelers.${s.loose ? ` De eerste speler krijgt de ${s.loose} ${wortels(s.loose)} die er al zijn.` : ''}</p>`;
      if (samen && s.list.length) h += `<p class="spSum">Samen ${num(total)}</p>`;
      h += `<button type="button" class="spNew" data-new>+ Nieuwe speler</button>`;
    }
    $s('#spBody').innerHTML = h;
    $s('.sp').classList.toggle('form', !!mode);
    if (focus && mode && 'edit' in mode) { const i = $s('#spName'); i.focus(); i.select() }
  }
  function open(from) {
    if (!sheet) build();
    back = from || document.activeElement; mode = null;
    sheet.classList.add('on'); pot(); list();
    $s('.panel').scrollTop = 0; $s('#spTitle').focus();
  }
  function close() { if (!sheet) return; sheet.classList.remove('on'); mode = null; if (back && back.focus) back.focus() }

  return { badge, gain, open, refresh, CARROT };
})();
