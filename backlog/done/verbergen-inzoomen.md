---
title: Verbergen - te klein, inzoomen op één stukje
type: bug
status: done
priority: high
game: verbergen
added: 2026-12-09
---

## Steps
- Verbergen on a phone (412×915) with all word boxes of a worksheet hidden.
- Seen: the whole photo is shown; the hidden parts are thin strips, too small to tap or read once open.
- Expected: big enough to play.

## Done when
- [x] One hidden part at a time, zoomed in with the photo around it (the picture above a word stays in view).
- [x] Smooth glide to the next part; wrong ones come back at the end.
- [x] "Hele foto" shows the whole sheet; a tap on a cover there zooms in on it.
- [x] Juist/Fout on screen at every size (fit check).

## Notes
- 2026-12-09: The play view is drawn on the canvas (`hView` = centre and scale in photo pixels, `hTarget`, `hGo`); `#hImg` is only the source.
  The zoom box is at least 1.6× the part's width and 3× its height, clamped to the photo. Full rounds played at 844×390; in portrait the
  test's centre tap misses parts at the photo's bottom edge, which are still fully visible.
