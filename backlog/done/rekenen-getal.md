---
title: "Rekenen: sommen rond één getal in plaats van min/max"
type: feature
status: done
priority: high
game: rekenen
added: 2026-12-12
---

## Why
In the first grade children learn one number at a time (this week 7). "Uitkomst van … tot …" gave sums like 1 + 2,
and "van 6 tot 6" gave only 6 − 0 = 6.

## What
One setting for + and −: **Sommen met** N (2 to 20, a − / + stepper). All variation is automatic, no extra settings.

## Done when
- [x] With 7 and + − on: mostly a + b = 7 and 7 − a = b, no part 0.
- [x] About 2 in 10 cards have a gap (3 + □ = 7, □ + 4 = 7, 7 − □ = 5), never in the first 3 cards of a round.
- [x] About 2 in 10 are review sums for N−1 or N−2 (at least 2).
- [x] The sums of N come from a shuffled deck; never the same sum twice in a row, not 4 + 3 right after 3 + 4. A Fout comes back 2 or 3 cards later.
- [x] Old settings and old links with min/max open: the number becomes max (2 to 20).
- [x] Delen sends `getal`; the score line says "+ − · met 7".

## Notes
- 2026-12-12: built in `assets/flash.js` (`sum()`, `oldMax()`, the stepper), `assets/flash.css` (`.step`, `.gap`), help text, Over page line. Tested the sums in Node for 7, 6, 2 and + with ×; checked the sheet at 390×844. Not named "getal van de week" on purpose: it is just the number the sums are built on.
