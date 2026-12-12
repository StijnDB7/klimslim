---
title: Rekenen, kleinste uitkomst naast de grootste
type: feature
status: done
priority: normal
game: rekenen
added: 2026-12-12
---

## Why
A child practising sums around 7 should not get easy sums like 1 + 1.

## What
A "van … tot …" setting for the answer of + and − sums, instead of only the largest number.

## Done when
- [x] The settings sheet has "Uitkomst (+ en −) van … tot …" with a short example line.
- [x] + and − answers always fall between the two numbers; − never goes below zero and its first number stays at most the largest.
- [x] The lowest answer starts at 0, so existing settings play as before.
- [x] A lowest answer above the largest one blocks Klaar with a short message.
- [x] Kept on the device like the other settings, and sent along with Delen.

## Notes
- 2026-12-12: Done (Notion inbox KLIM-5). `min` in `DEF`/`norm`/`shareable` in `assets/flash.js`; `sum()` now picks the answer first (evenly between min and max), then splits it.
  × and ÷ are not affected: the largest-number setting never applied to tables either (they always go 1 to 10).
  Score line shows "+ − van 7 tot 10" when the lowest answer is above 0. Older versions that open a shared link ignore `min`.
