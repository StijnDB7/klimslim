---
title: Seizoensthema's voor de beloning (kerst, zomer, ...)
type: idea
status: done
priority: low
game: all
added: 2026-12-09
---

## Why
A small surprise for the child that changes with the time of year (snow and a Christmas hat in December,
something sunny in summer). It keeps the reward scene fresh without changing how the games are played.

## What
- A small theme picker (`assets/themes.js` or a block in `reward.js`) that chooses a theme from the date,
  e.g. 1–26 Dec = kerst, Jul–Aug = zomer. No setting needed at first; maybe an "uit" choice on home later.
- Each theme is:
  1. a CSS block (`.theme-<id>`) that overrides colour tokens (`--sky1`, `--sky2`, `--tree1`, `--cloud`, ...);
  2. an optional overlay in the shared `SKY` (`reward.js`), so every scene gets it (snowflakes, leaves, ...);
  3. an optional accessory per character, placed inside its head group (`rbHead`, `foxHead`, hill hero) so it moves along.
- Keep themes light: an overlay plus a small accessory, about 30–80 lines and 2–5 KB each, all local.

## Done when
- [x] The theme picker works by date and can be forced for testing (e.g. `?thema=kerst`).
- [x] A first theme (kerst) works: done as its own scene (snowball fight) instead of snow and a hat on the existing scenes, see Notes.
- [x] Animation stops under `prefers-reduced-motion` (a still winter picture).
- [x] Checked on a narrow phone, a tablet and in dark mode.
- [x] AGENTS.md section 9 explains theme scenes.

## Notes
- 2026-12-09: Estimate: setting up the theme system takes about one session, and each theme after that about 30–60 min.
  Accessories cost one placement per scene, so with many scenes, prefer shared overlays over per-character extras.
  Does not break any principle (nothing loaded from elsewhere, no build step).
- 2026-12-18: Done for Christmas as card KLIM-39, which replaced the first theme of this idea: not an overlay on every scene,
  but a theme scene of its own, `assets/snowball.js` ('Sneeuwballengevecht': rabbit against fox in the snow, the fox ends as a snowman).
  `reward.js` got generic theme periods (`season` in `Reward.register`, `Reward.theme()`, `?thema=`); the period is `KERST_PERIODE`
  (1 December to 6 January) in `snowball.js`. In the period every device starts with it; a tapped choice is kept in `beloning-kerst`
  (with the year), so `beloning` comes back by itself afterwards. Home gets `thema-kerst`: a snowy meadow, snow on the signs, a Santa hat in the logo.
  A summer theme can follow the same way (a new scene file with its own `season`); open a new backlog item for it.
- 2026-12-18: Card KLIM-41: Christmas now has 2 scenes of its own, the snowball fight and the Christmas race (`wortelkerst` in `snowball.js`,
  the race of `rabbit.js` with a Christmas look). In the period the chooser offers only the theme's scenes; rabbit race and karate are back afterwards.
