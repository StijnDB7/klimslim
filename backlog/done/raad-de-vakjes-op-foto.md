---
title: "Raad de vakjes" bij de foto op een telefoon
type: feature
status: done
priority: low
game: verbinden
added: 2026-12-09
---

## Why
On a phone the photo fills the screen and "Raad de vakjes" sits below it, so the parent has to scroll to find it.

## What
Show the button as a floating button over the corner of the photo on narrow screens.

## Done when
- [x] Reachable without scrolling at 360×640 and 390×844.
- [x] Does not cover the boxes it finds.

## Notes
- 2026-12-09: Chosen instead of a floating button: "Raad de vakjes", "Alle plaatjes" and "Alle vakjes" moved to their own row
  (`#guessRow`) just above the photo, so they never cover the worksheet. On wide, short screens the row sits at the top of the right column,
  so the photo keeps its full height. Checked in Chromium: the button is on screen without scrolling at 360×640, 390×844 (dark) and 844×390.
