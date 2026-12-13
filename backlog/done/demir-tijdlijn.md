---
title: "Demir: nieuw blad Tijdlijn (Aanwijzen: waar hoort dit op de tijdlijn?)"
type: feature
status: done
priority: high
game: tijdlijn
added: 2026-12-13
---

## Why
A Demir sheet (derde kleuterklas, tijd) where things are placed on a time line, played as Aanwijzen.

## What
`voorbeelden/bron/tijdlijn.py` draws a landscape sheet: a ribbon from long ago to now with the same six times as Wanneer was dat? (drawings, names, how long ago; always visible), and 10 boxes above and below them, all the same size, pictures only: dino-ei, mammoet, grotschildering, mummie, hieroglief, zwaard en schild, kroon, draaitelefoon, smartphone, step.
`EXAMPLES.tijdlijn` (`k:'point'`) and `DEMIR` in `verbind.html`, a sign in the Demir section from `assets/help.js`.

## Done when
- [x] Home → Demir de mier shows Tijdlijn next to Wanneer was dat? and Wereldkaart.
- [x] Play: the clue (e.g. the mummy) opens the box above the pyramid; wrong taps shake.
- [x] Fits 390×844 like the Wereldkaart (whole sheet, zoom with + / − or two fingers).

## Notes
- 2026-12-13: built (inbox card KLIM-23), v44. Tested in headless Chromium at 390×844: a full round (first clue the mummy, found at the box above the Egyptians), Demir reward and help, home sign, no console errors.
