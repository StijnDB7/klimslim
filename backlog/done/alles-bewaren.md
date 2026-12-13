---
title: "Alle oefeningen moeten bewaard kunnen worden"
type: feature
status: done
priority: normal
game: all
added: 2026-12-12
---

## Why
Only the photo games could be saved under a name. A parent could not keep e.g. "b d p q", "tafel van 3" and "sommen tot 7" side by side.

## What
- Flash settings sheet: **Bewaren** next to Delen. `Saves.put({id, name, kind: letters|words|math, cfg: shareable(norm(...))})`;
  with a saved exercise open: overwrite or "Als nieuwe bewaren".
- `letters.html?bewaard=<id>` (and woorden/rekenen; a wrong page sends you on) plays it like a shared link: own settings untouched,
  "Bewaarde oefening: <naam>" in the hint, rounds logged under the exercise id. A missing id says so and plays the normal settings.
- Bewaard lists them with the game's sign (icon and colour from `Help.GAMES`), a short description and "Spelen" to the right page.

## Done when
- [x] Letters, Woorden (Woorden maken and Eigen woorden) and Rekenen can each be saved, several per game.
- [x] Each shows on Bewaard with icon, name, description and scores; Spelen opens it with those settings.
- [x] Playing a saved exercise does not change the device's own settings.
- [x] Photo exercises save, open and list as before.
- [x] 390×844, buttons at least 44 px.

## Notes
- 2026-12-13: built in `assets/flash.js`, `bewaard.html` (now also loads `help.js`), `assets/saves.js` (schema comment), help texts, README (inbox card KLIM-10).
  Tested in headless Chromium: saved Letters, Rekenen and Woorden exercises, played one to the finish (score under the exercise), reopened from Bewaard, overwrite/new dialog, missing id.
- Also fixed on the way: after opening a shared flash link the hint "Gedeelde oefening" was inside a comment and never shown.
