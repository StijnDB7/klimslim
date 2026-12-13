---
title: "Verbinden: vaste kant (blijft) en verdwijnkant, en zelf nakijken bij kant-en-klare bladen"
type: feature
status: done
priority: high
game: verbinden
added: 2026-12-12
---

## Why
`startGame()` guessed from the counts which side stays. With the same number on both sides both items went after Juist,
so a sheet with 5 items and 5 periods (two items in one period) broke. Ready-made sheets know their answers, so they can check themselves.

## What
1. Setup: **Na Juist verdwijnt: Allebei | Groep 1 | Groep 2** (default: the old guess). Stored as `keep` on saved exercises,
   `kp` in a shared link, `keep` in `EXAMPLES`. Old data without it: the guess.
2. An example with `ans` ({index in s: index of the partner}), circles unchanged: one big **Controleer** button instead of Juist/Fout,
   "Nog niet. Probeer het nog eens!" when wrong, and an **Ik kijk zelf na** link back to Juist/Fout for this round.

## Done when
- [x] With "Groep 1 verdwijnt" group 2 never disappears; the round ends when group 1 is done (steps = size of the side that goes).
- [x] The `verbind` example plays as before (Allebei, 6 Juist to the finish).
- [x] An example with `ans` shows Controleer and judges right and wrong (tested with "Wanneer was dat?").
- [x] Saved and shared exercises keep the choice.
- [x] Help text: the side that stays, ready-made sheets check themselves.

## Notes
- 2026-12-13: built in `verbind.html` (`side`, `keepOf`, `pairRight`/`pairWrong`, `#check`, `#selfJudge`) and `assets/help.js` (inbox card KLIM-19).
  The verbind example got no `ans` on purpose, so it still plays with Juist/Fout.
