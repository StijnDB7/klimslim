---
title: "Verbinden opnieuw: lijnen trekken op de foto, geen groep 1 en 2"
type: feature
status: done
priority: high
game: verbinden
added: 2026-12-13
---

## Why
Groep 1 en groep 2 aanduiden was veel werk, en het spel kende de antwoorden alleen bij kant-en-klare bladen.
Wie de dingen op de foto meteen met elkaar verbindt, geeft KlimSlim de antwoorden: het kijkt dan zelf na.

## What
- Setup in two steps: **1 · Aanduiden** (as before, one kind of item) and **2 · Verbinden** (tap two things: a line between them;
  tap the line or its cross to remove it). Stored as `links` (`[[i, j], ...]`, indexes in `shapes`) in saves, `l` in a shared link.
- Play on the photo itself (the hider's view): tap a thing, then what belongs with it. Right: the line stays and the scene steps up.
  Wrong: both shake and the scene steps back. A thing with all its lines found turns green with a check. Toon shows one line for a moment (once a Fout).
- Old exercises with groups and no `links` play the old two-gallery way; in Cirkels aanpassen they can be converted.
- Examples `verbind` and `wanneer` have lines now; `ans`, `keep` and Controleer are gone (nothing else used them).

## Done when
- [x] New exercise: mark 6 pictures, draw 3 lines, Start; right pairs draw the line and step up, a wrong pair shakes and steps back, the round ends after 3 lines.
- [x] Many-to-one: a time in Wanneer was dat? stays tappable until both its lines are found.
- [x] The `verbind` example and Wanneer was dat? play in the new mode with the right answers.
- [x] An old saved exercise with groups still plays (old mode) and can be converted.
- [x] 390×844, tablet, dark mode, reduced motion, no console errors.

## Notes
- 2026-12-13: built in `verbind.html` (`lmode`, `links`, `setStep`, `linkTap`, `startLines`, `lTap`, `lShow`, `cleanLinks`), `assets/help.js`,
  new screenshots `assets/over/verbinden.webp` and `verbind-setup.webp` (inbox card KLIM-24). Lines run from box edge to box edge, so they do not cover the words.
  While playing, − and + sit in the bar under the photo (on the photo they covered the bottom right thing).
  Toon shows the line for a moment and the child still taps it (like Toon in Aanwijzen), so the round stays one step per line.
  A shared link with lines does not open in a phone that still runs an older version (it only knew cut-outs for Verbinden).
- 2026-12-13: also fixed "Hele foto" in Verbergen: its toggle code had ended up inside a comment, so the button did nothing.
