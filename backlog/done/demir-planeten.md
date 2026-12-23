---
title: "Demir: Planeten (zonnestelsel met Demir)"
type: feature
status: done
priority: normal
game: planeten
added: 2026-12-13
---

## Why
The zonnestelsel sheet is also a nice Demir sheet: planet names, with Demir building the pyramid and planet facts.

## What
`planeten` is a Demir sheet in `EXAMPLES` (`verbind.html`) that reuses the zonnestelsel photo and boxes (`img`), plus a tile in `assets/help.js`.
Plays as Verbergen; `&m=point` plays it as Aanwijzen. Facts are shared with zonnestelsel (`weetjes.js`).

## Done when
- [x] Home, Demir de mier shows Planeten; it opens straight into play with Demir.
- [x] The normal Verbergen example (zonnestelsel) still works. `--ver` bumped, no console errors.

## Notes
- 2026-12-13: built (inbox card KLIM-30), v52, by Sonnet. `help.js` got an optional `thumb` for the example picture.
- 2026-12-23: replaced by a game of its own, `planeten.html` (KLIM-62): pointing in 4 levels with satellites, as in Landen. Old links open it; the zonnestelsel example in Verbergen stays.
