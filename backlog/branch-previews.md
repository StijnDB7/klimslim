---
title: Voorbeelden van een branch bekijken voor publiceren
type: chore
status: idea
priority: low
game: all
added: 2026-12-09
---

## Why
The site serves `main` only, so a change can only be tried on a phone after it is public.

## What
A way to open a branch on a phone before merging, without a server and without a build step (principles 1 and 2).

## Done when
- A branch can be opened on a phone before it is merged.
- How to do it is written down in `AGENTS.md`.

## Notes
- 2026-12-09: Cloudflare Pages gives a preview link for every branch out of the box; planned together with `delen-online.md`.
- 2026-12-10: the repo is now also deployed on Cloudflare (workers.dev address, builds on every push). Next: turn on Preview URLs and check that a branch gets its own link.
- 2026-12-11: Preview URLs are turned on; the branch link has not been tried yet (`delen-online` was merged straight into `main`).
