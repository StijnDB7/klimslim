# KlimSlim

Kleine huiswerkspelletjes voor de kinderen, onder de naam KlimSlim. Alles draait in de browser; er wordt niets geüpload en niets van elders geladen (ook de lettertypes staan in `assets/fonts`).

- `letters.html`, `woorden.html`, `rekenen.html`: Letters, Woorden en Rekenen. Draai een kaart, de ouder tikt Juist of Fout. Ze delen `assets/flash.js` en `assets/flash.css`; elk spel onthoudt zijn eigen instellingen.
  - Woorden heeft twee soorten: **Eigen woorden** (zelf typen) en **Woorden maken**: kies de letters en klanken die je kind kent en hoe lang de woorden mogen zijn (2 tot 5 letters); je krijgt de 40 bekendste echte woorden met alleen die letters. Klanken als aa, oe, ij tellen als één; woorden met ch, ng of nk vallen weg.
  - `assets/woorden-nl.js`: 1484 Nederlandse woorden met de leeftijd waarop kinderen ze leren, uit de leeftijdsnormen van Ghyselinck e.a. (2000, 2003), Moors e.a. (2013) en Brysbaert e.a. (2014), https://osf.io/fq7h3/ (vrij voor onderzoek). Enkele woorden bewust weggelaten.
- `verbind.html`: Verbinden (beta): omcirkel op een foto wat bij elkaar hoort, en kies daarna links een plaatje en rechts (schuifbalk) wat erbij hoort. Of Benoemen: zeg hoe elk omcirkeld ding heet. Of Verbergen: de gekozen stukjes worden afgedekt op de foto; zeg wat eronder zit en tik om te kijken. Met "Raad de vakjes" zoekt de pagina zelf de plaatjes en vakjes op de foto (op het toestel, zonder internet); tik ze aan of teken zelf een cirkel. Een verkeerde cirkel of vakje: tik erop en dan op het rode kruisje. Inzoomen met twee vingers, + / − of het muiswiel; foto's toevoegen kan altijd (Camera of Foto's).
- `assets/detect.js`: zoekt plaatjes en vakjes op een foto
- `bewaard.html` en `assets/saves.js`: Bewaard. In Verbinden kun je een oefening **bewaren** met een naam (foto's, cirkels en soort spel, in IndexedDB op het toestel); open ze later met Spelen (`verbind.html?bewaard=<id>`). Elke ronde die de finish haalt, komt in de geschiedenis met juist, fout en tijd, ook bij Letters, Woorden en Rekenen. "Ken ik al" bij Benoemen wordt meteen in de bewaarde oefening onthouden. Een oefening uit een gedeelde link kun je ook bewaren.
- `assets/`: gedeelde stijl en lettertypes
- De beloning is standaard het konijn; het mannetje op de heuvel kan ook.
- Beloning (kies op de startpagina of bij Instellingen in elk spel; onthouden per toestel):
  - `assets/reward.js`: kiest en bouwt de beloning, plus confetti en de "Hoera!"-banner
  - `assets/hill.js`: mannetje dat de heuvel op klimt
  - `assets/rabbit.js`: konijn naar de finish; juist = wortel opeten, fout = een vosje bijt in zijn staartje
  - Nieuwe beloning: maak een bestand dat `Reward.register('naam', {name, create})` doet met dezelfde functies (`up`, `down`, `win`, `reset`, `setSteps`) en laad het na `reward.js`.

## Hulp

Alle spelletjes staan op één plek: `assets/help.js` (per spel: groep, korte regel, link, kleur, icoon, naam, één zin, stappen, tip voor de ouder; `**woord**` wordt vet).
Daaruit worden gebouwd: de kaartjes op de startpagina, de hulppagina `hulp.html` (eerst alles kort, dan de uitgebreide uitleg) en de uitleg achter het vraagteken (rechtsboven op de startpagina en in elk spel).
Nieuw spel? Voeg één blok toe aan `GAMES`; het verschijnt dan vanzelf op de startpagina en in de hulp. In het spel zelf zet je `data-help="naam"` op de vraagteken-knop. De startpagina toont de algemene uitleg één keer bij het eerste bezoek.

## Delen zonder uploaden (beta)

`assets/share.js`. Een oefening zit helemaal in de link, na de `#` (die stuurt de browser nooit naar de server).
Bij Verbinden gaan alleen de omcirkelde plaatjes mee, verkleind en verzacht tot de link
onder ~60 kB blijft (WhatsApp knipt langere links af). Bij Verbergen gaat de hele foto mee (alleen de foto's
met verstopte stukjes), met de omtrek van elk stukje; past dat niet in een korte link, dan kan het alleen als bestand. Te groot? Dan kun je een `.klimslim`-bestand
delen en dat openen met "Gedeelde oefening openen". De gekozen beloning gaat niet mee.

## Online zetten met GitHub Pages

1. Upload alle bestanden (met de map `assets`) naar een nieuwe repo.
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
3. Na een minuutje: `https://<gebruiker>.github.io/<repo>/`
