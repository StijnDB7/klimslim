---
title: "Weetjes: een leuk feitje na een juist antwoord in de kant-en-klare bladen"
type: feature
status: done
priority: high
game: all
added: 2026-12-13
---

## Why
A small fun fact after a right answer makes the ready-made sheets more fun for the parent to read aloud.

## What
`assets/weetjes.js` holds `window.WEETJES[sheet id][box number] = ['fact', ...]`. `weetje()` in `verbind.html` shows one fact at random
(preferring one not shown yet this round) in a floating card "Wist je dat?" at the top, after a right answer in Verbergen, Aanwijzen, Verbinden and Benoemen.

## Done when
- [x] Zonnestelsel in Verbergen: after opening Mars a card with a Mars fact appears and fades; a second round can show another fact.
- [x] Works in Aanwijzen (tijdlijn, wereldkaart) and Verbinden (wanneer); nothing changes on own photos or shared exercises.
- [x] `assets/weetjes.js` in `sw.js` FILES; AGENTS.md and README updated; `--ver` bumped.

## Notes
- 2026-12-13: built (inbox card KLIM-29), v51, by Sonnet. Facts for zonnestelsel, wereldkaart, tijdlijn and wanneer. Vlaggen has no facts yet (add them in `weetjes.js` by country if wanted; Vlaggen boxes are drawn per round, so the lookup would need the country code).
- The card fades after 6 seconds, on a tap, or at the next answer.
