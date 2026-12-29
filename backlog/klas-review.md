---
title: Class version (/klas) on top of the current code, architecture review
type: chore
status: review
priority: high
game: all
added: 2026-12-29
---

## Why
A version for school classes is being considered at `/klas`: the third kindergarten class (age 5) together on the digital board, the first grade
(age 6) each child alone, one pot of wortels for the class. Question: can it sit on the current code without copying games?
Read-only review of v122; nothing in the games was changed. Builds on `code-review-2026-12.md`.

## Answer
**Yes, no game has to be copied.** A trial stylesheet of about 30 lines, injected from outside the repo, gave seven games (Letters, Rekenen, Tel en verbind, Verbinden,
Verbergen, Aanwijzen, Benoemen) a full-screen board layout at 1920x1080 and 1280x720, without scrolling and without touching their scripts.
Four of them were played to the finish that way, and the wortels were paid.

**Biggest risk: mixing with a family on the same browser.** `/klas` is the same origin, so the path separates nothing: players, settings, shop and saved
exercises all have one fixed storage name. That must be solved first.

**The first grade is a second project.** Letters and Woorden cannot check an answer, and wortels earned on separate tablets cannot reach one class pot without a server.
So build the kindergarten board first.

## Findings
Size: S = hours, M = a day or so, L = several days.

| # | File | Problem | Size | Label |
|---|---|---|---|---|
| 1 | `assets/wortels.js:48`, `assets/instel.js:22`, `assets/winkel.js:20`, `assets/saves.js:13` | Four fixed storage names, shared with the family. Every finished round is also logged in the shared history (`Round.end` → `Saves.addPlay`). | M | blocks klas |
| 2 | `assets/help.js:430`, `:467-476` | A game does not know it was opened from the class, and Terug always goes to the family home. The address alone cannot carry it: `flash.js:488` and `:504` drop the query. | M | blocks klas |
| 3 | `sw.js` `answer()` | A page outside `FILES` comes fresh from the network, but its scripts from the old saved set. Tested: on the first visit after a release the new page ran with the old `wortels.js`, so it would write into the family's pot. The class page must check that the class storage is really on, and otherwise wait or reload. | S | blocks klas |
| 4 | `assets/base.css:34`, `assets/flash.css:2`, `verbind.html:54-153` | Everything is a 520px column. On 1920x1080 it uses 27% of the width and a letter is 144px type; 18px hints and 13px names cannot be read from the back. | M | blocks klas |
| 5 | `assets/wortels.js:142` | No function to set the number of wortels, only `earn`, `spend` and `refund`. | S | blocks klas |
| 6 | `assets/flash.js:266-283`, `:491` | Letters, Woorden, Kleuren and Tellen only know Juist/Fout from an adult. Blocks the first grade only. | L | blocks klas |
| 7 | `assets/wortels.js`, `worker/index.js` | The pot is per browser; the server only stores locked exercises. Tablets cannot add to the board's pot. Blocks the first grade only. | L | blocks klas |
| 8 | `assets/flash.js:515`, `:507` | A saved or shared flash exercise opens the settings first, on the board in front of the class. `?letters=b,d` (`:519-525`) already starts at once. | S | along the way |
| 9 | `telverbind.html`, `assets/saves.js` | Tel en verbind has no Bewaren, so it cannot be a preset yet. | S | along the way |
| 10 | `assets/winkel-data.js`, `winkel.html:175`, `:267` | The shelf and the words are for a family ("Knuffel van papa", "familiepot"). Aanpassen can change the shelf, not the words. | S | along the way |
| 11 | `verbind.html:803`, `:1411` | Benoemen and the clue of Aanwijzen use a cut-out of at most 520px (480px when shared): soft when shown 800px high. | S | along the way |
| 12 | `verbind.html:1149` | The markers of Aanwijzen are 34px whatever the screen: tiny on a board, and at 1280x720 today they cover a sheet that is only 190px high. | S | along the way |
| 13 | `tests/sw.test.js` | Demands that every page, script and style is in `FILES`. Needs a short list of class files that stay out. | S | along the way |
| 14 | `manifest.json:10` | `"orientation": "portrait"`: an installed app may refuse landscape. The class page needs its own manifest or none. | S | along the way |
| 15 | `assets/share.js`, `worker/index.js:13` | Delen: 20 uploads a day, 3 uploads and 60 opened links a minute per address. Three classes opening a link in the same minute behind one school address go over it. | S | along the way |
| 16 | `assets/base.css:6-19` | All colours use `light-dark()` (Chrome 123, Safari 17.5, both 2024). An older board or iPad shows no proper colours. Not tested on real school hardware. | S | along the way |
| 17 | `verbind.html:213` | Only `image/*`, no PDF. Canva exports PNG and JPG, so this is enough. | L | leave |
| 18 | `assets/wortels.js:48` | At most 20 players. Does not matter when presets are saved exercises (question 3). | S | leave |
| 19 | `assets/uitdaging.js`, `assets/jacht.js` | The Uitdaging and the fox hunt are made for one child and a phone. The class plays one exercise after the other, so they are not needed. | L | leave |

