---
title: Weetjes uitzetten
type: feature
status: done
priority: normal
game: all
added: 2026-12-14
---

## Why
The "Wist je dat?" cards are fun, but sometimes they get in the way. A parent must be able to switch them off.

## What
- A lamp button in the top bar of ready-made sheets that have facts: tap to switch facts off or on (crossed-out lamp when off).
- "Zet uit" on the fact card itself.
- The choice is kept on the device (`localStorage['klimslim-weetjes'] = 'uit'`), for every sheet.
- Own photos and shared exercises have no facts and no lamp.

## Done when
- [x] "Zet uit" hides the card and no more facts appear, also after a reload.
- [x] The lamp turns them on again.
- [x] No lamp on own photos.

## Notes
- 2026-12-14: built and tested in Chrome at 390×844 (Planeten).
