---
title: Rondes van N, een ronde is N juiste antwoorden uit een grotere set
type: feature
status: done
priority: high
game: all
added: 2026-12-13
---

## Why
A sheet with many answers (all flags of Europe, a Verbinden with 12 lines) is too long for one round. A round should be a few right answers.

## What
In the photo games that check themselves (Verbinden with lines, Aanwijzen) a round is N right answers, N = "Stappen tot de finish"
(5, 8, 10, 15; default 5), chosen with a small select under the reward and kept per device (`localStorage['klimslim-verbind']`).
A sheet with more answers plays N of them at random from the ones not played yet in this cycle; "Nog eens!" goes on with the rest,
and when all were played a new cycle starts (filled up with others than the ones left over). The cycle lives in memory only.
Verbinden: things without a line in this round are veiled and cannot be tapped. Aanwijzen: only this round's boxes are covered,
the others stay as they are (veiled on a ready-made sheet). Scores get `info` "5 van 12".

## Done when
- [x] Wanneer was dat? (12 lines), N = 5: rounds of 5, the second round other lines, then the rest plus a new cycle.
- [x] Aanwijzen on the Wereldkaart, N = 5: 5 clues per round, other ones next round.
- [x] N = 15 on a sheet with 12 lines: one round of 12, as before.
- [x] No console errors.

## Notes
- 2026-12-13: built from the Notion card "Rondes van N" (v47); tested with Playwright at 390×844. Changing N during play starts a new round.
