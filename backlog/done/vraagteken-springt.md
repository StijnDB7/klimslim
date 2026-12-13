---
title: "Letters/Woorden/Rekenen: het vraagteken springt van dik naar dun"
type: bug
status: done
priority: normal
game: all
added: 2026-12-12
---

## Why
From home, opening Letters, Woorden or Rekenen showed the "?" on the card in Fredoka first and then in Andika: the card jumped.

## What
Andika arrived late on every page open: `sw.js` was network first for every file, fonts included, and only Fredoka was preloaded.

## Steps
Home → Letters (phone, 393×770). The "?" is round and heavy, then a moment later slimmer. It should be Andika from the first frame.

## Done when
- [x] `sw.js`: fonts cache first (they never change; a changed font gets a new file name).
- [x] Andika 700 preloaded on letters, woorden, rekenen and home.
- [x] Andika `font-display: optional` (Fredoka stays `swap`): no switch while you look.
- [x] Offline still works (the fonts are in the cache).

## Notes
- 2026-12-13: built as specified in the inbox card (KLIM-16). Checked in headless Chromium that Andika 700 is loaded on all four pages, no console errors. A first visit ever may still use the fallback once on that page.
