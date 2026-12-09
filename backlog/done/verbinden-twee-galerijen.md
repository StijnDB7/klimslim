---
title: Verbinden spelen met twee fotogalerijen
type: feature
status: done
priority: high
game: verbinden
added: 2026-12-09
---

## Why
Choosing left from a list and then right from a slider was two different actions. Two galleries side by side are simpler: the two pictures in view are the choice.

## Done when
- [x] Group 1 left and group 2 right, each a gallery you swipe up and down, with ▲ ▼ and "n / m".
- [x] Juist and Fout work whenever both sides show a picture; Juist takes both out, Fout shakes them.
- [x] Juist/Fout on screen at every size (fit check, 8 sizes).
- [x] Help text and README updated.

## Notes
- 2026-12-09: `Gal(track, box)` in `verbind.html` runs one gallery; the old list, `act`, `cand`, `choose` and `propose` are gone.
  The board height follows the screen (`calc(100svh - 520px)`, short screens `- 440px`). Tested a full round at 390×844, 360×640 and 844×390.
- 2026-12-09: Galleries scroll up and down (asked by the user, to scroll through the pictures); a fast swipe passes several pictures.
