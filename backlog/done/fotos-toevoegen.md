---
title: Meer foto's toevoegen tijdens het aanduiden
type: feature
status: done
priority: high
game: verbinden
added: 2026-12-09
---

## Why
A worksheet often spans two pages, or one photo is blurry. Now you can pick several photos only at the very start (one file dialog); adding one later is not obvious.

## What
In setup (Verbinden, Benoemen, Verbergen): a clear "+ Foto" tile at the end of the thumbnail row that adds one or more photos (camera or gallery) to the ones already there, keeping all circles. Removing a single photo stays possible.

## Done when
- [x] Photos can be added at any time during setup; existing circles stay.
- [x] Works with the camera on a phone and with picking several from the gallery.
- [x] Saved exercises (`Saves`) and sharing keep working with the extra photos.
- [x] Checked at 360×640 and 844×390.

## Notes
- 2026-12-09: The thumbnail row in setup now ends with two tiles: **Camera** (`capture="environment"`, hidden on computers
  with a mouse) and **Foto's** (gallery, several at once). New photos are added to the ones already there; circles stay. "Foto weg" still
  removes one photo. Saving and sharing use the photo list as before, so extra photos just come along.
  Checked in Chromium at 390×844, 360×640 and 844×390 (dark): adding a second photo keeps the circles on the first.
