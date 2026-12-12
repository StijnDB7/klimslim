---
title: Voorbeeldbladen (Probeer met een voorbeeld)
type: feature
status: idea
priority: normal
game: all
added: 2026-12-12
---

## Why
The photo games only make sense once you have a worksheet photo. A new visitor (another parent, a teacher)
has none at hand, so Verbinden, Benoemen and Verbergen stay abstract. One tap on an example shows what they do.

## What (proposal, to agree on first)
- **One sheet per photo game**, our own drawings only (never school worksheets):
  Verbinden → a matching sheet, Benoemen → picture cards, Verbergen → the solar system.
  Letters, Woorden and Rekenen need no sheet: they already show something on the first tap.
- **Look:** like the redesigned solar-system sample: portrait A4 (a phone is held upright), KlimSlim colours and Andika,
  thick outlines, a coloured background, no empty bands. Boxes to detect are white with a thick black edge and touch nothing.
- **Not in the way:** no new button in the game bar. Only on the empty start screen of a photo game, under the photo button,
  one quiet line: "Nog geen werkblad? Probeer een voorbeeld". It is gone as soon as there is a photo.
- **In the help:** each photo game's entry in `GAMES` gets one field, `example: {img, id}`. `help.js` shows a small
  thumbnail with "Probeer dit voorbeeld" under the steps. So the help shows what a sheet looks like, not just words.
- **Ready to play:** the example opens with its pictures and boxes already marked (a small JSON per sheet, like a saved exercise),
  so the visitor sees the play part at once; "Aanpassen" still shows how marking works. It never ends up in Bewaard unless saved.
- **Files:** `voorbeelden/<name>.svg` (source) and `.webp` or `.png` (what the game loads). Not in `sw.js` FILES up front,
  so the offline copy stays small; cached when first opened.

## Done when
- [ ] Three sheets drawn in the new style and checked with Raad (detection finds exactly the right boxes).
- [ ] Empty-state link in the three photo games, help thumbnails from `GAMES`.
- [ ] Examples open marked and playable; nothing is saved or shared without the parent choosing it.
- [ ] Checked on a narrow phone, a tablet, dark mode, reduced motion.

## Notes
- 2026-12-12: From the Notion inbox (KLIM-6). The first SVGs (word cards, autumn leaves and nuts, solar system) work,
  but they look plain: white page, grey boxes, everything in one row. A redesigned solar system was made as a style sample.
  The autumn sheet (leaves to nuts) may be hard for 4 to 6-year-olds; something they know (animal and its food, or animal and its young) could work better.
