---
title: Omdraai-knop voor de ouder aan de overkant van de tafel
type: feature
status: done
priority: normal
game: all
added: 2026-12-17
---

## Why
The parent often sits across the table from the child and sees the phone upside down. Juist and Fout should be at the parent's side and readable for them.

## What
- A round button with arrows (⇅) left of the "?" in every game where the parent taps Juist and Fout.
- On: Juist and Fout move to the top edge (under the bar) and turn 180°, so the parent reads them the right way up, in the usual order
  (from the child's side Fout is left, Juist right). The card and the reward scene keep facing the child.
- Tap again: back to normal. Kept on the device for every game (`localStorage['klimslim-overkant']`), no settings screen.

## Done when
- [x] Letters, Woorden (also 1 minuut lezen), Rekenen (Ouder tikt), Benoemen, Verbergen and old two-gallery Verbinden have the button next to "?".
- [x] Switched on, Juist and Fout work from the opposite side, also when the page scrolls (they stick to the top edge).
- [x] No button where the game checks itself (Rekenen Kind typt, Verbinden with lines, Aanwijzen) or while marking a photo.
- [x] The choice survives a reload and holds in every game.

## Notes
- 2026-12-17: built in `assets/help.js` (button, `#across`) and `assets/base.css` (`.across`), with small page rules in `flash.css` (card to the child's edge,
  the small "Toon het antwoord" turns to the parent, no button while the child types) and `verbind.html` (no button in setup, lines and Aanwijzen; the "Wist je dat?" card moves below the turned buttons).
  "Ken ik al, weglaten" and the other small buttons, and "Nog eens!" stay at the bottom (the child can tap Nog eens). At 320px wide the bar's buttons sit a little closer so the title fits.
  Tested in Chromium at 390×844, 390×640 (dark, reduced motion) and 320/360 wide.
