---
title: Code review december 2026 (opruimen voor wortels, winkel en Landen)
type: chore
status: done
priority: high
game: all
added: 2026-12-19
---

## Why
Many games and features were added one after the other. Before the cards for wortels (carrots per round), the shop and Landen,
which all touch shared code, the repo was read as a whole to find what is copied, dead, risky or broken, and the safe part was tidied up.

## What
Every finding below has the file, the problem and what was done: **fixed** (in this round, see the commits of 19-12-2026, v81 to v85),
**new card** (too big or too risky now: see the list at the end) or **left as is** (with the reason). Most important first.

## Findings

### 1. A round ended in five different ways (fixed)
- Files: `assets/flash.js` (`win()` and `endRun()` of Woorden "1 minuut"), `telverbind.html` (`win()`), `verbind.html` (`finish()` and `logPlay()`), `uitdaging.html` (`finish()`).
- Problem: each game called `Saves.addPlay`, added `won` to `#app` and called `reward.win` itself, each in its own order and with its own checks
  (`window.Saves`, `.catch`, waiting for the scene). A thing that belongs to every finished round (carrots for the wortels card, a player's name) would have to be added five times.
- Done: new `assets/round.js` with `Round.end({app, reward, cheer, play, logged, wait, after, alive})`. Every game now finishes there:
  it logs (never breaking play), sets `won` and starts the party, optionally after the scene's last moves (`wait` in the photo games, `after` in "1 minuut").
  A challenge logs through it too (only `play`: its party is on its own score card). Script order, `sw.js` FILES and AGENTS.md (file table, contract rules 2 and 4) updated.

### 2. The top bar was copied into ten pages (fixed)
- Files: `letters.html`, `woorden.html`, `rekenen.html`, `kleuren.html`, `tellen.html`, `telverbind.html`, `verbind.html`, `uitdaging.html`, `bewaard.html`, `hulp.html`;
  the settings bar (`.sTop`: title, "?", X) in `assets/flash.js` and `telverbind.html`.
- Problem: the back link, "?" and gear (with their SVGs) were written out in every page, the spacer in three different ways (`#barEnd`, an inline style, none),
  and the turn button `#across` was added separately by `help.js`. The player name next to the "?" would have meant ten edits.
- Done: `Help.bar` in `assets/help.js` builds every `.bar` from `<div class="bar" data-q="<help id>" data-end="gear|none"><h1>…</h1></div>`
  (back link, `#across`, the "?" `#helpBtn`, gear or a 46px space); `Help.top` adds the "?" and X to a settings screen's `.sTop`. Same DOM, same look (checked with screenshots).
  `data-q`, not `data-help`, on the bar: `data-help` on an element makes every click inside it open the help.

### 3. Photo games: Opnieuw during the last hops ended the new round (bug, fixed)
- File: `verbind.html` (`finish()`).
- Steps: Benoemen with a few Fout answers (the scene steps back), then the last Juist; while the rabbit hops on to the finish, tap **Opnieuw**.
  What happened: the old round kept hopping in the new round and then marked it won with the party, after zero answers. Should: the new round starts clean.
- Done: the hops stop when a new round starts, and `Round.end(..., alive)` gives an old round no `won` and no party. The same guard keeps the
  "1 minuut" party from starting after **Nog eens** (`assets/flash.js`). Also: removing the last cover in Verbergen "Aanpassen" called `finish()`
  outside the move queue (`hRemove`), so it could hop while another move was running; it now goes through `move(finish)` like every other finish.

### 4. Reward scenes: a reset during a hop puts the scene back on the old step (bug, new card) — fixed 20-12-2026 (KLIM-49): `reset()` raises an epoch in `reward.js`; the scene kit's `sleep`/`tween` then throw a cancel that `up()`/`down()` swallow, so an old hop stops at its next wait.
- Files: `assets/rabbit.js`, `assets/fight.js`, `assets/snowball.js` (and `assets/demir.js` likely the same).
- Problem: `up()` and `down()` set `pos` after their `await`s; a `reset()` in between (Opnieuw, Nog eens, a new number of steps) is overwritten by the
  hop that was still running, so the new round starts on step 7 of 12 (seen in the test of finding 3: "8 / 12" right after Opnieuw). Rare, but every game can hit it.
- Why not now: it is in the scene code of four files (each with its own moves); it needs a generation counter in each scene and a careful look at the party and `busy`.

### 5. verbind.html is too big (new card)
- File: `verbind.html` (about 1560 lines, 117 kB): the editor (photos, crop, detect, circles, lines), four games (Verbinden with lines and the old two
  galleries, Benoemen, Verbergen, Aanwijzen), Delen, Bewaren, the facts, and all example sheets (`EXAMPLES`, `LANDEN`, `flagSheet`).
- Problem: one block with about 150 shared variables; hard to change one game without reading all of it. Landen will add more sheets here.
- Why not now: the games share state through those variables (`shapes`, `links`, `hCur`, `hView`, `kind`, `round`, …); splitting needs a shared state object
  and a test of every sheet, the Demir sheets and the weetjes. A first, safe step is listed in the card: move the sheet data (`EXAMPLES`, `LANDEN`, `DEMIR`) to their own file.
- Step 1 done (2026-12-20, KLIM-50): `EXAMPLES`, `LANDEN`, `DEMIR` and the drawing of the Vlaggen sheet are in `assets/bladen.js` (`window.Bladen`);
  `verbind.html` keeps only `flagSheet` (pick the round, put the drawn sheet into its state). Step 2 (a state object, one file per game) is still open.

### 6. The settings screen's history and closing code is copied (KLIM-51, done 20-12-2026: `Help.sheet` in `assets/help.js`, used by `flash.js`, `telverbind.html` and `landen.html`)
- Files: `assets/flash.js` (`openSheet`, `closeSheet`, `histOpen`, `histClose`, `popstate`, Escape) and `telverbind.html` (the same, shorter).
- Problem: the Android back button, Escape and focus rules of the full-screen settings are written twice; a third game with settings would copy them again.
- Why not now: the flash-card version has extra cases (a challenge's options in a frame, `?bewaard=` addresses during an open screen); worth one helper next to `Help.top`, with its own testing.

### 7. The flash-card settings are described in three places (done 2026-12-20, KLIM-52: `assets/flash-cfg.js`)
- Files: `assets/flash.js` (`DEF`, `norm`, `info()`, `genWords`), `assets/uitdaging.js` (`own()`, `sum()`, `nWords()`), `bewaard.html` (`flashWhat()`).
- Problem: three versions of "one line about these settings", two copies of the word finder and of the defaults and old-key fallbacks
  (`klimslim-letters`, `bdhill`, `max` → `getal`). They already differ a little ("met 5 · splitsen" in the history, "splitsen 5" in the challenge list).
- Why not now: it changes texts parents see and the code of three pages; better as one shared file (`assets/flash-cfg.js`) in its own card. Done: all three now use `FlashCfg.describe` (the challenge list's wording, e.g. "+ · splitsen 5"); flash.js `info()` for Woorden now shows the letters instead of sample words.

### 8. flash.js with the challenge hooks (left as is)
- File: `assets/flash.js` (590 lines).
- Finding: the challenge touches it in about 12 places, always through the one object `CH` (`Uitdaging.flash`, with `start`, `step`, `done`, `next`, `keep`, `cancel`).
  That is still readable: everything else about a challenge lives in `assets/uitdaging.js`. The settings screen part (SEC, drawSheet, check, apply, Delen, Bewaren)
  is half of the file; moving it out comes naturally with cards 6 and 7.

### 9. Dead code and leftovers of removed games (fixed)
- `assets/base.css`: the CSS of the removed hill scene (the little hero's walk, fall, party, `#dizzy`, `.scene.compact[data-reward=hill]`), 9 colour tokens only it used
  (`--mid`, `--stone`, `--coat`, `--coatD`, `--hat`, `--hatL`, `--pants`, `--skin`, `--scarf`), an unused `.check`, and a second `.won #flagCloth` (also in `rabbit.js`).
- `assets/reward.js`: the corner button to switch scenes (`opts.flip`), which no page used any more, with its CSS in `base.css`, `fight.js` and `snowball.js`;
  `index.html` passed an option `whole` that no scene reads.
- `assets/flash.js`: Rekenen's old sum makers `gap()`, `gapN()`, `fromDeck()` and their variables (`sums`, `dealt`, `roll`, `early`), unused since the gap cards went.
- `assets/saves.js`: a second copy of the "Terug goes back in history" click handler (`help.js` has it, and every page with a back link loads `help.js`).
- Stale comments: `reward.js` (reward chosen "in each game's settings"), `help.js` ("bewaard.html loads only saves.js"), the picture description at the top of `base.css`.

### 10. Small copied helpers and markup (left as is)
- `esc` (help.js, flash.js, uitdaging.js, bewaard.html), `shuffle` (flash.js, telverbind.html, verbind.html), the Juist/Fout buttons with their SVGs (seven pages), the head of every page.
- Left: they are a few lines each, and sharing them means new globals or building more markup in script; the head cannot be shared without a build step.
  If a card touches the Juist/Fout buttons on every page, build them in `help.js` like the bar.

### 11. Storage: keys and damaged values (checked, left as is)
- localStorage: `klimslim-letters`, `-letters-klein`, `-woorden`, `-rekenen`, `-kleuren`, `-tellen`, `-telverbind` (settings, through `norm`), `klimslim-letterset`, `klimslim-verbind`
  (`{steps}`), `klimslim-uitdaging`, `-uitdaging-spel`, `-uitdaging-record`, `klimslim-woorden-record`, `klimslim-leeftijd`, `klimslim-overkant`, `klimslim-weetjes`,
  `klimslim-help-seen`, `beloning`, `beloning-<theme>`; old keys still read: `klimslim-letters` (shared by the first three games) and `bdhill`.
  sessionStorage: `klimslim-thema`. IndexedDB `klimslim` (version 1: `games`, `plays`). Cache Storage: `klimslim-sw-1` (sw.js), `klimslim-delen` (opened links).
- Checked: every value is read inside `try` and through `norm` or a strict check. A test filled all these keys with eight kinds of junk (`{`, `5`, `[]`, `null`,
  `"x"`, arrays, wrong objects) and opened 20 pages (games, challenge, hunt, a round, Bewaard, broken `?bewaard=`, `#d=` and `#h=` links): no errors.

### 12. sw.js FILES (fixed, otherwise complete)
- Every page, script, style, font and icon is in `FILES`, and nothing in it is missing on disk. The new `assets/round.js` was added.
- Left as is: the example sheets (`voorbeelden/*.jpg`, the 38 flags) and the screenshots of `over.html` are not in `FILES`; they are kept after the first time
  they are opened (network first), so a sheet that was never opened does not work offline. Adding them would make the first visit download about 4 MB.

### 13. Images (checked, left as is)
- Every file in `assets/over/` and `voorbeelden/` is used (the `-klein.jpg` ones by the help, built from `example`/`thumb` in `help.js`); 38 flag drawings for the 38 countries in `LANDEN`.
  `.gitignore` still names `huiswerkheuvel.zip` (an old name); harmless.

### 14. Small things seen along the way (left as is or new card)
- `verbind.html`: after **Bewaren** the address does not get `?bewaard=<id>` (flash-card games do), so a reload shows the empty start page instead of the saved exercise. New card (low):
  the weetjes read `?voorbeeld=` from the address, so changing it needs a little care.
- The top bar is now built by script, like the scene and the settings already were: on a very slow first load the title can show a moment before the buttons. Left as is.
- In the headless test browser every navigation logs "Transition was aborted … ViewTransition" (the page fade, `@view-transition` in base.css). It is the same before and after
  and does not come from the site's code. Left as is.

## Done when
- [x] Each finding lists file, problem and what was done.
- [x] Every game ends its round through `Round.end` (assets/round.js).
- [x] Every page builds its top bar with `Help.bar` (assets/help.js); settings bars with `Help.top`.
- [x] A full round of every game and two challenges played at 390x844, light and dark (and with reduced motion), no console errors; saves, settings and shared links still open.
- [x] AGENTS.md and README.md describe the new structure.

## New cards (for the inbox, Status New)
1. **Beloning: reset tijdens een sprongetje** (bug, normal): see finding 4. Give each scene a counter that `reset()` raises, and let `up()`/`down()` stop
   setting `pos` (and clear `moving`) when it changed; test Opnieuw and Nog eens in the middle of a hop in every scene.
2. **verbind.html opsplitsen** (chore, normal): see finding 5. Step 1: `EXAMPLES`, `LANDEN`, `DEMIR` and `flagSheet` to `assets/bladen.js` (before the Landen card).
   - [x] Step 1 (2026-12-20). - [ ] Step 2: a state object, then one file per game. Every `?voorbeeld=` sheet, the Demir sheets, Delen and Bewaard must still work (the weetjes are gone, KLIM-55).
3. **Eén helper voor het instellingenscherm** (chore, low): see finding 6. `Help.sheet(el, {open, close})` with the history step, Escape and focus, used by flash.js and telverbind.html.
4. **Flash-instellingen op één plek** (chore, low, done 2026-12-20): see finding 7. `assets/flash-cfg.js` with `DEF`, `norm`, the word finder and one `info()` line, used by flash.js, uitdaging.js and bewaard.html.
5. **Fotospel: na Bewaren het adres van de bewaarde oefening** (bug, low): see finding 14.

## Notes
- 2026-12-19: review and the safe fixes done (v81 to v85): round.js, the shared bar, the copied back handler, dead code, the Opnieuw bug.
  Tested with a Playwright script that plays every game (letters, letters 3-4, woorden, woorden 1 minuut, rekenen, kleuren, tellen, tel en verbind,
  every example sheet in its mode(s) including the Demir sheets, an own photo saved and opened from Bewaard, a saved flash exercise, shared `#d=` and `#h=` links
  for flash, tel en verbind and Benoemen, and a challenge in both age views up to the end of the fox hunt), comparing the logged plays and console errors before and after.
- 2026-12-20: KLIM-50 step 1: the example sheets moved from `verbind.html` to `assets/bladen.js` (also in `sw.js`). Tested at 390x844 against the old version:
  every `?voorbeeld=` sheet with no `&m=` and with `name`, `hide`, `point`, `connect` (same title, mode, help, picture and Delen result, no console errors),
  a whole Vlaggen round (logged, Nog eens draws a new sheet), Bewaren and opening from Bewaard, Delen of a photo sheet and opening its link, Landen.
  Step 2 not done: the four games and the editor share about 150 variables in one block, so a split needs its own careful card.
