---
title: Foto-oefeningen delen met een korte link (versleuteld, Cloudflare)
type: feature
status: doing
priority: normal
game: all
added: 2026-12-09
---

## Why
Sharing an exercise with photos (Verbinden, Benoemen, Verbergen) is the painful part: the photo is too big to fit in a link
reliably. Parents want to send a short link by WhatsApp and have it open in KlimSlim, ready to play.

## What
- Hosting: Cloudflare Workers with static files (done on 2026-12-10, see Notes).
- **Delen** in the photo games: encrypt the exercise on the phone with a fresh random key (Web Crypto, AES-GCM),
  upload only the encrypted bytes to Workers KV through `worker/index.js`, get back an id.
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
- 2026-12-11: Built on branch `delen-online`: `worker/index.js` + `wrangler.jsonc` (KV namespace `klimslim-delen`, EU jurisdiction, 30-day expiry,
  4 MB max, 10 uploads a minute per address), `Share.upload`/`download`/`dialog` in `assets/share.js`, Delen in setup and play of `verbind.html`.
  KV instead of R2: built-in expiry and no payment card needed. Tested locally with `wrangler dev` in two browsers for all three games,
  passing an exercise on to a third browser, expired/cut/wrong-key links, and that the key never appears in a request. Still to do: two real phones over WhatsApp.
- 2026-12-11: merged into `main` together with offline support (sw.js, manifest). Still to do: two real phones over WhatsApp, then `done`.
