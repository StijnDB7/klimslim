---
title: "Nieuw spel Aanwijzen: waar hoort dit? (Verbergen omgekeerd)"
type: feature
status: done
priority: high
game: aanwijzen
added: 2026-12-13
---

## Why
Next to Verbergen: instead of saying what is hidden, the child sees what is in one box and points out where it belongs on the sheet (first for the Wereldkaart, later the Demir Tijdlijn sheet).

## What
A 4th kind `point` in `verbind.html` (`?m=point`), with the Verbergen setup (same boxes, Raad, Aanpassen). All boxes are covered; the clue on top is the crop of one box. The child taps a cover; the game knows the box, so it checks itself (no Juist/Fout). Toon shows the right box to the parent and the child; that clue comes back later.
Covers do not give the answer away: each is a patch in the colour around the box (median of a ring just outside it) with the same round marker (34 px, tap radius 24 px, plus the box itself).
Same-looking boxes (same crop shape and a near-identical 24×8 grey thumbnail) both count as right.

## Done when
- [x] Wereldkaart as Aanwijzen (`verbind.html?voorbeeld=wereldkaart&m=point`): the clue's box opens on a tap, wrong taps shake and do not open.
- [x] Covers all look the same during play.
- [x] Works with own photos and examples; Verbergen ↔ Aanwijzen switch under the photo in setup; saved and shared as kind `point`.
- [x] Home shows Aanwijzen in the foto section (3 + 1, left-aligned like the Demir row); no console errors.

## Notes
- 2026-12-13: built (inbox card KLIM-22), v43. Tested in headless Chromium at 390×844: a full round on the Wereldkaart, Toon, Aanpassen, switching Verbergen/Aanwijzen on the zonnestelsel, dark mode and reduced motion.
- A wrong tap counts once per clue as Fout and the clue stays (try again). "Comes back later" is done through Toon: the shown clue returns at the end.
- Where a box sits on two colours (a label half on land, half on sea), its patch is one flat colour, so its outline can still be seen a little. A blur would hide that better if it turns out to matter.
