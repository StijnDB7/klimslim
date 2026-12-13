---
title: Tijdlijn: twee vakjes van dezelfde tijd zijn allebei goed
type: bug
status: done
priority: high
game: aanwijzen
added: 2026-12-13
---

## Why
On the Tijdlijn each time has a box above and one below the line. Tapping the other box of the right time counted as Fout.

## What
`EXAMPLES.tijdlijn.same` lists boxes that are interchangeable. A tap on any covered box in the clue's group is right: the clue's own box opens, the tapped box gets a short green frame and stays covered for its own clue.

## Done when
- [x] Mummy clue: either Egypt box is right, the mummy's own box opens.
- [x] A box of another time is still Fout.
- [x] Other Aanwijzen sheets unchanged.

## Notes
- 2026-12-13: built (v50). `same` = [[1,2],[3,4],[5,6],[8,9]]; boxes 0 and 7 have no partner. Groups are read in `loadExample` (indexes checked, one group per box).
