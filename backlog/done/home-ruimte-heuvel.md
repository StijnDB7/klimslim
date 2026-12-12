---
title: "Home: lege ruimte onderaan en top van de heuvel valt weg"
type: bug
status: done
priority: high
game: all
added: 2026-12-12
---

## Why
On a tall phone home ended in an empty sand band, and the flag at the top of the hill was cut off.

## What
- The sand band (`.sand`) grew to fill the leftover height (`flex:1`).
- `#hill{max-height:26svh}` squeezed the scene and the hill kept the bottom of the picture (`xMidYMax slice`), so the flag fell off.

Steps: open home with the Mannetje on Android Chrome (about 393×770). Too much empty space under Bewaard; the flag is hidden.

## Done when
- [x] The hill takes the leftover height, never less than the whole path (start to flag).
- [x] The sand fits its content.
- [x] The home hill crops sky and ground evenly (`whole`); game pages and the rabbit are unchanged.

## Notes
- 2026-12-12: fixed in `index.html` (`.land` flex column, `#hill` flex with min/max height, `.sand{flex:none}`) and `assets/hill.js` (`opts.whole` → `xMidYMid slice`). Checked in headless Chrome at 393×770: flag and Mannetje visible. Still to check on a real phone.
