---
title: "Rekenen: meer variatie (Splitsen / Tot N / Gemengd)"
type: feature
status: done
priority: high
game: rekenen
added: 2026-12-12
---

## Why
With "Sommen met 7" almost every card was "? + ? = 7". More gaps, or simply every sum up to 7, were wanted, without many new settings.

## What
One extra choice under "Sommen met": **Oefen: Splitsen | Tot N | Gemengd** (default Gemengd), stored as `mix`.

## Done when
- [x] Splitsen with 7: every card is about 7, about half have a gap (also the splitshuis 7 = 3 + □), the first two cards are plain.
- [x] Tot 7: sums like 2 + 3, 6 − 4, a gap in about 3 of 10; mostly results 5 to 7; no 0, no 1 + 1 (N ≥ 5).
- [x] Gemengd: about 35% plain with 7, 25% gap with 7, 40% Tot 7 without 7 itself (replaces the old "N−1 or N−2" review).
- [x] Old settings, links and saved exercises without `mix` open as Gemengd (`norm()`); `mix` is shared (`shareable()`).
- [x] Score line: "+ − · met 7 · gemengd" / "· splitsen" / "+ − · tot 7".
- [x] Three buttons 46 px high on one line at 390×844; the grey example line follows the choice.

## Notes
- 2026-12-13: built in `assets/flash.js` (`gapN`, `totSum`, `sum`, sheet) and the help text (inbox card KLIM-17). Simulated 200 rounds of 8 cards per mode in Node: gap share 38% (Splitsen), 24% (Tot), no 0, no 1 + 1 at N = 7. Small sets (tot 3) at least never repeat the last card.
