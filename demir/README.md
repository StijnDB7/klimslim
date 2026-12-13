# Demir de mier: brainstorm

Working folder for games built on the new minimumdoelen for the **derde kleuterklas** (K3).
**Built (2026-12-12, branch `demir`):** the Demir row on home with three sheets (Egypte in Benoemen, Toen en nu in Verbinden, Wereldkaart in Verbergen).
**Parked (2026-12-13):** Egypte and Toen en nu were too easy and are no longer live; their sources stay in `voorbeelden/bron/` (`egypte.svg`, `toen-en-nu.svg`, `demir.py`) in case they come back improved. Live now: **Wanneer was dat?** (Verbinden, 12 things to 6 times that stay, from the dinosaurs to now, each with how long ago, checks itself with Controleer; `voorbeelden/bron/wanneer.py`), **Tijdlijn** (Aanwijzen: the same six times on a ribbon, 10 pictures to place, checks itself; `voorbeelden/bron/tijdlijn.py`) and Wereldkaart
and the ant scene (`assets/demir.js`). The rest of this file is still the brainstorm. The goals themselves, with their official codes, are in [doelen.md](doelen.md).
The 4th leerjaar is out of scope for now: too far away for our children.

**Demir** is an ant (*de mier*). She is the face of this set of games: hard-working, a bit bossy, always carrying something.
She does not replace the reward scenes the parent chooses on home. She can appear on the example sheets and
in the help text, and maybe she gets a reward scene of her own (see the end of this file).

Ground rules, from `AGENTS.md`, that shape every idea below:
- The child answers out loud and the parent taps Juist or Fout. The child does not need to read, except letters and numbers.
- Example sheets are **our own drawings** (SVG + Python in `voorbeelden/bron`), never pictures from school books or the internet.
- Nothing leaves the device. Topics like "mijn adres" stay on the phone and are never shared.

---

## 1. What we can do now with the games we already have

The photo games (Verbinden, Benoemen, Verbergen) work on any worksheet. So the fastest way to cover history and geography
is **new example sheets**, drawn by us, opened with `verbind.html?voorbeeld=<name>`. No new code is needed for these.

### Verbinden (what belongs together?)
| Sheet | Left | Right | Goal |
|---|---|---|---|
| `egypte-wie` | farao, priester, boer, schrijver | piramide, tempel, graan/akker, papyrus | 5.1.2 |
| `prehistorie-werktuig` | speer, bijl, mes, pijl | steen, been, hout (what is it made of?) | 5.1.1 |
| `prehistorie-wat-doe-je` | vuur, speer, mand, verf | warm/koken, jagen, bessen plukken, grotschildering | 5.1.1 |
| `toen-en-nu` | olielamp, papyrus, grot, hiëroglief | lamp, papier, huis, letter | 5.1.1, 5.1.2, 5.2.1 |
| `bronnen` | fossiel, rotsschildering, graf, standbeeld, brief, foto | who left it: dinosaurus, oermens, farao, koning, oma, mama | 5.2.1 |
| `weer` | wolk, zon, wind, thermometer | regen, warm, vlieger, koud/warm | 4.2.4, 4.2.5 |
| `getal-aantal` | cijfers 1–10 | stippen, vingers, dobbelstenen | 2.1.8 |
| `spiegel` | half a vlinder, half a huis, ... | the matching other half | 2.4.11, 2.4.16 |

### Benoemen (what is this called?)
- `egypte`: de piramide, de farao, de Nijl, de kameel, het graan, de papyrus, de hiërogliefen, de mummie, de sfinx. Goal 5.1.2.
- `prehistorie`: het vuur, de grot, de speer, de mammoet, de bijl, de stam, de grotschildering. Goal 5.1.1.
- `vormen`: driehoek, rechthoek, vierkant, cirkel, kubus, balk, bol, **piramide**, a nice link to Egypt. Goal 2.4.1.
- `landschap`: land, water, lucht, rots, grot, zand, rivier, zee. Goal 4.2.1.
- `bronnen`: beenderen, fossiel, werktuig, rotsschildering, graf, standbeeld, foto, dagboek, brief. Goal 5.2.1.
- `boek`: a drawn book cover, to point at the titel, de auteur, de tekening, de kaft. Goal 1.5.1.

