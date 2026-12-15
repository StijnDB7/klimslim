---
title: Oud adres doorsturen naar huiswerkkonijn.com
type: chore
status: done
priority: normal
game: all
added: 2026-12-16
---

## Why
Iedereen moet op het nieuwe adres huiswerkkonijn.com uitkomen, ook wie nog het oude workers.dev-adres of een oud snelkoppelingsicoon gebruikt.

## What
- Bezoeken aan klimslim.stijndb7.workers.dev (alleen dat adres, niet de branch previews `<branch>-klimslim...`) doorsturen met een 301 naar hetzelfde pad op https://huiswerkkonijn.com, `#` en query blijven behouden (de browser houdt de `#` zelf mee).
- Het Worker-script draait nu alleen voor `/api/*`; voor een doorsturing op alle paden moet het ook vóór de bestanden draaien (bv. `run_worker_first` in `wrangler.jsonc`) en anders gewoon `env.ASSETS.fetch(request)` doen.
- `/api/` op het oude adres niet doorsturen (POST mag niet verloren gaan) of ook naar het nieuwe adres sturen met 308.

## Done when
- [x] huiswerkkonijn.com werkt (eerst controleren!).
- [x] Oud adres → nieuw adres, op elk pad; branch previews niet.
- [x] Delen werkt op het nieuwe adres.

## Notes
- 2026-12-16: pas doen als huiswerkkonijn.com echt online is; anders valt de site weg.
- 2026-12-16: gedaan. huiswerkkonijn.com werkt; de pagina's op het oude adres sturen door (301, zelfde pad, de # blijft). /api/ en branch previews niet. Bewaarde oefeningen en instellingen horen bij het adres: op het nieuwe adres begint alles leeg (de ouder vond dat goed).
