---
title: Wisselknop staat lelijk op de maan
type: bug
status: done
priority: normal
game: all
added: 2026-12-09
---

## Why
The round switch button (⇄) in the top-left corner of the reward scene sat on top of the sun, and in dark mode on the moon. It looked ugly.

## Steps
- Open the home page in dark mode on a phone (390×844).
- Seen: a white circle with ⇄ covers the moon.
- Expected: the moon is free; the reward is chosen somewhere else.

## Done when
- [x] No switch button over the sun or moon on the home page or in the games.
- [x] The reward can still be chosen (home page "Wie loopt mee?" and each game's settings).

## Notes
- 2026-12-09: Already fixed in the local code: `Reward(el, {flip:true})` is now needed for the button and no page passes it
  (`assets/reward.js`). Checked in dark mode on `index.html` and `letters.html`: 0 buttons.
  The live site may still show it until this is pushed to `main`.
