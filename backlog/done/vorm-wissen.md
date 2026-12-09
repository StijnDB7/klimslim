---
title: Eén verkeerde cirkel of vakje wissen
type: feature
status: done
priority: high
game: verbinden
added: 2026-12-09
---

## Why
To remove one wrong circle now you can only use "Ongedaan" (removes the last one) or "Wis cirkels" (removes all). A circle drawn by hand cannot be tapped away; a guessed box can, so the two behave differently.

## What
One way for both: tap a circle or box to select it (it gets a highlight and a small × badge), tap × to remove it. Hand circles and guessed boxes behave the same. Keep "Ongedaan"; "Wis cirkels" asks first.

## Done when
- [x] Any single circle or box can be removed with two taps, without touching the others.
- [x] Drawing a new circle still works and does not select by accident (a tap selects, a drag draws).
- [x] Hand circles and guessed boxes are removed the same way.
- [x] Help text for Verbinden, Benoemen and Verbergen in `assets/help.js` updated.

## Notes
- 2026-12-09: A tap on a circle or a chosen box selects it (thicker line, red × badge on its top-right corner); a tap on the ×
  removes it, a tap elsewhere deselects. The smallest shape under the finger wins. A tap on a free guessed box still adds it, so boxes and
  hand circles are removed the same way. "Wis cirkels" asks first when there is more than one: the button turns into
  "Alles wissen? Tik nog eens" for 3 seconds. Help texts updated. Tested in Chromium: select, ×, tap elsewhere, boxes, double-tap clear.
