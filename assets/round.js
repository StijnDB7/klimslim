/* The end of a round, one place for every game (game contract, rules 2 and 4): the score goes into the history
   (Saves.addPlay), #app gets the class won (so "Nog eens!" shows and Juist/Fout go away) and the reward scene has its party.
   flash.js (Letters, Woorden, Rekenen, Kleuren, Tellen), telverbind.html, verbind.html and uitdaging.html all finish here,
   so something that belongs to every finished round is added in this one file: the wortels of the player (pay below).

   Round.end({app, reward, cheer, play, logged, wait, after, alive, pay}) -> Promise (resolves once the round is marked won and the party started)
     play    the line for the history: {game, name, kind, ms, right, wrong, skip, info}; null or left out: nothing is logged
             (a round of a challenge logs nothing of its own, uitdaging.html logs the whole challenge once).
             It is logged at once; a failure never stops play.
     logged  called with the new id of the play (verbind.html: plays made before the exercise is saved move to it later)
     app     the element that gets the class won (#app); left out: no class (the end of a challenge has its own screen)
     reward  the Reward of the page; its win(cheer) starts the party. cheer: the word on the banner, 'Hoera!' by default
     wait    a promise for what the game still shows first (verbind.html: the last hops to the finish): won and the party wait for it
     after   a promise only the party waits for (Woorden "1 minuut": the scene may still be moving when the minute is over)
     alive   with wait or after: a function that says whether this round is still the one on screen; when the parent started
             a new round (Nog eens, Opnieuw) while waiting, the old round gets no won and no party
     pay     the wortels this round earns (assets/wortels.js, the same formula for every game): {steps, right, wrong}
             (steps: the length of the round, or its number of items; '1 minuut lezen' gives 5), or a number already worked out
             (the end of a challenge). Paid at once, once; '+n' shows with the party and flies to the counter at the top
             (assets/spelers.js). Left out: nothing (a round of a challenge: the challenge pays once, at its end). */
window.Round = (() => {
  function log(play, logged) {
    if (!play || !window.Saves) return Promise.resolve(null);
    return Saves.addPlay(play).then(id => { if (logged) logged(id); return id }).catch(() => null);
  }
  /* the wortels: stored at once (a failure never stops play); returns the function that shows '+n', or null */
  function pay(p) {
    try {
      if (p == null || !window.Wortels) return null;
      const n = typeof p === 'number' ? Math.max(0, Math.round(p)) : Wortels.ronde(p);
      if (!n) return null;
      const show = window.Spelers ? Spelers.gain(n) : null; // before earn: the counter keeps its number until '+n' lands
      Wortels.earn(n);
      return show;
    } catch (e) { return null }
  }
  async function end(o) {
    log(o.play, o.logged);
    const show = pay(o.pay), shown = play => { try { if (show) show(play) } catch (e) { } };
    const gone = () => o.alive && !o.alive();
    if (o.wait) { await Promise.resolve(o.wait).catch(() => { }); if (gone()) return shown(false) }
    if (o.app) o.app.classList.add('won');
    if (o.reward) {
      if (o.after) { await Promise.resolve(o.after).catch(() => { }); if (gone()) return shown(false) }
      o.reward.win(o.cheer || 'Hoera!');
    }
    shown();
  }
  return { end };
})();
