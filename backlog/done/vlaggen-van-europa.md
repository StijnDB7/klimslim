---
title: Vlaggen van Europa (Aanwijzen op een kaart van Europa)
type: feature
status: done
priority: normal
game: vlaggen
added: 2026-12-13
---

## Why
A flags game that works for children who cannot read yet: a flag at the top, the child taps the country on a map. It also teaches where things are.

## What
A Demir sheet `vlaggen` (Aanwijzen, `EXAMPLES.vlaggen` with `json`): a map of Europe drawn by `voorbeelden/bron/vlaggen.py` from
Natural Earth 110m outlines (public domain), 36 countries to tap (`voorbeelden/vlaggen.json`, a country with islands has extra rings, `more`),
and 36 flags we drew ourselves as simple SVGs (`voorbeelden/vlaggen/<code>.svg`) as the clue. No covers: the countries are the targets.
Rounds of 5 (Rondes van N); the countries outside the round are veiled. Right: the country shows its flag. Wrong: it shakes red.
Toon: it lights up for a moment. A tap next to a small country of this round still counts (nearest one within 30 px).
Left out for now: Luxembourg, Liechtenstein, Monaco, Andorra, San Marino, Malta, Vatican City, Iceland, Kosovo, Turkey and Cyprus.

## Done when
- [x] Home → the Vlaggen tile opens straight into play; a flag shows, the right country is right, 5 per round, then other flags.
- [x] Every country can be tapped at 390×844 (tested all 36 over 8 rounds, also zoomed in).
- [x] Dark mode, reduced motion, no console errors.

## Notes
- 2026-12-13: built from the Notion card (v48). The Natural Earth files could not be downloaded in that session, so the outlines came from
  `wereldkaart.svg` (the same ne_110m data, projection undone). With ne_50m the borders would be finer: rerun `vlaggen.py` on it.
- Idea: a first sheet "België en de buren" for the youngest; the map is small on a phone (zoom helps), a taller view for this sheet could help too.
