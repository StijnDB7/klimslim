---
title: "Verbergen: opnieuw tikken verstopt het vakje weer"
type: bug
status: done
priority: normal
game: verbergen
added: 2026-12-12
---

## Why
After peeking under the purple cover it stayed open until Juist or Fout. The child could not hide it again and try once more.

## What
The open cover is a toggle: tap opens it, tap again closes it (fade back), the tip returns to "Wat is er verstopt? ...".

## Steps
Verbergen on any sheet, tap the purple square (it opens), tap it again: nothing happened. It should close.

## Done when
- [x] Tap again closes the cover; the tip is H_TIP again; Juist and Fout stay enabled.
- [x] Quick open-close-open: no flicker (each fade has a token in `hTween`, a newer fade stops the older one).
- [x] Juist after closing opens it and counts as right; Fout after closing brings it back later.
- [x] Help text: "Tik nog eens om het weer te verstoppen."

## Notes
- 2026-12-13: built in `verbind.html` (click handler, `hTween`) and `assets/help.js` (inbox card KLIM-14). Tested in headless Chromium at 390×844.
