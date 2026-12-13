---
title: "Verbergen: volgende vakje willekeurig in plaats van op volgorde"
type: feature
status: done
priority: normal
game: verbergen
added: 2026-12-12
---

## Why
The covers came in reading order, so the child could guess from the position (the planets left to right).

## What
Each round gives every cover a random key (`rnd`); `hNext()` sorts by `later` (wrong ones last), then `rnd`. Photo by photo stays as it was.

## Done when
- [x] Starting Verbergen on the zonnestelsel example several times gives different orders.
- [x] A cover answered Fout still comes after the others on that photo.
- [x] Tapping another cover by hand still jumps to it.
- [x] `hOrder` removed (nothing else used it).

## Notes
- 2026-12-13: built in `verbind.html` (`startHide`, `hNext`, `hAdd` from Aanpassen) (inbox card KLIM-15). Four starts in headless Chromium showed four different first covers.