### The big screen today
Seen at 1920x1080 and 1280x720 (home, Letters, Woorden, Tellen, Rekenen, Tel en verbind, four photo sheets, Winkel and more). Nothing is stretched or blurry now; it is small.
- Too small from the back: nearly all text except the letter, number or sum itself. Also the shelf of the Winkel, the words on a worksheet and the wortels counter.
- Scrolling at 1080: home (2326px long), Verbinden (1196), Aanwijzen (1142). At 720 also Landen (869).
- **Also hurts a tablet at home:** at 768x1024 the same column leaves a third of the width empty, and Verbinden (1140) and Aanwijzen (1117) push the buttons
  under the photo off the screen. On a tablet held sideways the photo gets even smaller. A wider photo there helps families too.

## The seven questions

### 1. Which games can get a second layout without touching their logic?
| Game | Second layout | Why |
|---|---|---|
| Letters, Woorden, Kleuren, Tellen, Rekenen | easy | One engine; the card follows `--h`, the text is measured (`size()` in `flash.js`). Tried with Letters and Rekenen |
| Tel en verbind | easy | Lines are measured from the tiles. Dragging tried with a mouse |
| Benoemen, Verbergen, Verbinden with lines | easy, plus finding 11 | The canvas follows its box (`hFit`). Tried |
| Aanwijzen | some work | Works, but the marker size is in the script (finding 12) |
| Winkel | some work | Own column and text sizes, the texts too |
| Landen, Planeten | some work | The map takes the full width and its own height, so it must be limited by height; dots and names in px. Not tried |
| Gekke zinnen, Hoe lang geleden?, Pi | some work | Own styles in px. Not tried, and not in the class plan |
| Uitdaging, fox hunt, Ontelbaar | hard | Several screens or their own moving picture |

Board mode as an explicit choice is right: a laptop at home is wide too. A portrait sheet still leaves half of a wide board empty, so tell teachers to make landscape sheets.

### 2. Who judges?
- **An adult:** Letters, Woorden, Kleuren, Tellen (`walk()`, `fall()` in `flash.js`), Benoemen and Verbergen (`#yes`, `#no`, `verbind.html:887-912`), and old Verbinden exercises without lines.
- **The game itself:** Rekenen (`answer()`), Tel en verbind (`join()`), Verbinden with lines (`lTap()`), Aanwijzen (`pTap()`), Landen, Planeten, Pi, Hoe lang geleden?, Gekke zinnen (but an adult reads the sentence aloud).

So a first grader alone can do Rekenen and a worksheet with Verbinden or Aanwijzen today. **Letters and Woorden, half of the plan, have nothing for a child alone.**
On the board this is no problem: the teacher taps Juist or Fout.

### 3. Player as preset?
It works: with Samen every player pays into one sum, and deleting one keeps its wortels. But it is not the best fit:
- A player holds settings for *all* games and does not say *which* game to start. "Letters van de week" needs both.
- A preset without own settings silently reads the shared ones (`Instel.get`, `instel.js:52`), which can be the family's.
- "Set the wortels to 120" has no clear meaning when the number is spread over players.

**A saved exercise (Bewaard) is already a preset:** `{id, name, kind, cfg}` or a worksheet with its marks, opened with `?bewaard=<id>`, and it leaves own settings alone.
With no players at all the wortels go to `loose`, which is then simply the class pot (tested: a saved Letters exercise paid 10 into it, and the shop can spend it).
So: presets = saved exercises, pot = `loose`, no players in the class. The teacher sees the same thing.

To keep it apart: one class flag, read by the four modules of finding 1, which then use their own names (`klimslim-klas-*`). Never read the family's as a start.
Suggested: `sessionStorage`, set by `/klas` and cleared by home, as `klimslim-thema` already does; it survives Terug and redirects. A new tab starts without it, so links for pupils must
carry the flag themselves. The records and the reward scene (`klimslim-woorden-record`, `beloning`) stay per device.

### 4. One shape for exercises?
Far apart, for a good reason. `flash-cfg.js` is one flat object of choices (letters, sums, a list of words); the photo games are places on a picture, in three notations:
`EXAMPLES` (`[type, x, y, w, h]`), Delen (whole numbers 0 to 1000) and Bewaard (points 0 to 1, with photos).
Do not merge them. The common envelope exists: a record in `Saves` with a `kind`.

