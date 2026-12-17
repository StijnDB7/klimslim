---
title: "Rekenen, Kind typt: automatisch nakijken"
type: feature
status: done
priority: normal
game: rekenen
added: 2026-12-17
---

## Why
The child had to press a green OK button after typing the answer (Notion KLIM-35).

## What
Check the answer as soon as it has as many digits as the right answer, after a short pause. No OK button.

## Done when
- [x] No OK button on the number pad
- [x] 1- and 2-digit answers are checked automatically

## Notes
- 2026-12-17: `auto()` in `flash.js` checks 350 ms after the last digit; backspace in that moment cancels it. Backspace takes the two freed cells.
