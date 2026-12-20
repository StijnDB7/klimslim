---
title: Winkel: eigen dingen en prijzen
type: feature
status: done
priority: normal
game: winkel
added: 2026-12-20
---

## Why
Every family wants other treats and prices than the standard shelf.

## What
- Aanpassen / Iets toevoegen on the shelf: a name and a price in wortels, no drawing (the present). Standard things can be changed or removed too; Standaardrek terugzetten.
- The Winkel sign is gone from the home page (the wortels at the top still open it).

## Done when
- [x] A thing of their own can be added, bought, changed, removed.
- [x] Old saved data (`klimslim-winkel`) reads as before; `shelf` only appears once the family changes something.
- [x] No sign on home, in both age views.

## Notes
- 2026-12-20: done. `node tests/winkel.test.js` covers the shelf.