Text games made by a teacher's AI fit neither: the word list has no answers, and a photo game needs a picture. The nearest is Vlaggen: `Bladen.flags()` draws a sheet from pairs
and `flagSheet()` plays it as Verbinden. The same with pairs of text gives a self-checking game with little new code. It needs a new `kind`, a strict `norm`, and only `textContent` or canvas text.
Start with pairs only.

### 5. Storage on a shared school computer?
- Everything belongs to the browser profile. Two classes with the same login share one pot and one list; a teacher with another login sees nothing.
- A guest or kiosk profile that is wiped at logout loses everything each time. Safari can also delete the data of a site that was not visited for a while (seven days of use;
  an app on the home screen is the exception). `persist()` (`saves.js:29`) asks the browser to keep it, but may be refused.
- Lost on clearing: the wortels (can be typed again), the shelf, what was bought but not yet given, all presets, and all marks on worksheets. The last two are the real loss.
  Without backup codes the only copy is a Delen link, for 30 days. Say so on the page.
- Nothing stops a child from changing the number or the shelf on an open board.

### 6. Weight and address?
- **Address:** make it `klas.html` in the root, like `over.html`: Cloudflare already serves those without `.html`. `run_worker_first` is only `/api/*`, so no Worker runs, and `sw.js` in the root covers it.
  A folder `klas/` would break the relative links (`assets/…`, `./`, `sw.js`).
- **Phones at home:** every device downloads all of `FILES` (82 files, 1.5 MB, about 0.65 MB compressed) at each version. So `klas.html`, `klas.js` and `klas.css` stay *out* of it.
  Then they are network first and still open offline after a visit (tested). Only the few lines of the class flag in shared scripts reach phones.
- The games load `klas.css` only when the class flag is on, from one place (`reward.js` is the first script of every game).
- Price: finding 3. A board also downloads the whole site once.

### 7. Which rules in AGENTS.md change?
| Line | Now | Should say |
|---|---|---|
| 6 | "played on a parent's phone or tablet" | Add: and, at `/klas`, on a class's digital board |
| 20 | Nothing leaves the device | Stays. A pot shared by several devices would break it: only by a decision |
| 25 | "The parent judges" | The adult judges (parent or teacher). A game offered to a child alone must check itself |
| 27 | "Phone first, one hand" | Stays for home. The class board is the one other layout |
| 34 | "Nothing about schools here" (home) | Stays; `/klas` is linked from `over.html` only |
| 108 | "one column (max 520px), on every screen. Landscape is not supported" | At home. Board mode is a second layout, chosen, never by screen width, and only in `klas.css` |
| 130 | "A new page or asset also goes in `FILES`" | Except the class files, listed in `tests/sw.test.js` |
| 134 | Back link `./` | In the class it goes to `/klas` (built in `Help.bar`) |
| 156, 166 | Wortels in `klimslim-spelers`, settings per player | Add: the class has its own storage; no players, presets are saved exercises |
| 213 | Check phone, tablet, dark mode, reduced motion | Add 1920x1080 and 1280x720 in board mode |

No rule about "no build step", kindness or Delen is broken.

## Smallest useful order of work
1. Open the site on one real school board (finding 16), and take the decisions below.
2. Class flag, separate storage, Terug to `/klas`, the guard of finding 3, with a node test that family and class never touch each other (1, 2, 3, 13).
3. `klas.html`: the pot with "type a new number", the list of presets, start at once, a link to the shop (5, 8).
4. `klas.css` for the flash cards, Tel en verbind and the photo games (4, 11, 12). **Now a kindergarten class can use it: try it there before going on.**
5. The shop in class words and on the board (10); Bewaren for Tel en verbind (9).
6. First grade: Rekenen, Verbinden and Aanwijzen, opened by plain links such as `?letters=b,d`, extended to other games: no upload, no limit, no end date (15).
7. Later: pasted pairs of text, drawn as a Verbinden sheet.

## Decisions needed
1. Presets as saved exercises instead of players?
2. First grade: how do tablets add to the class pot? The teacher types it, no wortels on tablets, or a server (breaks principle 1).
3. First grade: Letters and Woorden alone: leave them out, let children judge themselves or in pairs, or a new way to answer?
4. One class per browser profile: good enough?
5. Does the history of rounds (without names) stay in the class, or is nothing logged?

## Done when
- [x] The seven questions are answered and checked against the code.
- [ ] The decisions above are taken and the follow-up cards adjusted.

## Notes
- 2026-12-29: screens checked with Playwright in Chromium at 1920x1080, 1280x720 and 768x1024 (Christmas theme on). The trial stylesheet, the release test of the service worker
  and the pot test were done outside the repo. Not tested: a real board or its touch, an old browser, Safari, a real Canva sheet. What is said about Safari and browser versions comes from general knowledge.