### Verbergen (what is under it?)
- ~~`wereldbol`~~ became `wereldkaart` (built): a real world map (Natural Earth), hidden: Noordpool, Zuidpool, the 7 werelddelen, België, de Nijl, de Amazone, Mount Everest. Goal 4.1.1, 4.1.2.
- `nijl`: a map of Egypt. Hidden: de Nijl, de piramides, de zee, de woestijn. Goal 4.1.1, 5.1.2.
- `piramide-binnen`: a cross-section of a pyramid (the tomb of the farao, the corridor, the treasure). Children love this. Goal 5.1.2 (bouwen en begraven).
- `weerbericht`: a weather map with the symbols hidden. Goal 4.2.4.

### Flash-card games (Letters, Woorden, Rekenen)
- **Letters** already covers 1.1.4 (15 letters with their sound). A preset "K3: 15 letters" would help.
- **Rekenen** with + and − up to 10 covers 2.2.2 if the parent tells a story around it. A preset "K3" would help here too.

---

## 2. New game modes (photo format only)

Decided 2026-12-12: **no new flash-card games** for Demir (no Tellen, Stippen or Doe-kaarten).
Everything stays in the "take a picture of a worksheet" format of `verbind.html`.
The population-level goals (counting, quantities, listening) are covered by worksheets where possible (e.g. `getal-aantal` in Verbinden).

### a. Sorteren (sort into baskets): already possible today
Sorting is **Verbinden with the baskets as group 2**. The sheet has the pictures and 2–3 drawn baskets ("toen" / "nu").
The parent marks the pictures as group 1 and the baskets as group 2. Verbinden already keeps the smaller group standing
("één ding past bij meer dan één"), so a basket stays while the pictures go one by one. **No code needed**: only sheets.
- `toen-of-nu`: olielamp, gsm, grot, flatgebouw, papyrus, boek, speer, fiets → baskets *toen* / *nu*. Goals 5.1, 5.2.1.
- `zeker-of-niet`: pictures of "tanden poetsen", "sneeuw in de zomer", "regen" → *altijd* / *soms* / *nooit*. Goals 2.5.1–2.5.3.
- `land-of-water`: kameel, vis, boot, piramide, krokodil (both!) → *land* / *water*. Goals 4.1.2, 4.2.1.
- `zwaar-of-licht`, `groot-of-klein`. Goals 2.3.7, 2.4.18.
- Later maybe a small touch: in Verbinden, a "baskets" switch that shows group 2 as fixed buttons instead of a second picture.

### b. Op volgorde (put in order): small new mode, `?m=order`
Marking: the parent circles 3–5 pictures **in the right order** (the marking order is the answer, numbered 1, 2, 3 on the photo).
Playing: the crops appear shuffled in a row; the child says (or taps) which one comes **first**, then next, ...
Tapping the right one may check itself (natural, like Zoeken); the parent can still tap Juist/Fout.
- `tijdlijn`: oermens → piramide → kasteel → auto. Goal 5.1.
- `mijn-dag`: opstaan, ontbijt, school, bad, bed. Goal 2.3.19.
- `zaadje`: zaadje → plantje → bloem. `groot-klein`: seriëren 3–5 sizes. Goal 2.1.8, 2.3.5.
- Build cost: the marking already exists (Benoemen); new are the numbering while marking and the shuffled row while playing.

### c. Zoeken (find it): we try this, `?m=find`
Benoemen shows a part and the child says the word. **Zoeken** names a part and the child **taps** it on the whole photo.
"Waar is de **Nijl**?" "Tik op de **Noordpool**." Uses the same marked areas as Verbergen.
Open point: Zoeken needs the **name** of each marked part (the parent says it, or types it while marking). Simplest first version:
a marked part is shown highlighted only to the parent ("Vraag: waar is dit?"), the child taps, the game checks the tap.
- Every existing sheet gets a second game: `prentjes`, `zonnestelsel`, and new `wereldbol`, `nijl`, `egypte`.
- Goals 1.4.1 (woordenschat, population level), 4.1.1, 4.1.2, 2.4.7.

