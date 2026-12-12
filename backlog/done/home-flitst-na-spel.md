---
title: Home flitst en verspringt bij terug uit een spel
type: bug
status: done
priority: high
game: all
added: 2026-12-12
---

## Why
Going back to home from a game felt chunky on a phone: home flashed white and jumped while it was built again.

## Steps
- Phone, browser or installed app.
- Open a game from home, tap the back arrow (Terug).
- What happened: a blank page, then home appears and resizes as fonts and the reward scene load.
- What should happen: home is simply there again, the scene where it was.

## Cause
The back arrow is a plain link to `./`, so every return loaded home from scratch.

## What
- Terug goes back in history when the page was opened from home (the browser shows the page it kept). Opened directly, for example from a shared link, it still loads home. In `help.js` and `saves.js`.
- Home refreshes the Bewaard count when it comes back from that kept copy (`pageshow`).
- Pages crossfade (`@view-transition`), not with reduced motion.
- Every page preloads the Fredoka font.
- The scene box on home has its size before the scripts run (`class="scene"`).

## Done when
- [x] Back from every game shows the kept home page (`pageshow` with `persisted`).
- [x] A game opened directly still loads home on Terug.
- [ ] Checked on a real phone.

## Notes
- 2026-12-12: fixed as above (v22). Fix proposed in the Notion inbox (KLIM-9).
