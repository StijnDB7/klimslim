# Huiswerk Konijn

Kleine huiswerkspelletjes voor de kinderen, onder de naam Huiswerk Konijn (eerst KlimSlim), op **https://huiswerkkonijn.com**. Alles draait in de browser; er wordt niets geüpload en niets van elders geladen (ook de lettertypes staan in `assets/fonts`).

- `letters.html`, `woorden.html`, `rekenen.html`: Letters, Woorden en Rekenen. Draai een kaart, de ouder tikt Juist of Fout (bij Rekenen typt het kind het antwoord met de cijfers en kijkt het spel na). Ze delen `assets/flash.js` en `assets/flash.css`; elk spel onthoudt zijn eigen instellingen. Een spel opent met de instellingen; **Start** toont meteen de eerste kaart.
  - Woorden heeft twee soorten: **Woorden maken** (standaard) en **Eigen woorden** (zelf typen). Bij Woorden maken kies de letters en klanken die je kind kent en hoe lang de woorden mogen zijn (2 tot 5 letters); je krijgt de 40 bekendste echte woorden met alleen die letters. Letters en Woorden maken gebruiken één lettersetje (`klimslim-letterset`): kies je letters in het ene spel, dan veranderen ze ook in het andere. Klanken als aa, oe, ij tellen als één; woorden met ch, ng of nk vallen weg. **alle letters** zet alles aan.
  - Woorden heeft ook **1 minuut lezen**: na 3, 2, 1 zoveel woorden lezen als je kan; Juist telt, Fout slaat over. Het record staat per toestel in `klimslim-woorden-record` en is de finish van de beloning.
  - `assets/woorden-nl.js`: 1484 Nederlandse woorden met de leeftijd waarop kinderen ze leren, uit de leeftijdsnormen van Ghyselinck e.a. (2000, 2003), Moors e.a. (2013) en Brysbaert e.a. (2014), https://osf.io/fq7h3/ (vrij voor onderzoek). Enkele woorden bewust weggelaten.
- **Voor de kleinsten (3–4 jaar)**: kies bovenaan de startpagina de leeftijd (onthouden op het toestel; `?leeftijd=3` opent die weergave meteen). Je krijgt dan vier grote bordjes:
  - Letters (`letters.html?leeftijd=3`): hetzelfde spel met eigen, makkelijke letters, los van de letters van een grotere broer of zus.
  - `kleuren.html`: Kleuren benoemen, gemaakt door Kaj Van der Hallen.
  - `tellen.html`: een getal zeggen, of wortels en konijnen tellen (tot 3, 5 of 10).
  - `telverbind.html`: Tel en verbind, trek een lijn van de dingen naar het juiste getal. Het spel kijkt zelf na.
  - De tekeningen om te tellen staan in `assets/dingen.js` (soms ligt er een drolletje tussen).
