---
title: "Demir: Egypte en Toen en nu weghalen, alleen Wereldkaart houden"
type: chore
status: done
priority: normal
game: wereldkaart
added: 2026-12-12
---

## Why
Egypte and Toen en nu were boring (too easy). Only the world map was nice.

## What
Remove both sheets from the home row, the help and the game; keep their sources in `voorbeelden/bron/`.

## Done when
- [x] `assets/help.js`: entries `egypte` and `toen-en-nu` removed (home, hulp.html and over.html read the same list).
- [x] `verbind.html`: `DEMIR` is `['wereldkaart']`, the two `EXAMPLES` entries removed.
- [x] Old links `?voorbeeld=egypte` / `toen-en-nu` open the normal Verbinden page (unknown ids already fall through `Object.hasOwn(EXAMPLES, ...)`), no console errors.
- [x] The four jpgs deleted; `sw.js` never listed them.
- [x] `README.md` and `demir/README.md` updated (parked, not live).

## Notes
- 2026-12-13: done (inbox card KLIM-18). Checked home, hulp, over and the old links in headless Chromium: no errors. The new sheet "Wanneer was dat?" joins Wereldkaart in the next change.
