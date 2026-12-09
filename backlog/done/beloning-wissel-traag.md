---
title: Beloning kiezen op de startpagina reageert traag
type: bug
status: done
priority: normal
game: all
added: 2026-12-09
---

## Steps
- Home page, tap "Mannetje" while the rabbit preview hops.
- Seen: the switch (and the button highlight) waits until the hop is over, up to about a second.

## Notes
- 2026-12-09: `Reward.use(id)` waits for a running hop so a game never loses a step. The home preview now calls `use(id, true)`,
  which switches at once. Measured 2-9 ms from tap to switched over 12 taps.
