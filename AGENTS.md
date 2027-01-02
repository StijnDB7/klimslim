# Huiswerk Konijn: notes for agents

(The project was called KlimSlim before December 2026: the repo, the workers.dev address and the internal storage names
`klimslim-*` / IndexedDB `klimslim` keep that old name on purpose, so nobody loses saved exercises or settings. Never rename them.)

Small homework games for young children (about 3 to 8), played on a parent's phone or tablet.
The child answers out loud; the parent taps **Juist** or **Fout**; a little reward scene moves forward or back.
Live on Cloudflare Workers at **https://huiswerkkonijn.com** (custom domain, set in `wrangler.jsonc`; the old klimslim.stijndb7.workers.dev address is switched off with `workers_dev: false`; only `/api/*` runs the Worker, `run_worker_first`), connected to the GitHub repo StijnDB7/klimslim, branch `main`; GitHub Pages is switched off.
Use huiswerkkonijn.com for every absolute link (e.g. `og:image` in `over.html`).
Pushing to `main` publishes to the public site. Push when the work is clear and checked; ask the user first only when in doubt
(see "When to push" under Backlog).
Every page shows a small version in the bottom right corner (`--ver` at the end of `assets/base.css`).
Bump it in every commit: `v<commit count including this commit> · <dd-mm-yyyy>` (count = `git rev-list --count HEAD` + 1; in a shallow clone: the last `--ver` + 1).
`sw.js` uses it to see that there is a new version: without a new `--ver`, phones keep the old files for up to a day. While testing a push, the new version shows on the second page load.

The user interface is in Dutch (Flemish: dates use `nl-BE`). Code, comments and this file are in English.

## Principles (do not break these)

1. **Nothing leaves the device, unless the parent shares it.** No accounts, no cookies, no analytics, no CDN, no fonts or scripts from elsewhere.
   Photos stay in memory or in IndexedDB. The one exception is **Delen**, which a parent chooses: the exercise is encrypted on the phone
   and only the locked bytes are uploaded (kept 30 days); the key stays in the link after the `#` and never reaches the server (contract §5).
2. **No build step.** Plain HTML, CSS and JavaScript files, served as they are. No npm, no frameworks, no bundler.
   The only server code is `worker/index.js`, plain JavaScript that Cloudflare runs for `/api/*`.
3. **The parent judges.** Games do not need to check answers themselves: the child says the answer, the parent taps Juist or Fout.
   (A game may check answers itself if it is natural, but Juist/Fout from the parent is the default.)
4. **Phone first, one hand, a child next to you.** Big buttons, short Dutch sentences, no reading needed from the child except the exercise itself.
5. **Calm and kind.** A wrong answer is a small setback (one step back), never a loss. Every round can be finished.

## Files

