---
title: Landen, fijnere kaart en meer rondjes in Midden-Europa en de Balkan
type: idea
status: idea
priority: low
game: landen
added: 2026-12-20
---

## Why
On a phone the map of Europe is about 350 px wide. From level 3 on, small neighbours (Tsjechië, Oostenrijk, Kroatië, the
Balkan countries, the Baltic states) cannot all have their own dot at once: `kaart.js` then leaves the neighbours out of that
question, so "Waar ligt Kosovo?" never shows Servië or Albanië as another choice. The outlines are the coarse Natural Earth 110m ones.

## What
- Redraw the maps with Natural Earth 50m (finer borders): run `voorbeelden/bron/landen.py` on it (needs the GeoJSON, not in the repo).
- Maybe a zoomed map of the Balkan / Midden-Europa for level 4, so neighbours can be asked together.

## Done when
- Level 4 questions about the Balkan show at least 4 dots on a 390 px phone.

## Notes
- 2026-12-20: Landen built (KLIM-45). `landen.py` prints, per level, the pairs of countries that are never shown together:
  0 at levels 1 and 2, 6 at level 3 (Tsjechië, Oostenrijk, Kroatië with their neighbours), 74 at level 4.
