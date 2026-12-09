---
title: Benoemen - hele pagina springt bij volgende plaatje
type: bug
status: done
priority: high
game: benoemen
added: 2026-12-09
---

## Steps
- Benoemen on a phone (390×844), tap Juist.
- Seen: the reward and the Juist/Fout buttons jump up about 285 px and back, as if the page reloads.
- Expected: only the picture turns over.

## Notes
- 2026-12-09: The picture's turn animation used the class `flip`, the same name as the old reward switch button in `base.css`
  (`position:absolute`), so the picture left the layout during the turn. Renamed to `turn`; the `.flip` rule is now scoped to `.scene>.flip`.
  The picture box also keeps a fixed size and the next picture is decoded before it is shown. Measured: nothing moves any more.
