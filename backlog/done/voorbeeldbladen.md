---
title: Voorbeeldbladen (Probeer met een voorbeeld)
type: feature
status: done
priority: normal
game: all
added: 2026-12-12
---

## Why
The photo games only make sense once you have a worksheet photo. A new visitor (another parent, a teacher)
has none at hand, so Verbinden, Benoemen and Verbergen stay abstract. One tap on an example shows what they do.

## What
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
- [x] Three sheets drawn in the new style and checked with Raad (detection finds exactly the right boxes).
- [x] Empty-state link in the three photo games, help thumbnails from `GAMES`.
- [x] Examples open marked and playable; nothing is saved or shared without the parent choosing it.
- [x] Checked on a narrow phone, a tablet, dark mode, reduced motion.

## Notes
- 2026-12-12: From the Notion inbox (KLIM-6). The first SVGs (word cards, autumn leaves and nuts, solar system) work,
  but they look plain: white page, grey boxes, everything in one row. A redesigned solar system was made as a style sample.
  The autumn sheet (leaves to nuts) may be hard for 4 to 6-year-olds; something they know (animal and its food, or animal and its young) could work better.
- 2026-12-12: Style approved, built. Sheets: `verbind` (six pictures to six words), `prentjes` (nine picture tiles), `zonnestelsel`.
  Raad still finds the boxes on all three. Examples open in setup with every box marked (as Raad picks), so Start plays at once and "Aanpassen" shows marking.
  The help shows a thumbnail with "Probeer dit voorbeeld"; the empty photo screen has one line under the card.
  Not in `sw.js` FILES: the runtime cache keeps an example once it was opened.
- 2026-12-17: Harder Verbinden and Benoemen sheets (Notion KLIM-34: children finished them in seconds). Verbinden: ten pictures to ten words
  in two bands of five (vis beer schoen vos peer / boot lepel boom strik konijn), with the look-alike words in the same band
  (vis/vos, beer/peer, boom/boot) so the child has to read the whole word, plus sch, str, oe, ij and two syllables. No extra words without
  a picture: a box without a line is veiled in play, so it would give nothing away. Benoemen: twelve tiles, 3 by 4 (muis sneeuwpop slang /
  trein sleutel huis / spin paraplu slak / eekhoorn wortel schaar), with muis/huis and slak/slang on the same sheet, not side by side.
  New drawings in `draw.py` (the Demir sheets that import it come out the same); `sheets.py` prints the EXAMPLES entries;
  `render.js` loads Andika with font-display:block, so a title never falls back to Fredoka. Zonnestelsel unchanged.
  Verbinden plays rounds of N (default 5): with 5, a round is 5 of the 10 pairs and the rest is veiled; with 10 the whole sheet.
  The screenshots in `over.html` (`assets/over/verbinden.webp`, `benoemen.webp`) still show the old sheets.
- 2026-12-17: Follow-up: the Verbinden sheet is almost square now, so it fills a phone's width and a word box is about 64 by 46 px to tap (was
  under 44). It opens with 10 steps, the whole sheet (`n` in `EXAMPLES`), without changing the number kept on the device.
  Retook `verbinden.webp`, `benoemen.webp` and `verbind-setup.webp` for `over.html`.
