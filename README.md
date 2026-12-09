# KlimSlim

Kleine huiswerkspelletjes voor de kinderen, onder de naam KlimSlim. Alles draait in de browser; er wordt niets geüpload en niets van elders geladen (ook de lettertypes staan in `assets/fonts`).

- `letters.html`, `woorden.html`, `rekenen.html`: Letters, Woorden en Rekenen. Draai een kaart, de ouder tikt Juist of Fout. Ze delen `assets/flash.js` en `assets/flash.css`; elk spel onthoudt zijn eigen instellingen.
- `verbind.html`: Verbinden (beta): omcirkel op een foto wat bij elkaar hoort, en kies daarna links een plaatje en rechts (schuifbalk) wat erbij hoort. Of Benoemen: zeg hoe elk omcirkeld ding heet. Met "Raad de vakjes" zoekt de pagina zelf de plaatjes en vakjes op de foto (op het toestel, zonder internet); tik ze aan of teken zelf een cirkel.
- `assets/detect.js`: zoekt plaatjes en vakjes op een foto
- `assets/`: gedeelde stijl en lettertypes
- De beloning is standaard het konijn; het mannetje op de heuvel kan ook.
- Beloning (kies op de startpagina of bij Instellingen in elk spel; onthouden per toestel):
  - `assets/reward.js`: kiest en bouwt de beloning, plus confetti en de "Hoera!"-banner
  - `assets/hill.js`: mannetje dat de heuvel op klimt
  - `assets/rabbit.js`: konijn naar de finish; juist = wortel opeten, fout = een vosje bijt in zijn staartje
  - Nieuwe beloning: maak een bestand dat `Reward.register('naam', {name, create})` doet met dezelfde functies (`up`, `down`, `win`, `reset`, `setSteps`) en laad het na `reward.js`.

## Delen zonder uploaden (beta)

`assets/share.js`. Een oefening zit helemaal in de link, na de `#` (die stuurt de browser nooit naar de server).
Bij Verbinden gaan alleen de omcirkelde plaatjes mee, verkleind en verzacht tot de link
onder ~60 kB blijft (WhatsApp knipt langere links af). Te groot? Dan kun je een `.klimslim`-bestand
delen en dat openen met "Gedeelde oefening openen". De gekozen beloning gaat niet mee.

## Online zetten met GitHub Pages

1. Upload alle bestanden (met de map `assets`) naar een nieuwe repo.
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
3. Na een minuutje: `https://<gebruiker>.github.io/<repo>/`