### d. Small ideas that stay in the photo format
- **Rijmen** (1.1.1): Verbinden sheet with pictures that rhyme (huis ↔ muis, vis ↔ ...).
- **Welke klank?** (1.1.2): Verbinden sheet, pictures ↔ the letter they start with. Also ties in with Letters.
- **Patronen** (2.4.4): Verbergen sheet with the next item of a pattern hidden ("rood-blauw-blauw-rood-?").
- **Geheimschrift** (5.1.2 together with 1.1.4): Verbinden sheet with our own drawn hieroglyphs ↔ letters; Verbergen on a hieroglyph word.
- **Winkeltje** (2.3.13–15): Verbinden sheet, objects with prices 1–10 euro ↔ the right number of 1-euro coins.

---

## 3. Demir the ant: the reward scene of Demir mode (easter egg)

In Demir mode the reward is **always the ant**, instead of the rabbit or the man on the hill.
It is **not** a choice on home and not available in the other games: a small surprise, only for Demir sheets.
Idea: **Demir carries a stone up a pyramid**. Juist: one step up. Fout: the stone slides one step down.
At the finish the pyramid is complete and the sun rises behind it, with confetti in sand colours.

How it fits the code:
- `assets/demir.js` registers `Reward.register('demir', {name, hidden:true, create})`; `reward.js` leaves hidden scenes out of the chooser,
  the flip button and `localStorage`, and only builds them when asked by `opts.game` (built).
- `verbind.html` asks for `Reward(el, {steps, game:'demir'})` on a Demir sheet (built). AGENTS.md §2 and §9 note the exception.
- Uses `kit.tween` / `kit.party`; respects reduced motion like the other scenes.

What switches Demir mode on (built): the sheet id in the link (`DEMIR` in `verbind.html`).
Decided 2026-12-12: a Demir sheet is never saved (no Bewaren) and Delen sends the plain page link (`verbind.html?voorbeeld=egypte`):
no upload, the receiver opens the same Demir sheet. No "unsaved work" warning when leaving it either.

---

## 4. Home: a third row of signs

Decided 2026-12-12: Demir is its own category on home, a **third row** under "Met een foto van een werkblad",
not a fourth sign in the photo row (with 3 columns that sign would end up alone on a new line).
Scrolling is no problem; more rows may follow later.

- Heading: "Demir de mier" with a small ant (and `beta` while it is new).
- Three signs to start: **Egypte**, **Toen en nu**, **Wereldkaart** (built; the map replaced the drawn globe on 2026-12-12). Egypte and Toen en nu parked on 2026-12-13 (too easy). For now a sign opens its one sheet directly;
  a short list of sheets per sign comes when there are more sheets.
- No photo needed: the sheets are ours, drawn and marked in advance.
- Everything started from this row plays with the ant (section 3).
- In `help.js`: a new `group: 'demir'` and its own `Help.tiles(..., 'demir')` call on home.

## 5. Suggested order

1. ~~Example sheets `egypte`, `toen-en-nu`, `wereldkaart`~~ (built). `toen-en-nu` looks too plain: rethink it later (user, 2026-12-12). Next sheets: `prehistorie` (Benoemen), `bronnen` (Verbinden),
   `toen-of-nu` as baskets (Sorteren), `land-of-water`, `nijl` (Verbergen), `piramide-binnen`.
2. ~~The Demir row on home and the ant scene~~ (built). Later: a sheet list per sign.
3. **Zoeken** (try it out).
4. **Op volgorde**.

## Open questions
- What exactly switches Demir mode on (see section 3): a flag on the sheet, `?demir` in the link, and a flag in Delen?
- Zoeken: does the parent type a name per part, or is "show the part to the parent, the child finds it" enough?
- Op volgorde: does the tap check itself, or does the parent judge with Juist/Fout as usual?
