---
title: Foto-oefeningen delen met een korte link (versleuteld, Cloudflare)
type: feature
status: idea
priority: normal
game: all
added: 2026-12-09
---

## Why
Sharing an exercise with photos (Verbinden, Benoemen, Verbergen) is the painful part: the photo is too big to fit in a link
reliably. Parents want to send a short link by WhatsApp and have it open in KlimSlim, ready to play.

## What
- Move hosting from GitHub Pages to Cloudflare Pages (connected to the same GitHub repo, deploys on push, no build step).
- **Delen** in the photo games: encrypt the exercise on the phone with a fresh random key (Web Crypto, AES-GCM),
  upload only the encrypted bytes to Cloudflare R2 through a small Pages Function (`functions/`), get back an id.
  The link is `…/verbind.html#d=<id>.<key>`: the key sits after `#`, so it never reaches the server.
- Opening: fetch the bytes by id, decrypt with the key, run them through `Share.unpack` and the usual strict checks.
  Play without overwriting the device's own saves (contract §5).
- Uploads expire automatically (e.g. 30 days), have a size limit, and the server only stores and returns opaque bytes.
- Old `#h=` links keep working.

## Done when
- A photo exercise shared from one phone opens on another phone from a WhatsApp link, in play mode.
- The server never sees a readable photo (only ciphertext; no key in any request).
- Uploads over the size limit are refused; old uploads disappear on their own.
- No accounts, no cookies, no analytics for parents.
- AGENTS.md principles 1 and 5 and contract §5 describe the new rule; README.md updated.

## Notes
- 2026-12-09: Leaning towards this (user, to pick up on 2026-12-10): sharing is something a parent chooses to do, so an encrypted upload is fine.
  Still no accounts, no cookies, no tracking; everything else stays on the phone. Principle 1 gets reworded accordingly.
- 2026-12-09: Links in the hash alone were rejected for photos: a shrunk worksheet still makes a link tens of kB long, which some apps break.
- 2026-12-09: Moving to Cloudflare Pages also gives preview links per branch (see `branch-previews.md`). Needs a Cloudflare account,
  which the user has (cf CLI logged in). The site URL changes; GitHub Pages can stay on for old links or redirect.
- 2026-12-09: No own domain: use the free Cloudflare address, `klimslim.pages.dev` (or the nearest free name if that one is taken).
- 2026-12-10: hosting moved: the site runs on Cloudflare Workers (static files, deploys on push) and GitHub Pages is switched off. Old github.io links no longer open.
