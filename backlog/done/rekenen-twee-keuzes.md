---
title: "Rekenen: Gemengd weg, alleen Splitsen en Tot N (Tot N gelijk verdeeld)"
type: feature
status: done
priority: high
game: rekenen
added: 2026-12-13
---

## Why
The three Oefen choices (Splitsen, Tot N, Gemengd) looked almost the same: with + and N = 8, Splitsen was 60% plain sums with 8 and 40% gaps,
Gemengd 40% / 30% / 31% other (mostly 6 and 7), and Tot 8 gave results 6 to 8 twice as often as 3 to 5. Every option felt like "x + y ≈ 8".

## What
- Oefen has two buttons: **Splitsen** (default, unchanged) and **Tot N**.
- Tot N picks the result (+) or start (−) evenly from 3 to N (2 to N when N is below 5). Still no 0, never 1 + 1 when N ≥ 5,
  about 3 in 10 a gap, not the same sum as one of the last few.
- Old settings, links and saved exercises with `mix: 'mix'` (or no `mix`) open as Splitsen (`norm()` in `flash.js`); Bewaard shows them as "splitsen".

## Done when
- [x] Settings show two buttons, Splitsen and Tot N, at least 44 px high on 390×844 (46 px).
- [x] Splitsen and Tot N clearly feel different in one round.
- [x] Old settings, links and saved exercises with Gemengd open as Splitsen.

## Notes
- 2026-12-13: built in `assets/flash.js`, `bewaard.html`, `assets/help.js` (inbox card KLIM-21). Simulation (the real `sum()`, + only, N = 8, 2000 rounds of 10):
  Tot 8 results 3..8 at 15–18% each (was 10–12% for 3..5, 22–23% for 6..8); Splitsen 100% about 8, 50% gaps after the first two cards.
  Headless Chromium at 390×844: stored `mix: 'mix'` opens with Splitsen selected, Tot 8 round played to the finish, no console errors.