| File | What it is |
|---|---|
| `index.html` | Home: the page is a landscape (sky with the logo, the player and wortels (`Spelers.badge({pick:true, shop})`: the name chooses who plays, the wortels open the Winkel) and the "?", reward scene (tap it to switch rabbit race / karate; in the Christmas period only its own 2 scenes, snowball fight / Christmas race), meadow with the age switch ('Tot 4 jaar' or '5 en ouder', `klimslim-leeftijd`, default 5; `?leeftijd=3` opens the 3–4 view) and one wooden sign per game built from `help.js`, sandy path with Bewaard, a short plain text about the site with links to the topic pages (`.info`, in the HTML itself so it can be read without JavaScript; its facts are also in the JSON-LD in the head: change both together), with the short video (`.film`: its poster loads when it comes into view, the video only after a tap on play) and the footer. The `h1` is the logo; two `.vh` parts make its text read "Lezen, rekenen en landen. Spelend leren met Huiswerk Konijn". Nothing about schools here). |
| `letters.html`, `woorden.html`, `rekenen.html`, `kleuren.html`, `tellen.html` | Flash-card games. Tiny pages; all logic in `assets/flash.js`, chosen by `<body data-game="letters\|words\|math\|colors\|count">`. Kleuren and Tellen (name a number, count things) are for 3–4. `letters.html?leeftijd=3` is Letters with its own settings (`klimslim-letters-klein`), apart from the shared letter set |
| `telverbind.html` | Tel en verbind, for 3–4: count the things and draw a line to the number. Checks itself; a wrong line only shakes, the rabbit never steps back |
| `verbind.html` | Photo games on a worksheet photo: Verbinden (connect: mark the things, draw lines between them, `links`; the child taps two things on the photo and the game checks itself. While marking, the zoom buttons sit beside the tip under the photo (never over it) and Bijsnijden, Foto weg, Bewaren and Delen wait behind **Meer**, so the photo gets the room (a wide photo is still limited by the screen width). In the marking step a selected box or circle has handles (corners and edges) to resize it and can be dragged to move it; only its `pts` change (its found box `cand` stays), and Ongedaan takes the last resize or move back first. Old exercises with two groups and no `links` keep the old two-gallery mode), Benoemen (name, `?m=name`), Verbergen (hide, `?m=hide`), Aanwijzen (point, `?m=point`: the same boxes as Verbergen, the game checks itself). A ready-made sheet (`?voorbeeld=`) opens straight into play without the editor's marks (`ready`). Verbinden and Aanwijzen play rounds of N answers (`pickRound`, N per player in `klimslim-verbind`). The Wereldkaart (`?voorbeeld=wereldkaart`, any `&m=`) is Aanwijzen on a map instead of a photo: `startMap` with `assets/kaart.js`. The example sheets themselves are in `assets/bladen.js` |
| `landen.html` | Landen (a sign in the Demir section, plays with the device's own reward scene): "Waar ligt Spanje?" on a map with `assets/kaart.js`, the pointing of the Wereldkaart, in 5 levels (`klimslim-landen` = `{niveau, steps}`, the game never changes the level itself). Three maps drawn by `voorbeelden/bron/landen.py`: `voorbeelden/landen-west.svg` (level 1), `landen-europa.svg` (levels 2–4 and the review at 5), `landen-wereld.svg` (level 5); each place has `lv`, the level that brings it in. About 3 in 5 questions from the level's new countries, the rest review; the other dots from the same level or lower, at most 6 at level 1 and 8 above. A tap on the edge of another dot that lies over the right country counts as right (`under` in `kaart.js`). No Delen or Bewaren (only a level to set) |
| `planeten.html` | Planeten (a sign in the Demir section, always the scene `demir`): "Waar is Saturnus?", the pointing of Landen in space, in 4 levels (`klimslim-planeten` = `{niveau, steps}`; chosen at the gear only, the page opens straight into a round). Three pictures drawn by `voorbeelden/bron/planeten.py`: `voorbeelden/ruimte-zon.svg` (levels 1 and 2), `ruimte-aarde.svg` (3: satellites), `ruimte-ver.svg` (4); each thing has `lv`, and nearly all have `r` (an open ring around the thing instead of a dot on it). A review question plays in its own earlier picture. All three are 1000 x 970, so nothing jumps. Like Pi it does not load `fight.js`, `snowball.js`. The script stops when the order (from the sun, above the earth) or a tap area is wrong. Old links `verbind.html?voorbeeld=planeten` are sent here by the first script of `verbind.html`. No Delen or Bewaren (only a level to set) |
| `pi.html` | Pi (a sign in the Demir section): the child starts at **3,** and taps the next two digits of pi, 4 choices each time; the game checks itself. No clock, no finish, no steps, no settings: **Klaar** ends the game (or all 1000 decimals). A mistake sends the fox out of the water (`Reward.fox()`, a joke of about a second: bite, peek-then-bite or a miss; a still picture with reduced motion), shows the next 3 pairs until **Verder**, then the rabbit goes 3 stones back. **Hint** (left of Klaar) lights the right pair; a stone reached with a hint gets a light bulb (`reward.lamp`) and counts only when passed again without a hint (`Pi.spel/raak/score`); the score S, the record and the wortels use only the counted stones, and a wrong tap after a hint only shakes (no fox). Always plays the hidden scene `pi` (so it does not load `fight.js`, `snowball.js`). A second tap within 350 ms of a new question is ignored (double tap). The record is written at every new stone, wortels only with Klaar (`pay: Wortels.pi(...)`, S = the furthest stone of this game). No Delen or Bewaren: nothing to set, and the record stays on the device |
| `assets/pi-cijfers.js` | `Pi`: no DOM, `node`-testable (`tests/pi.test.js`): the 1000 decimals in pairs, what counts in a game (`spel`, `raak`, `score`: hints) (text: '07' stays '07'), `keuzes(i)` (the right pair and 3 believable wrong ones), `volgende`, `terug`, and the record per player in `localStorage['klimslim-pi']` = `{v, best:{<player id or '-'>: stone}}` with a strict `norm` |
| `assets/pi.js` | Hidden reward scene `pi` (only `pi.html`): the rabbit (drawing from `rabbit.js`, `Reward.scene('rabbit').draw`) on an endless row of stepping stones, the view moves along; only the stones in view are in the page. Stones up to the rabbit show their pair, stones further on stay blank (they would give the answer away). A flag on the record stone. `down()` goes 3 stones back, `fox()` is the joke after a mistake (the fox drawing comes from `rabbit.js`, `draw.fox`), `lamp(i, on)` a bulb on a hinted stone, `up({flag:false})` hops without the flag following |
| `experiment.html` | The hidden `/experiment` page: a card per game we are still trying out, linked from nowhere (not home, not help, not the sitemap, `noindex`). A game goes online (a group in `help.js`) or goes away when we decide |
| `ontelbaar.html`, `assets/ontelbaar.js`, `assets/ontelbaar.css` | Ontelbaar (5+; no sign on home and in no help list: group `experiment`, only reachable from `experiment.html` = `/experiment`, which is `noindex` and not in the sitemap; it has its own picture, not the ant scene): 10 of these make 1 of those. One huge button from 1 wortel to een miljard in 82 taps, a question 'Wat is het meest?' at duizend, miljoen and miljard (the only right and wrong), then **ONTELBAAR!** adds a zero per tap (hold: faster and faster; stops on release, a hidden page, Klaar) to a googol, and then +1 for ever. `Round.end` runs once, at een miljard, without `app` (the child plays on), S = 5, so 10 wortels at most; `q = 3` is saved before the pay, so a reload never pays twice. The purple wortels of the pile are play wortels and never touch the counter. A game stays on the device until **Klaar** (a reload goes on where it was). No settings, no reward scene (so no `fight.js`, `snowball.js`), no Delen, no Bewaren, not in the Uitdaging |
| `assets/ontelbaar-data.js` | `Ontelbaar`: no DOM, `node`-testable (`tests/ontelbaar.test.js`): the state `{t, z, n, q, right, wrong, ms}` and `tik`, the names on the Dutch long scale (`naam`, `nullen`, `getal`), the digits (BigInt above a miljard, never normal numbers), the line about the row of wortels of 20 cm (`rij`, every line true), the questions, and per player the record and the running game in `localStorage['klimslim-ontelbaar']` = `{v, best, spel}` with a strict `norm` |
| `assets/ontelbaar-prent.js` | `OntelbaarPrent.create(host)`: the picture. Part 1: the 10 units (`U`), each drawn with its 10 things of the unit below, and a camera that zooms out around the old pile; at most 9 x 10 small drawings at once. The rabbit gets buried (`HOOP`). Part 2: the row of wortels from the earth, always 10 times as long, with things in space at their real distance and jokes past what we can see |
| `gekkezinnen.html`, `assets/gekke.js`, `assets/gekke.css` | Gekke zinnen (5+): French or English for the first grade. The parent reads a silly sentence aloud (Dutch small below it), the child taps who, then what / where / who else, in about 1 in 4 sentences also the action (small scenes), and the scene plays; **Volgende zin** goes on. The game checks itself, a wrong tap only shakes (never anything funny), the reward scene never steps back. A round is 5 sentences: a story and a mix in turn (`pay` S = 5, Juist = every tap of a sentence right the first time). The only setting is the language. `klimslim-gekkezinnen` = `{v, taal, p:{<player id or '-'>: {fr, en}}}`; `taal` there is the shared one, a player's own is `{taal}` under the same key in `Instel`. The turn button (`data-turn` on the bar) turns the sentence (`.across #zin`). No Delen, no Bewaren, not in the Uitdaging |
| `assets/gekke-data.js` | `Gekke`: no DOM, `node`-testable (`tests/gekke.test.js`): every word with its forms, `tekst(z, 'fr'\|'en'\|'nl')` builds every sentence, the 8 `STORIES`, the fixed `POOL` of the mixed rounds, `ronde` (at most 3 new words, words that are due first), `vragen` (one right picture, the others known words), `mark` / `geleerd` (the boxes per word) and a strict `norm`. After any change to a word or rule: `node tests/gekke-lijst.js`, and read the new lines of `tests/gekke-zinnen.txt` in the three languages (the test fails when the list is old) |
| `assets/gekke-prent.js` | `Prent`: the drawings of Gekke zinnen, one flat cut-out per character and thing (colour by parameter, numbers by repeating), and the 14 scenes: `scene(z)` gives the end picture and the moves to it, `play` runs them (Web Animations, 1 to 2 s; reduced motion: only the end picture) |
| `hoelanggeleden.html`, `assets/geleden.js`, `assets/geleden.css` | Hoe lang geleden? (5+, a sign in the Demir section): an event with its picture, 3 choices of how long ago, then the time line. The game checks itself, a wrong tap only shakes (it goes pale, the round goes on), the reward scene never steps back. A round is 5 questions (`pay` S = 5): 4 events and, as the third, one comparison (Wie zit dichter?). The buttons under the line go back to a shorter one. Nothing to set, so no gear, no Delen, no Bewaren, not in the Uitdaging |
| `assets/geleden-data.js` | `Geleden`: no DOM, `node`-testable (`tests/geleden.test.js`): the 55 `EVENTS` (`year` for history, `ago` for the deep past, each with its source `src`; a new one needs a checked source and a drawing), the comparisons `CMP` (T. rex first for every player; one gap clearly longer, also in 40 years), what the child reads (`nice`, `rond`, `tekst`), the line (`STEPS`, `stappen`, `lijn`, `deel`: everything is years / span, never squeeze it), the choices (`keuzes`: 10 times apart, after 3 right in a row 2 to 3 times), `ronde` (no repeats until the pool is used up) and `localStorage['klimslim-geleden']` = `{v, p:{<player id or '-'>: {seen, vs, n}}}` with a strict `norm` |
| `assets/geleden-lijn.js` | `GeledenLijn.create(host)`: draws the line (`stap`, no zoom animation: the next line just appears, ticks carry numbers) and the line of a comparison (`kloof`); every width comes from `Geleden`. Reduced motion: still pictures |
| `assets/geleden-prent.js` | `GeledenPrent`: one drawing per event in a 200 x 160 box; 13 of them (`OUD`) come from the Demir sheets (`voorbeelden/bron`), so a time looks the same there |
| `uitdaging.html` | Uitdaging, in both age views (`?leeftijd=3`): put 2 to 5 flash-card rounds together (game + options, one length 5/8/10), play them one after another, then the fox hunt with the snowballs earned, a final score with 1 to 3 stars and a record per device (age view, rounds, length). Views: setup, "Verder spelen?", hunt (`?jacht=1`, after the last round), end. In the setup each round shows one line of what it will ask (`Uitdaging.sum`, so it loads `woorden-nl.js`); **Aanpassen** opens the game's own settings screen (`?uitdaging=kies&in=1`) in an `iframe` over the list, shown once it posts `open`, gone on `klaar`/`dicht` or the back button (a history step), so the list keeps its scroll position. No Delen |
| `winkel.html` | De Familiewinkel (no sign on home: it opens from the wortels half of the home badge): one shop for the whole family, the shelf from `assets/winkel-data.js` (price = rondes × `Wortels.RONDE`), dimmed with 'nog N' when there are not enough wortels, one question before buying ('Koekje kopen voor 50?'; a Yes within 350 ms of opening is ignored, so a double tap never buys twice or skips the question). Treats go on **Nog te krijgen** (Gekregen, or undo: the wortels go back to who paid). Snowballs go into the buyer's bag; **Op vossenjacht!** plays `Jacht` (`assets/jacht.js`) with exactly those balls (`snowball.js`, `uitdaging.js` and `jacht.js` are not in the page's script list: `loadHunt()` loads them right after the first draw, so the shelf is never held up; the shelf stays `visibility:hidden` via `data-wait` until the first `draw()`), each throw takes one at once; no wortels, no record, no history line, nothing of the Uitdaging's storage. The bar has `data-pick` (the name chooses who buys). No Delen |
| `assets/winkel.js`, `assets/winkel-data.js` | `Winkel`: the shop's bookkeeping, no DOM, `node`-testable (`tests/winkel.test.js`): `buy`, `given`, `undo`, `balls`, `useBalls`, in `localStorage['klimslim-winkel']` = `{v, open:[{id, item, name, who, at, from:[{id, w}]}], balls:{<player id or '-'>: n}}` with a strict `norm`. The standard shelf is one line per thing in `winkel-data.js` (`WINKEL_WAREN`: id, name, rondes, pic, balls). The family can change it with **Aanpassen** (name, price in wortels, add, remove, reset): the stored `shelf: [{id, name, w, pic?, balls?}]` then replaces the standard one (only present once changed), nothing on the shop shows a drawing any more (`pic` is kept in the data but not shown). A bought thing keeps its name on the list when it leaves the shelf |
| `assets/uitdaging.js` | `Uitdaging`: the shared part of a challenge: storage (`klimslim-uitdaging` = the last challenge per age view, `klimslim-uitdaging-spel` = the one being played, both per player through `Instel`; `klimslim-uitdaging-record` per device), the snowball basket and its flying balls, and `Uitdaging.flash(GAME, KLEIN)`, the hook in `flash.js`: `?uitdaging=spel` plays the current round (winter scene `sneeuwbal`, round options through `norm()`, never saved, no score of its own; a snowball each time the scene gets further than before in that round, +3 / +1 bonus at the finish), `?uitdaging=kies&ronde=<i>` opens the game's settings screen only to pick one round's options (with `&in=1`, inside the frame of `uitdaging.html`, it reports back with `postMessage` instead of navigating). Loaded before `flash.js` on the five flash pages |
| `assets/jacht.js` | `Jacht.create(host, opts)`: the fox hunt. The winter world from `snowball.js` (`window.Sneeuw`), the fox pops up from five hiding places or runs across; tap to throw. Its own clock runs on requestAnimationFrame only, and stops in a background tab and after 20 s without a touch (`Reward.quiet()`) |
| `bewaard.html` | Saved exercises (photo games and flash-card settings) and score history |
| `hulp.html` | Help page: every game in one line, then the full explanation. That text is in the HTML itself, so bots and a browser without JavaScript read it, but it is made from `GAMES` in `assets/help.js`: after any change there run `node tests/hulp-lijst.js`, never edit it by hand |
| `over.html` | About page to send to other parents and teachers: why it was made (never a child's name, also not in the screenshots: the players there are Konijn and Vos), what Huiswerk Konijn is, a short card per topic with a link to its own page, the Uitdaging, wortels and Winkel, and the text for schools (only here and in `llms.txt`). Real screenshots in phone frames (`assets/over/*.webp`, 360 x 761), a link preview image (`assets/over/preview-2612.jpg`; new name whenever it changes, so WhatsApp does not show the cached one; its `og:image` URL is absolute, so it follows the site address). No scripts. Retake the screenshots when a game changes a lot |
| `huiswerkblad-oefenen.html`, `lezen-oefenen-1ste-leerjaar.html`, `rekenen-oefenen-1ste-leerjaar.html`, `landen-leren.html` | Topic pages for people who come from a search engine. Text only, no scripts (`huiswerkblad-oefenen.html` also has the video, `assets/over/werkblad.*`, without autoplay): at the top what it is, for whom and what it costs, buttons that open the right game or example sheet, then the explanation. "1ste leerjaar" in the title, "eerste leerjaar" once in the text, the ages 4, 5 and 6 in sentences. Everything they say must be true in the code: change them when a game changes. Only our own example sheets, never a publisher's |
| `assets/pagina.css` | The style of `over.html` and the topic pages (sky, meadow, sandy path, phone frames, buttons), on top of `base.css` |
| `robots.txt`, `sitemap.xml`, `llms.txt` | For search engines and other bots, plain static files; no bot is blocked. A new page to read goes in the last two. Addresses without `.html` (also in `canonical` and `og:url`): Cloudflare redirects `/over.html` to `/over` |
| `assets/base.css` | Design tokens, layout, buttons, sheet, reward scene styles. Shared by every page |
| `assets/flash-cfg.js` | `FlashCfg`: the settings of the five flash-card games in one place, no DOM: `def(game, klein)` (defaults), `norm(s, game, klein)` (valid settings from anything, still reads every old format), `fromUrl` (a plain link that starts at once with its own letters: `letters.html?letters=b,d`, `woorden.html?letters=b,d` = words with at least one of them; played like a shared exercise, nothing stored), `genWords` (the Woorden maken word finder, needs `woorden-nl.js`: every word that fits, sorted by `level`, the shape of the word, then by age), `ladder` (those words in one group per step, so a round climbs from easy to harder) and `describe(game, c)`, the one line that says what a round asks. Used by `flash.js`, `uitdaging.js` (`sum`) and `bewaard.html`; loaded before them (and before `flash.js` on the five flash pages). New setting: add it here, nowhere else |
| `assets/flash.css`, `assets/flash.js` | The flash-card engine and its settings sheet |
| `assets/reward.js` | `Reward(el, opts)`: builds the reward scene chosen on this device; confetti, banner. Scenes register themselves |
| `assets/rabbit.js` | The default reward scene: the rabbit hops to the finish (the hill scene was removed in December 2026). Its race can be dressed: `Reward.scene('rabbit').race(host, opts, kit, look)` fills slots (hat, scarf, carrots, landscape, finish) and gets calls on each step, the win and a reset; without a look it is the plain race |
| `assets/fight.js` | Reward scene `karate`: the rabbit and the fox in karate bandanas fight on a mat, two health bars, POW bursts, a K.O. at the finish. Chosen by tapping the scene on home (`Reward.next()`, kept per device) |
| `assets/snowball.js` | The two Christmas theme scenes. `sneeuwbal`: a snowball fight in the snow, the rabbit (Santa hat) against the fox (woolly hat) behind snow walls; the fox's wall crumbles step by step, at the finish he becomes a snowman. `wortelkerst` ('Kerstrace'): the race of `rabbit.js` with a Christmas look (same winter world, hats and scarf, carrots in snow heaps, paw prints, the finish between two trees whose lights go on at the end). Both only offered in their period (`KERST_PERIODE`, 1 December to 6 January); see "Theme scenes" in section 9. Home then gets `thema-kerst` on `<html>` (snowy meadow and signs, Santa hat in the logo) | It also exports `window.Sneeuw` (drawings, defs with star5, snow, CSS; colours also on `.sb-world`), which the fox hunt of the challenge (`assets/jacht.js`) uses all year.
| `assets/demir.js` | Hidden reward scene: Demir the ant builds a pyramid. Only the Demir sheets and Planeten use it (loaded in `verbind.html` and `planeten.html` only), never offered on home |
| `assets/help.js` | `Help`: every game's tile data and help text in one list (`GAMES`); home tiles, help page and the "?" pop-up. Also builds the top bar of every page (`Help.bar`, from `<div class="bar" data-q=… data-end=…>`) and the "?" and X of a settings screen's `.sTop` (`Help.top`) and the open/close of that settings screen (`Help.sheet(el, {hist, cancel, onClose})` → `{open, close, isOpen, setUrl}`: history step `{ksSheet:1}`, X, Escape, Android back, focus on `#st` / `#gear`; used by `flash.js`, `telverbind.html`, `landen.html`, `planeten.html`), with the parent's turn button `#across` left of "?" on a page with `#yes` (Juist/Fout to the top edge, turned 180°, for a parent across the table; `localStorage['klimslim-overkant']`, the CSS is `.across` in `base.css`) |
| `assets/saves.js` | `Saves`: IndexedDB `klimslim` (stores `games`, `plays`), name dialog, date helpers |
| `assets/round.js` | `Round.end({app, reward, cheer, play, logged, wait, after, alive, pay})`: the one end of a round for every game: logs the score (`Saves.addPlay`), pays the wortels (`pay`), adds `won` to `#app` and starts the reward's party. Anything every finished round should do goes here |
| `assets/wortels.js` | `Wortels`: the wortels (carrots) formula, `RONDE` (10, also the winkel's price unit) and `STER` (2 per challenge star), and the players and their wortels in `localStorage['klimslim-spelers']` (`{v, list:[{id,name,w}], cur, pot:'samen'\|'apart', loose}`; always per player, the family pot is the sum, `loose` = earned before the first name). `pi` is the same formula for the game Pi with a logarithmic length. `earn`, `spend` (the winkel: with Samen the buyer first, then the one with the most, loose last; returns who paid how much), `refund` (gives exactly that back; a deleted player's part goes with Samen to the current player, with Elk apart to `loose`), `add`, `rename`, `remove`, `choose`, `setPot`; fires `wortels` on window. No DOM, `node`-testable |
| `assets/instel.js` | `Instel`: the settings of every game per player, no DOM, `node`-testable (`tests/instel.test.js`): `get(key)`, `set(key, text)`, `remove`, `take` (the running challenge: a shared one moves to one player), `forget(id)` (called by `Wortels.remove`), `fresh()` (somebody else plays since the page opened), `player()`. A player's own values are in `localStorage['klimslim-instel']` = `{v, p:{<player id>: {<setting key>: <text>}}}` with a strict `norm` (only the keys in `KEYS`); without an own value `get` gives the shared `localStorage[key]`, which is only written while nobody is added. Loaded right after `wortels.js` by every page with settings, by home and by the winkel (both can delete a player) |
| `assets/spelers.js` | `Spelers`: the name and wortels next to the "?" (`.wb`, put in every bar by `Help.bar`, a pick button with `data-pick` on the bar (the winkel); on home `Spelers.badge({pick:true, shop:'winkel.html'})`: the name opens the list, the wortels the winkel), the home list (choose, Nieuwe speler, change, delete with a confirmation, Samen / Elk apart) and `gain(n)`, the '+n' that flies to the counter (called by `Round.end`). CSS in `base.css` |
| `assets/share.js` | `Share`: packs an exercise, locks it (AES-GCM) and uploads it (Delen), opens `#d=` links and old `#h=` links, the share sheet |
| `worker/index.js` | The only server code: `/api/share` stores and returns encrypted exercises in Workers KV (30 days). Everything else is the static files |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare settings (static files from this folder, the Worker for `/api/*`, the KV store `klimslim-delen` in the EU, an upload limit; branch previews use their own store `klimslim-delen-preview`); files that are not part of the site |
| `assets/dingen.js` | `Dingen`: the drawings to count (carrots, rabbits, now and then droppings), used by Tellen and Tel en verbind |
| `assets/detect.js` | Finds pictures and boxes on a worksheet photo, on the device |
| `assets/bladen.js` | `Bladen`: the example sheets of the photo games, no game state: `EXAMPLES` (every `?voorbeeld=` sheet: kind, boxes, lines, `same`, `map`, `gen`), `DEMIR` (the ids of the Demir sheets), `LANDEN` (the Vlaggen countries) and `flags(pick, names)`, which draws one Vlaggen sheet and returns its picture and boxes. Loaded by `verbind.html` only, after `kaart.js` |
| `assets/woorden-nl.js` | 1484 Dutch words with age of acquisition (source and licence in the file header) |
| `assets/kaart.js` | `Kaart.create(host, {src, onTap})`: a map to point at, for the Wereldkaart (`EXAMPLES.wereldkaart.map` in `assets/bladen.js`, `startMap` in `verbind.html`) and Landen (`landen.html`; `ask(place, max, among)` limits the other dots to `among`) and Planeten (`planeten.html`; a place with `r` gets an open ring of that radius, the thing itself is the tap area). Puts our own map SVG inline and shows at most N dots for a question (`ask`), with a line to a small or crowded place; dots are buttons placed in % (they stay on their spot when the map scales) with 46 px tap areas that never overlap (`Kaart.pick`), and a continent is never shown with a country in it. `right`/`wrong`/`hint` light the place up with its name or shake its dot. The map file format is described in `voorbeelden/bron/kaart.py`, which draws `voorbeelden/wereldkaart.svg` |
| `backlog/` | Bugs, ideas and planned work, one Markdown file each (see Backlog below) |
| `voorbeelden/` | Example sheets for the photo games (`<name>.jpg`, `<name>-klein.jpg` for the help), opened with `verbind.html?voorbeeld=<name>` already marked (`EXAMPLES` in `assets/bladen.js`). `vlaggen/*.svg` are the flags we drew for the Vlaggen sheet (Verbinden, flag to name): it has no picture of its own, `flagSheet` in `verbind.html` draws a new sheet with N flags for every round (`gen` in `EXAMPLES`, the drawing is `Bladen.flags`). Our own drawings only, never school worksheets. `voorbeelden/bron` (not served) has the SVGs and the Python scripts that draw them (`sheets.py`, `space.py`, `demir.py`, `wanneer.py`, `tijdlijn.py`, `wereldkaart.py`, `kaart.py`, `vlaggen.py`: the maps use Natural Earth data, public domain, not kept in the repo, so `kaart.py` reads the land back from the old sheet `bron/wereldkaart.svg` and draws the pointing map `voorbeelden/wereldkaart.svg`; `landen.py` draws the three maps of Landen from the same old sheet and places their dots; `planeten.py` draws the three pictures of Planeten; `render.js` takes the page size from the svg, so a sheet may be landscape) |
| `demir/` | Not served. Brainstorm and goal list for the Demir sheets (minimumdoelen derde kleuterklas): `README.md`, `doelen.md` |
| `assets/fonts/` | Fredoka (UI) and Andika (reading), SIL Open Font License, self-hosted |
| `manifest.json`, `assets/icon-*.png`, `assets/apple-touch-icon.png` | Installable app: name, home-screen icons (the PNGs are drawn from `assets/icon.svg`) |
| `tests/` | Not served. `node tests/winkel.test.js`: the money of the winkel (plain `assert`, a fake localStorage). `node tests/sw.test.js`: `FILES` in `sw.js` is complete. `node tests/flash-cfg.test.js`: the links with letters in them. `node tests/hulp.test.js`: the text in `hulp.html` is the text of `help.js` (`node tests/hulp-lijst.js` writes it). `node tests/instel.test.js`: the settings per player, and that no game goes past `Instel`. `node tests/pi.test.js`: the decimals of pi (calculated again), the choices, the record and the wortels of Pi. `node tests/planeten.test.js`: the things per level, always 6 or 8 choices that fit, the size of the pictures. `node tests/ontelbaar.test.js`: Ontelbaar: the name, digits and button at all 82 taps, the names to a googol, the questions, the stored game. `node tests/gekke.test.js`: Gekke zinnen: the forms of the words, one right picture per question, the new words per round. `node tests/gekke-lijst.js` writes every sentence to `tests/gekke-zinnen.txt`. `node tests/geleden.test.js`: Hoe lang geleden?: every line to scale, one right choice, sources, no repeats, the comparisons |
| `sw.js` | Offline support: and quick pages: keeps a copy of the site's own files on the device (never `/api/`). Every page opens from the saved set (all `FILES` of one version together, never mixed); each page load compares `--ver` with the server and downloads a new set in the background, used from the next page on once complete. Files outside `FILES` (example sheets) are network first; a video is never kept, and answered in pieces (Range) for Safari. Its `FILES` list must name every page and asset (`node tests/sw.test.js` checks it) |

## Design

- **Look:** a warm picture book. Paper cards (`.card`) over a sky-blue background, an illustrated scene, chunky buttons with a solid shadow underneath.
- **Home is the landscape:** full-width bands instead of floating cards: sky (`--skyTop`) with the title, the reward scene edge to edge,
  the meadow (`--meadow`) with the walker choice and the games as wooden signs (`.sign`: `--card` board, `--wood` edge and post, a slight tilt),
  then the sandy path (`--dirt`, text `--sandInk`) with Bewaard and the footer. The flash-card `#card` has the same wooden frame.
  Keep the scene the one bold thing: no extra decoration, gradients or shadows around it.
- **Type:** `var(--ui)` Fredoka for interface text; `var(--read)` Andika for anything the child reads (letters, words, sums).
  Andika is made for early readers (single-storey a and g, clear b/d), so exercise text always uses it.
- **Colour:** use the tokens in `base.css`, never new hex values for the same job:
  `--yes`/`--yesD` green (Juist), `--no`/`--noD` red (Fout), `--g1` blue and `--g2` orange (group 1 and 2), `--pur`, `--pink`, `--teal` (game tiles), `#ffb020` warm (Nog eens),
  `#1b6fd8` selected state. Light and dark mode both come from `light-dark()` in the tokens.
- **Touch:** targets at least 44px; the main answer buttons are `.big` (Juist) and `.big.no` (Fout), side by side in `.btns`.
- **Layout:** one column (`main`, max 520px), on every screen. Landscape is not supported: there is no two-column layout,
  a phone held sideways shows the same column and scrolls. Short screens (`max-height:760px`) get slimmer buttons.
- **Motion:** every animation must respect `prefers-reduced-motion` (the global rule in `base.css` covers CSS; JS checks `matchMedia`).
- **Battery:** endless animations pause after 20 s without a touch and in a background tab (`reward.js`). Anything that plays by itself
  waits for `Reward.awake()`; a timer that ticks stops on `visibilitychange`.
- **Words:** Dutch, short, encouraging: "Goed zo!", "Probeer nog eens.", "Hoera!". Tell the parent what to do next in a `.tip` line.
- **No beta badges.** They are not used any more (since December 2026), not in the games, not on home, not in the texts. A game goes online when it is good enough to play.
- **Settings are a full screen** (`.sheet.full` in `base.css`), not a sheet over the game: a fixed bar on top (`.sTop`: title `#st`, the game's "?" and a close X `#sClose`, `aria-label="Sluiten"`;
  write `<div class="sTop" data-q="<id>"><div class="sCol"><h2 id="st" tabindex="-1">…</h2></div></div>`, `Help.top` adds the "?" and the X),
  the content in `.sBody` (the only part that scrolls, in the 520px column), and `.sFoot` with the `.warn` line and the main button (Start or Klaar).
  Opaque, square corners. The small pop-ups (the "?" help, Delen, the name when saving) stay plain `.sheet`.
- **Settings text: a label is enough.** No sentence under a control unless the screen cannot be understood without it;
  explanations go in the "?" help (`assets/help.js`). Keep warnings, short examples ("15 + 3", "Bv. 2, 5, 10") and the line about a shared or saved exercise.

## Game contract (proposal)

Every game, new or changed, follows these rules. A game that cannot meet one says so in its header comment.

### 1. Page
- One page per game in the root, Dutch file name (`klokkijken.html`), `<html lang="nl">`, title `<Naam> · Huiswerk Konijn`.
- Loads `assets/fonts.css` and `assets/base.css`, then its own CSS.
- Its head has the same app lines as `index.html`: `manifest.json`, `apple-touch-icon`, the two `theme-color` metas and the one-line `sw.js` registration.
  A new page or asset also goes in `FILES` in `sw.js`, or it will not open offline.
- Scripts in this order: `reward.js`, `rabbit.js`, `fight.js`, `snowball.js` (every scene), `share.js`, `saves.js`, `wortels.js`, `instel.js` (a page with settings), `spelers.js`, `round.js`, `help.js`, then the game's own script.
  No other scripts. Game code lives in a block `{ ... }` or an IIFE; the only globals are modules on `window` (`Reward`, `Saves`, `Share`, ...).
- Skeleton: `main#app` with a `.bar`, written as `<div class="bar" data-q="<id in Help.GAMES>" data-end="gear"><h1>Naam</h1></div>`: `help.js` builds the rest of the bar,
  the same on every page (`Help.bar`): the back link (`href="./"`, `aria-label="Terug"`), the turn button `#across` (only on a page with `#yes`, or with `data-turn="<what it turns>"` on the bar, like Gekke zinnen; hide it with CSS in modes where
  the game checks itself, e.g. `.typing #across`), the player's name and wortels (`.wb`, only on a page that loads `spelers.js`), the "?" `#helpBtn` (`data-help` from `data-q`; leave `data-q` out for no "?") and the end: `#gear` (`data-end="gear"`),
  nothing (`data-end="none"`) or a 46px space (default). What the page puts inside the bar stays (the title). Never write the back link, "?" or gear yourself:
  something that belongs in every bar (like the player's name and wortels next to the "?") is added in `Help.bar`. Do not put `data-help` on the bar itself: any click inside it would open the help.
  the exercise, `#hill` for the reward, `.btns` with `#yes` and `#no`, and `#again` ("Nog eens!") shown when `#app` has class `won`.
- Settings go in a full-screen `.sheet.full` > `.panel` > `.sTop` / `.sBody` / `.sFoot` (see Design), with a `.warn` line and a `.done` Start/Klaar button that is disabled while the settings are invalid.
  The X, Escape and the Android back button close it without changing anything: opening pushes a history state (`{ksSheet:1}`), closing goes back, `popstate` closes
  (see `histOpen`/`histClose` in `flash.js`). Opening focuses the title (`tabindex="-1"`), not Start, so no focus ring shows after a tap.
  The page's viewport meta has `interactive-widget=resizes-content`, so on Android the keyboard shortens the screen instead of covering Start.

### 2. A round
- A round is a fixed number of steps (the setting "Stappen tot de finish": 5, 8, 10 or 15), or one step per item when there is a fixed set (Verbinden, Benoemen).
- `const reward = Reward($('hill'), {steps})`. Juist calls `await reward.up()`; it resolves `true` at the finish. Fout calls `await reward.down()`.
- Never start a move while `reward.busy`: queue moves one after another (see `move()` in `flash.js`). The next exercise may already
  appear while the scene still moves, so the pace stays quick; disable Juist/Fout only until the next answer can be judged.
- At the finish: call `Round.end({app, reward, play, pay})` (`assets/round.js`, with `cheer` for another short word than 'Hoera!'): it logs the score (rule 4),
  pays the wortels, adds class `won` to `#app` and calls `reward.win`. Never do these yourself: things that belong to every finished round are added in `round.js`.
- **Wortels:** every game pays with the one formula in `assets/wortels.js`, never its own numbers: `pay: {steps: S, right, wrong}`,
  S = the length of the round (its steps, or the number of items in a fixed-set round; a round without steps, like '1 minuut lezen', uses 5), not the number of right answers.
  Only Pi differs, as it has no fixed length: `Wortels.pi` (S = the furthest stone, `lengte = min(log2(1 + S / 5), 3)`, under 5 stones nothing).
  Only a finished round pays, once. A challenge round (`?uitdaging=spel`) pays nothing itself: `uitdaging.html` pays the whole challenge once at its end
  (each round with the formula, plus `Wortels.STER` per star; the hunt's points are not wortels), guarded by the `logged` flag of the stored challenge.
  Names and wortels stay on the device (`klimslim-spelers`) and never go into Delen.
- "Nog eens!" starts a new round with the same settings. A wrong answer puts the item back in the queue (a few items later); it never ends the round.
- A round with a step count (not a fixed set) must stay finishable for a child who gets half wrong: a Fout right after a Fout costs no step
  (see `fall()` in `flash.js`). Fixed-set rounds end when every item is done, so they step back on every Fout.
- Do not hard-code a reward scene and do not store the reward choice yourself: `Reward` keeps it per device (`localStorage['beloning']`).
  The exceptions: Pi always plays its own hidden scene `pi` (an endless path), Ontelbaar has its own growing picture instead of a scene, the Demir sheets (`Bladen.DEMIR` in `assets/bladen.js`) and Planeten always play with the hidden scene `demir`, a small surprise,
  and the rounds of a challenge (`?uitdaging=spel`) always play in the winter world of `sneeuwbal`, the world of its fox hunt.
  The Demir sheets are never saved, and their Delen sends the plain page link (`Share.dialog(url)` without days: no upload).

### 3. Settings
- **Per player, always through `Instel`** (`assets/instel.js`), never with `localStorage` yourself: `Instel.get(KEY)` when the page opens, `Instel.set(KEY, JSON.stringify(cfg))` when the parent
  taps Start. `KEY` = `klimslim-<slug>` (`<slug>` = the Dutch page name, e.g. `klimslim-rekenen`); add it to `KEYS` in `instel.js`, or it stays one per device. Load `instel.js` right after `wortels.js`.
  A player without own settings starts with the shared ones of the device (`localStorage[KEY]`), which are never changed or erased once there are players; nobody added: only the shared ones, as before.
  The key is the player's id, so a new name loses nothing; deleting a player takes only that player's settings away.
- `Help.top` puts "Instellingen van <name>" small under the title of the settings screen (nobody added: nothing). For a shared or saved exercise call `Help.whose(false)`: those settings are nobody's own.
- Per device, for everybody: the age view (`klimslim-leeftijd`), the turn button (`klimslim-overkant`), the reward scene (`beloning`), and the records of 1 minuut lezen and the Uitdaging.
  Saved exercises and shared links carry their own settings and never change a player's.
- The Uitdaging: the challenge put together and the one being played are both per player, so nobody goes on with (or is paid for) the round of a brother or sister.
- A `DEF` object with defaults and a `norm(obj)` function that returns valid settings from anything (old versions, broken storage, a shared link).
  Every value is checked: type, allowed list, min/max, list length. `norm` is the only way settings get into the game.
- When the stored format changes, `norm` keeps reading the old format (see the `bdhill` and `klimslim-letters` fallback in `flash.js`).
- The settings screen always has "Stappen tot de finish". The reward scene is chosen on the home page only, never in a game's settings.
- Labels only (Design: "a label is enough"); what a setting does is explained in the game's "?" help.

### 4. Scores
- Only a finished round is logged, through `Round.end({play: {game, name, kind, ms, right, wrong, skip, info}})` (it calls `Saves.addPlay`
  and swallows errors: scores must never break play). `game` is the slug (or a saved exercise id), `kind` the variant, `ms` from the first answer to the finish,
  `info` one short line a parent recognises ("b d p q", "+ − tot 20").
- Add the new `kind` to the `KIND` names in `bewaard.html`.

- A challenge (`uitdaging.html`) logs once, at its end (`Round.end({play})`, without `app` or `reward`: it has its own score card), as `{game: 'uitdaging', kind: 'uitdaging'}` (right and wrong of all its rounds); its rounds log nothing of their own.

### 5. Sharing (Delen)
- Every game has **Delen** (except the Uitdaging, a set of rounds on this device; see `backlog/uitdaging-delen.md`; and Landen, Planeten, Pi, Gekke zinnen, Hoe lang geleden? and Ontelbaar, which have nothing to share): the photo games while marking and while playing, the flash-card games in the settings sheet (the settings as they are in the sheet, `meta = {a:'letters', c}` for all three, so old links keep working). `Share.pack(meta, pics)` → `Share.upload(bytes, path)`: a fresh 128-bit key,
  AES-GCM on the phone, POST of the locked bytes (`"KS"`, version 1, IV, ciphertext) to `/api/share`. The link is `<page>#d=<id>.<key>`; `Share.dialog(url, days)` offers it.
- The server only ever sees locked bytes: never send the key, the hash or anything readable to it, and never log them.
  `worker/index.js` keeps uploads 30 days (KV expiry), refuses anything over 2.5 MB or without the `KS` header.
- Opening: `Share.fromHash()` gives `{id, key}` (or `{bytes}` for an old `#h=` link) → `Share.download` → `Share.unpack`. Everything it returns is untrusted
  (run it through `norm` or an equally strict check; pictures only as blobs in `<img>`). A shared exercise is played without overwriting the device's own settings or saves.
- Old `#h=` links (bytes in the link itself, flash-card games only) still open.
- Limits: the Workers free plan gives KV 1,000 writes and 100,000 reads a day (reset 00:00 UTC) and 1 GB in all. So one address cannot use that up for everyone:
  per minute 3 uploads and 60 opened links (rate limiting bindings `UPLOADS`, `READS`); per day 20 uploads per address and 800 in total
  (Durable Object `Quota`, which keeps only a hash of the address with the date, never the address). Over a limit: 429 `busy`/`daily` or 503 `full`.
  Error words for parents come from `Share.message(err)` only; do not write your own per game.
- Opened and shared links keep their locked bytes on the phone (Cache Storage `klimslim-delen`, 30 days), so opening a link again downloads nothing.
- Flash-card Delen sends only the shared game's own settings (`shareable()` in `flash.js`); the receiver fills in the rest from its own settings.

### 6. Saving exercises (optional)
- Games with user-made content (photos, circles) may save to `Saves.put` with a name. Changing the IndexedDB layout needs a version bump with `onupgradeneeded`.

### 7. Home and docs
- Add one entry to `GAMES` in `assets/help.js` (group: `klein` for 3–4, or `klein: '<address>'` on a 5+ game that should also show there; tag, href, token colour, icon, name, intro, steps, tip, and `example` for a game with an example sheet): the home tile, the help page (run `node tests/hulp-lijst.js`) and the "?" pop-up come from it.
- Add a line to `README.md` (Dutch) and to the file table above.

### 8. Accessibility and quality
- `aria-label` on icon-only buttons, `aria-pressed` on toggle chips, visible focus (from `base.css`), `alt` on images.
- Escape text before putting it in HTML (`esc` helper), or use `textContent`.
- Check in a narrow phone size, a tall tablet size, dark mode and with reduced motion.
- There is no test suite: at least run `node --check` on each script (extract inline scripts first) and open the page.

### 9. A new reward scene
- A file that calls `Reward.register('id', {name, create(host, opts, kit)})`, loaded after `reward.js` on every page.
- `hidden: true` keeps a scene out of the chooser and out of `localStorage`: only `Reward(el, {game: 'id'})` builds it (see `demir.js`). Such a scene is loaded only where it is used.
- `create` returns `{pos, steps, busy, up, down, win, reset, setSteps, idleWalk}`; `up()` resolves `true` at the finish.
- Use `kit` (`sleep`, `tween`, `party`, `SKY`) so motion settings and the party look the same everywhere.
- **Theme scenes:** `Reward.register('id', {name, create, season: {id: 'kerst', from: 'MM-DD', to: 'MM-DD'}})` (see `snowball.js`).
  Several scenes may share a theme (Christmas has 2: `sneeuwbal`, `wortelkerst`, sharing one `KERST_PERIODE`). In the period (both days included,
  it may run over New Year) the chooser offers only that theme's scenes (the normal ones drop out, even when they registered first) and every
  device starts with the first theme scene registered; a stored choice that is not a scene of the theme is ignored.
  a choice tapped in the period goes to `localStorage['beloning-<season id>']` as `<scene>@<year the period started>`, so `beloning`
  stays untouched and comes back by itself afterwards, and next year starts with the theme scene again. Outside the period the theme scenes
  leave the chooser (the normal scenes and `beloning` are back) but stay in the code. `reward.js` puts `thema-<id>` on `<html>` while it is on (home dresses up in `index.html`).
  `?thema=<id>` forces a theme on, `?thema=uit` all off; kept for that tab in `sessionStorage['klimslim-thema']`, any other value clears it.
- Anything a scene plays by itself (the sleigh, the robin) waits for `Reward.awake()` and starts only when `Reward.quiet()` (ms since the last touch)
  leaves time to finish before the 20 s rest. Endless motion is CSS, so `reward.js` can pause it; with reduced motion it is a still picture.

## Backlog

Bugs, new ideas and other work live in `backlog/`, one Markdown file per item (template in `backlog/README.md`).
The folder is part of the public repo and site: write nothing private in it (no names, photos or family details).

- **Add:** when the user mentions a bug or an idea that is not done in the same session, create `backlog/<short-name>.md`
  from the template: front matter `title`, `type` (`bug`, `feature`, `idea`, `chore`), `status`, `priority` (`high`, `normal`, `low`),
  `game` (an id from `Help.GAMES` or `all`), `added` (date), then Why / What / Done when / Notes.
  A bug also gets "Steps" (what you did, what happened, what should happen) and the screen size or device.
  Check first that no file already covers it; if one does, add to its Notes instead.
- **Status:** `idea` (not decided) → `todo` (wanted, ready to start) → `doing` (someone is on it) → `done`.
  Set `doing` before you start, so other sessions working in this folder leave it alone.
- **Pick up:** when asked "what's next", list the files and choose `high` before `normal` before `low`, bugs before features.
  Do not start an `idea` without asking the user.
- **Finish:** tick the "Done when" list, add a dated line to Notes saying what changed, set `status: done`,
  and move the file to `backlog/done/` (`git mv` once there is git). Update `README.md` or this file if the work changed them.
- Items that break a principle above stay `idea` with a Notes line explaining why, until the user decides.

### Notion inbox

The user also queues work as cards in the Notion database "📥 Klimslim Inbox" (Klimslim page in his Notion workspace).
A scheduled cloud worker picks up one `Ready` card assigned to Claude or Any every two hours; a laptop session may pick up cards too.

- **Claim:** set the card to `In progress` before you start, so the worker and other sessions leave it alone.
- **Cards can be older than the code:** check the card against the current code first (names and line numbers move).
  If it is already done, set it to `Done` with a note.
- **Finish:** push (see below), then set the card to `Done`, put the commit URL in Result link and 2–4 short lines in Agent notes
  (what changed, how it was tested, the new version, what to check on the phone). Do not leave finished cards on `Review`.
- **Ask:** when in doubt, push a `claude/<short-name>` branch instead, set the card to `Review` (or `Blocked`) and write the question in Agent notes.
- Never work on cards assigned to someone else (Stijn, Gemini, Codex).

### When to push

Most changes go straight to `main`: the user prefers that over being asked. Push when the task is clear, `node --check` passes and the page works.
Ask first (a branch plus a question, see above) only when the change deletes or migrates saved data or content, could break old shared links
or saved exercises, contradicts a principle above or another card, is much bigger than asked, or you could not test it.
Never force-push.

## Known gaps against the contract

- The code review of December 2026 (`backlog/code-review-2026-12.md`) lists what is still copied or too big (verbind.html: its sheets are in `assets/bladen.js` now, the games still share one block; the flash-card settings in three places, reward scenes and a reset during a hop), with a card for each.

- Branch previews: Preview URLs are on in Cloudflare (a pushed branch should get `<branch>-klimslim.stijndb7.workers.dev`; `preview_urls: true` in `wrangler.jsonc` keeps them on although `workers_dev` is false), but not tried yet.
