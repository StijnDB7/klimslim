---
title: Kant-en-klare bladen, nette speelmodus zonder bewerkvakjes
type: feature
status: done
priority: high
game: all
added: 2026-12-13
---

## Why
The example sheets and the Demir sheets are made by us, yet they showed the editor: box outlines, numbers, group colours, Aanpassen.
Same engine, same games, but they should look finished.

## What
A sheet opened as `verbind.html?voorbeeld=<id>` is "ready-made" (`ready` in `verbind.html`, class `.ready` on `#app`):
- it starts straight in play; "Bekijk het blad" (the old "Cirkels aanpassen") still shows the marked sheet;
- no Aanpassen, no box outlines or frames around found boxes, no group colours;
- the sheet sits in a wooden frame like the flash card;
- Verbergen: rounded covers in `--pur` with a soft inner shadow, a small "?" only on the current one;
- Aanwijzen: the same patches, the round marker in `--pur` with a soft inner shadow;
- Verbinden: only the chosen thing gets a soft ring in `#1b6fd8` (red while it shakes); lines and checks as before.
Own photos and shared links keep the editor look (adding a photo of your own switches `ready` off).

## Done when
- [x] Wereldkaart (Verbergen and Aanwijzen), Tijdlijn, Wanneer was dat? and the examples open straight into play with no editor marks.
- [x] Taps land on the same boxes (hit-testing unchanged: only the drawing is rounder), tested at 390×844, also zoomed in.
- [x] Own photos and shared exercises unchanged.
- [x] Reduced motion, dark mode, no console errors.

## Notes
- 2026-12-13: built from the Notion card "Kant-en-klare bladen" (v46). Tested with Playwright at 390×844: every box of the
  Wereldkaart (Aanwijzen) answers a tap in its middle and just inside its corner, zoomed out and zoomed in twice.
