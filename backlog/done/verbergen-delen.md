---
title: Verbergen delen via een link of bestand
type: feature
status: done
priority: normal
game: verbergen
added: 2026-12-09
---

## Why
Verbinden and Benoemen can be shared, Verbergen cannot. A parent who prepared a worksheet cannot send it to the other parent or grandparent.

## What
Share a Verbergen exercise like the other photo games (game contract rule 5). Unlike those, Verbergen needs the whole photo with the hidden parts marked, not only cut-outs.

## Done when
- The Share button works in Verbergen mode and the link or `.klimslim` file opens straight into Verbergen.
- The photo is shrunk and softened until `Share.linkLen(bytes) <= Share.LINK_SAFE`; otherwise only the file option is offered.
- Old links still open.
- "Verbergen (hide) cannot be shared yet" is removed from Known gaps in `AGENTS.md`.

## Notes
- 2026-12-09: Delen works in Verbergen. Meta `{a:'verbind', k:'hide', s:[[photo, [x,y,...]]]}` with points as whole numbers
  0..1000, thinned to about 0.6 % apart; only photos with hidden parts are sent, shrunk (1400 px down to 600 px) and softened.
  If even the smallest does not fit `LINK_SAFE`, the sheet offers only the file (new `Share.dialog(bytes, name, {fileOnly:true})`).
  Receiving checks every index and number. "Gedeelde oefening openen" now also shows in Verbergen. The format version is unchanged
  (a new meta field used only with `k:'hide'`), so old links still open. Tested: a 2-circle sheet made a 7.7 kB link that opened in play mode;
  a link with a bad photo index is refused.
