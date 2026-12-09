---
title: Inzoomen op de foto bij het aanduiden
type: feature
status: done
priority: normal
game: verbinden
added: 2026-12-09
---

## Why
On a phone a whole worksheet is small; circling small pictures or words precisely is hard.

## What
Zoom the photo in setup: pinch with two fingers on a phone, buttons (+ / −) as well, mouse wheel on a computer. While zoomed, one finger still draws; two fingers pan. Circles are stored in photo coordinates, so they stay right at any zoom.

## Done when
- [x] Pinch zoom and two-finger pan work on a phone; one finger still draws.
- [x] + / − buttons and a "hele foto" reset.
- [x] Circles and guessed boxes line up at every zoom level.
- [ ] Optional: the same zoom while playing Verbergen.

## Notes
- 2026-12-09: The photo moves under a fixed canvas (CSS transform on `#img`), so circles are drawn through one view mapping and
  stay sharp and in place at any zoom (1× to 6×). Two fingers pinch and pan (the last finger to lift does not draw); + / − buttons and
  "Hele foto" sit in the photo's corner; the mouse wheel zooms around the pointer. Tap and minimum circle sizes are measured on the
  screen, so small things can be circled when zoomed in. The zoom resets when switching photos.
  Not done: zoom while playing Verbergen (optional item); add a new backlog item if it is wanted.
