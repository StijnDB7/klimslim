---
title: Aanduiden - duidelijk kiezen tussen Raad en Tekenen
type: feature
status: done
priority: high
game: verbinden
added: 2026-12-09
---

## Why
One finger both drew and tapped, so a swipe over the photo drew a circle by accident, and it was not clear what a touch would do.

## Done when
- [x] A switch above the photo: **Raad** (found boxes shown, tap to choose) and **Tekenen** (draw by hand).
- [x] In Raad a drag never draws; when zoomed in it moves the photo.
- [x] Tapping a chosen shape and its red × works in both.
- [x] Help text and README updated.

## Notes
- 2026-12-09: Raad is the default; boxes are searched as soon as a photo is shown (`guessFor`). The "Raad de vakjes" button is gone.
  The photo is at most `100svh - 330px` tall so Start stays reachable on small phones.
