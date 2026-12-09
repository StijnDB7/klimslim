---
title: Seizoensthema's voor de beloning (kerst, zomer, ...)
type: idea
status: idea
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
- The theme picker works by date and can be forced for testing (e.g. `?thema=kerst`).
- A first theme (kerst: snow + hat) works in both scenes (hill and rabbit).
- Overlay animation stops under `prefers-reduced-motion`.
- Checked on a narrow phone, a tablet and in dark mode.
- AGENTS.md section 9 ("A new reward scene") mentions that a scene should support the theme accessories.

## Notes
- 2026-12-09: Estimate: setting up the theme system takes about one session, and each theme after that about 30–60 min.
  Accessories cost one placement per scene, so with many scenes, prefer shared overlays over per-character extras.
  Does not break any principle (nothing loaded from elsewhere, no build step).