- `verbind.html`: Verbinden: duid op een foto de dingen aan en verbind wat bij elkaar hoort met een lijn (een ding mag meer lijnen hebben); je kind tikt op de foto twee dingen aan, en Huiswerk Konijn kijkt zelf na (Toon toont één lijn). Oefeningen van vroeger met groep 1 en 2 spelen nog op de oude manier (twee rijen om te vegen, de ouder tikt Juist of Fout) en kun je bij Cirkels aanpassen omzetten. Of Benoemen: zeg hoe elk omcirkeld ding heet. Of Verbergen: de gekozen stukjes worden afgedekt; Huiswerk Konijn zoomt in op één stukje tegelijk met de foto eromheen ("Hele foto" toont alles), zeg wat eronder zit en tik om te kijken. Of Aanwijzen (`?m=point`, Verbergen omgekeerd): dezelfde vakjes gaan allemaal dicht onder hetzelfde paarse rondje, bovenaan staat wat in één vakje hoort, en je kind tikt waar het hoort; Huiswerk Konijn kijkt zelf na (Toon wijst het aan). Verbergen en Aanwijzen wissel je onder de foto. Aanduiden kan op twee manieren: **Raad** zoekt zelf de plaatjes en vakjes op de foto (op het toestel, zonder internet) en je tikt ze aan; vegen tekent dan nooit per ongeluk. **Tekenen**: trek zelf een cirkel. Een verkeerde cirkel of vakje: tik erop en dan op het rode kruisje. Inzoomen met twee vingers, + / − of het muiswiel; na het kiezen snijd je elke foto bij (sleep de hoekjes rond het werkblad, of later met **Bijsnijden**; aangeduide vakjes schuiven mee); foto's toevoegen kan altijd (Foto's: kiezen uit de galerij; een foto maken in de pagina zelf werkt niet op elke telefoon en is weggehaald).
- `assets/detect.js`: zoekt plaatjes en vakjes op een foto
- `assets/weetjes.js`: de "Wist je dat?"-weetjes van de kant-en-klare bladen (zonnestelsel, wereldkaart, tijdlijn, wanneer). Na een juist antwoord verschijnt een klein kaartje met een weetje; meer weetjes toevoegen kan door alleen dit bestand aan te passen
- `voorbeelden/`: drie eigen voorbeeldbladen (Verbinden, Benoemen, Verbergen) om de fotospelletjes te proberen zonder werkblad: `verbind.html?voorbeeld=<naam>` opent ze met alles al aangeduid. Te vinden onder "Kies foto's" en in de uitleg. De tekeningen zijn vrij te gebruiken; `voorbeelden/bron` bevat de SVG's en het script om ze opnieuw te maken.
- **Demir de mier** (beta): een derde rij bordjes op de startpagina met eigen werkbladen voor de derde kleuterklas (Wanneer was dat?, de Tijdlijn, de Wereldkaart, Planeten en Vlaggen van Europa), gebaseerd op de nieuwe minimumdoelen. Ze openen al aangeduid in Verbinden, Verbergen of Aanwijzen, en de beloning is dan altijd Demir de mier die een piramide bouwt (`assets/demir.js`, een verborgen beloning die je niet kunt kiezen). Brainstorm en doelen: `demir/`; tekeningen: `voorbeelden/bron/demir.py`, `wanneer.py` en `tijdlijn.py`; de wereldkaart (`wereldkaart.py`) is gemaakt met kaartgegevens van Natural Earth (vrij te gebruiken); Planeten is het zonnestelsel-blad opnieuw, met Demir; de vlaggen (`vlaggen.py`) tekenden we zelf, en Vlaggen van Europa tekent elke ronde een nieuw blad met vlaggen en namen.
- `over.html`: een pagina om Huiswerk Konijn aan andere ouders en leerkrachten te tonen, met schermafbeeldingen (`assets/over/`) en een voorbeeldprentje voor links in WhatsApp (`assets/over/delen.jpg`).
- `bewaard.html` en `assets/saves.js`: Bewaard. In Verbinden kun je een oefening **bewaren** met een naam (foto's, cirkels en soort spel, in IndexedDB op het toestel); open ze later met Spelen (`verbind.html?bewaard=<id>`). Letters, Woorden en Rekenen bewaren hun instellingen als oefening via **Bewaren** in het tandwiel (`letters.html?bewaard=<id>` enz.); spelen verandert je eigen instellingen niet. Elke ronde die de finish haalt, komt in de geschiedenis met juist, fout en tijd, ook bij Letters, Woorden en Rekenen. "Ken ik al" bij Benoemen wordt meteen in de bewaarde oefening onthouden.
- `assets/`: gedeelde stijl en lettertypes
- App op het beginscherm: `manifest.json` en de icoontjes in `assets/` (Android: "App installeren", iPhone: Deel → "Zet op beginscherm"). `sw.js` bewaart een kopie van de bestanden op het toestel, zodat Huiswerk Konijn na het eerste bezoek ook zonder internet opent. Met internet krijg je altijd de nieuwste versie. Nieuwe pagina of bestand? Zet het ook in de lijst `FILES` in `sw.js`.
- Onderaan de startpagina staat een link naar de GitHub-repo en een download (ZIP), voor wie Huiswerk Konijn zelf wil gebruiken of aanpassen.
- De beloning is het konijn dat naar de finish huppelt, of (tik op het tafereel op de startpagina) een karategevecht tussen het konijn en de vos. Van 1 december tot 6 januari is er een kerstthema met twee eigen taferelen: elk toestel begint met een sneeuwballengevecht, tikken wisselt naar de kerstrace (de wortelrace in de sneeuw) en terug; het konijn en het karategevecht zijn er dan even niet. De startpagina krijgt sneeuw en een kerstmuts. Die keuze geldt alleen voor de kerstperiode, daarna komen het konijn en karate terug met de oude keuze. Testen: `?thema=kerst` zet het aan, `?thema=uit` zet het af (blijft gelden in dat tabblad).
- Beloning:
  - `assets/reward.js`: kiest en bouwt de beloning, plus confetti en de "Hoera!"-banner
  - `assets/rabbit.js`: konijn naar de finish; juist = wortel opeten, fout = een vosje bijt in zijn staartje (de kerstrace in `snowball.js` gebruikt dezelfde race met een andere tekening)
  - `assets/fight.js`: karategevecht konijn tegen vos (met bandana); juist = het konijn slaat, fout = de vos; aan de finish K.O.
  - `assets/snowball.js`: kerstthema, sneeuwballengevecht konijn (kerstmuts) tegen vos (wollen muts) achter hun sneeuwmuurtjes; juist = het konijn gooit en de muur van de vos brokkelt af, fout = de vos gooit terug; aan de finish rolt een reuzesneeuwbal over de vos en wordt hij een sneeuwman. Hetzelfde bestand heeft de kerstrace (`wortelkerst`): de wortelrace van `rabbit.js` in kerstkleren (kerstmuts, sjaal, wollen muts voor de vos, wortels in sneeuwhoopjes, pootafdrukken, de finish tussen twee kerstbomen met lichtjes die aangaan). De periode staat in `KERST_PERIODE` bovenaan het bestand, voor allebei.
  - Nieuwe beloning: maak een bestand dat `Reward.register('naam', {name, create})` doet met dezelfde functies (`up`, `down`, `win`, `reset`, `setSteps`) en laad het na `reward.js`.

## Hulp

Alle spelletjes staan op één plek: `assets/help.js` (per spel: groep, korte regel, link, kleur, icoon, naam, één zin, stappen, tip voor de ouder; `**woord**` wordt vet).
Daaruit worden gebouwd: de kaartjes op de startpagina, de hulppagina `hulp.html` (eerst alles kort, dan de uitgebreide uitleg) en de uitleg achter het vraagteken (rechtsboven op de startpagina en in elk spel).
Zit de ouder tegenover het kind? De knop met de pijltjes naast het vraagteken (in elk spel met Juist en Fout) zet Juist en Fout bovenaan, omgedraaid voor de ouder; onthouden op het toestel voor alle spelletjes.
Nieuw spel? Voeg één blok toe aan `GAMES`; het verschijnt dan vanzelf op de startpagina en in de hulp. In het spel zelf zet je `data-help="naam"` op de vraagteken-knop. De startpagina toont de algemene uitleg één keer bij het eerste bezoek.

## Delen (beta)

In elk spel maakt **Delen** een korte link naar de oefening (bij Letters, Woorden en Rekenen in de instellingen), om bv. via WhatsApp te sturen. Wie de link opent, kan meteen spelen.
De oefening wordt op de telefoon versleuteld; alleen die versleutelde bytes gaan naar Cloudflare (`worker/index.js`, Workers KV in de EU) en worden na 30 dagen vanzelf gewist.
De sleutel staat in de link na `#` en gaat nooit naar de server: zonder de link kan niemand de oefening openen, ook Cloudflare niet.
Oudere links (met de oefening zelf na `#h=`) openen nog steeds.
Delen is gratis binnen de grenzen van Cloudflare. Daarom zijn er limieten, zodat niemand het voor iedereen kan opgebruiken: per adres 3 keer delen per minuut en 20 per dag, 800 per dag voor iedereen samen, en een oefening mag hoogstens 2,5 MB zijn. Een link die je al eens opende (of zelf deelde), wordt op je toestel onthouden en niet opnieuw gedownload.
Is de dagruimte toch op, dan zegt Huiswerk Konijn dat het morgen weer lukt; spelen gaat gewoon verder.

## Online zetten met Cloudflare

Huiswerk Konijn staat op Cloudflare Workers (statische bestanden, geen build), gekoppeld aan deze GitHub-repo, met het eigen domein **huiswerkkonijn.com** (Settings → Domains & Routes → Custom domain). Het oude adres klimslim.stijndb7.workers.dev stuurt door naar het nieuwe.
Elke push naar `main` zet de nieuwe versie online; het versienummer rechtsonder toont welke versie je ziet.

1. Cloudflare-dashboard → Workers & Pages → Create → koppel de GitHub-repo.
2. Settings → Domains & Routes → zet **workers.dev** aan (en eventueel **Preview URLs** voor een link per branch).
3. Na een minuutje: `https://<project>.<account>.workers.dev/`
