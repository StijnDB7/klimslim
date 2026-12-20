---
title: De Winkel opent traag
type: bug
status: todo
priority: normal
game: all
added: 2026-12-20
---

## Why
The parent noticed that opening the shop (tap on the wortels on home) feels slow on the phone.

## Steps
Home, tap the wortels: `winkel.html` opens. Device and network of the parent: not known yet (Android, Chrome).

## What
Find out where the time goes on a real phone, then cut it. Suspects, in order:
1. The shop loads every script of the site (about 240 KB uncompressed): the reward scenes `rabbit.js`, `fight.js` and `snowball.js` (56 KB), plus `uitdaging.js` and `jacht.js`, which only the fox hunt needs. Load `jacht.js`, `uitdaging.js` and `snowball.js` only when **Op vossenjacht!** is tapped.
2. `sw.js` is network first with no timeout (on purpose, see its header): on weak wifi or mobile data every file waits for the network before the saved copy is used, even when the page is already saved.
3. Cloudflare redirects `winkel.html` to `/winkel`: one extra round trip. Link to the address without `.html` from home.

## Done when
- The cause is measured on a phone (Chrome remote debugging or the Network tab), not guessed.
- The shop shows its shelf noticeably sooner on a slow connection, and the fox hunt still works from the shop.

## Notes
- 2026-12-20: measured on a laptop with Playwright (4x slower CPU): the shop is not slower than the other pages. Fast 4G (40 ms, 1.5 Mbit/s): load 390 ms, first paint 228 ms (Rekenen 569 / 248 ms). Slow 4G (150 ms, 200 kbit/s, no compression): load 1.95 s, first paint 1.0 s (Rekenen 2.4 s / 0.98 s). No long tasks and no script errors; the shelf is drawn at once. So the delay is the loading (many files, network first), not the shop's own code. Not measured on a real phone, and the test server did not compress files like Cloudflare does.
