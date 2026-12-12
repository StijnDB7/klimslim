---
title: Foto bijsnijden na het kiezen
type: feature
status: done
priority: normal
game: verbinden
added: 2026-12-12
---

## Why
A worksheet photo often shows the table around it. Cropping keeps only the sheet: bigger on screen, better Raad, smaller saves and shares.

## What
Right after photos are chosen, each one opens in a crop screen (drag the corners or the frame; Klaar, Hele foto, Niet bijsnijden).
Later: a Bijsnijden button next to Foto weg. Marks move along; a mark that falls outside the cut-out is dropped.

## Done when
- [x] Crop screen after choosing photos, one after another ("Foto 1 van 2").
- [x] Bijsnijden button in setup; marks follow the crop.
- [x] The photo is replaced by the cut-out, so Bewaren and Delen keep only that.
- [x] Help steps and README mention it.

## Notes
- 2026-12-12: Built in `verbind.html` (`cropPhoto`, `cropAll`). The cut-out is a JPEG (quality .92, at most 3000 px). Applies to Verbinden, Benoemen and Verbergen.
