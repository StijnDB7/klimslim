/* All games and their help, in one place: the home page, the help page and every "?" pop-up are built from it.
   To add a game or change its help: edit GAMES below. Each game has
     group  'lezen', 'foto' or 'demir': the section on the home page (5+); 'klein': the view for 3 and 4 year olds; 'experiment': no sign, not in any list, only behind experiment.html
     klein  a link: this game is also in the 3-4 view, opened with this address (optional)
     tag    a short line, the tooltip of its sign on the home page
     href, color, icon   where it opens and how it looks (color: a token from base.css; icon: text or an <svg>)
     name   shown as the title
     intro  one sentence: what is it
     steps  what you do, in order (short sentences)
     tip    for the parent (optional)
     example, exampleMode   an example sheet in voorbeelden/, and the kind to open it as (?m=, optional)
   Write **word** for bold. The same text is used by the "?" pop-up (Help.open('letters'))
   and by the help page: hulp.html holds that text as plain HTML, so it can be read without JavaScript.
   After any change to GAMES: node tests/hulp-lijst.js (writes it into hulp.html again; tests/hulp.test.js fails when it is old). */
window.Help = (() => {
  const GAMES = {
    klimslim: {
      name: 'Hoe werkt Huiswerk Konijn?',
      intro: 'Oefen samen met je kind: je kind leest, rekent of benoemt, en jij zegt of het klopt.',
      steps: [
        'Kies bovenaan de leeftijd: **Tot 4 jaar** of **5 en ouder**. Huiswerk Konijn onthoudt het. Tik dan op een spel.',
        'Je kind antwoordt hardop. Jij tikt **Juist** of **Fout**.',
        'Bij Juist springt het konijn een stap verder, bij Fout gaat het een stapje terug.',
        'Zit je tegenover je kind? Tik op de pijltjes naast het vraagteken: dan staan Juist en Fout bovenaan, rechtop voor jou. Nog eens tikken zet ze terug.',
        'Liever een karategevecht? Tik op de startpagina op het tafereel: dan vecht het konijn tegen de vos. Bij Juist deelt het konijn een klap uit, bij Fout de vos. Tik nog eens om terug te wisselen.',
        'Van 1 december tot 6 januari is het kerst: dan zijn er twee kersttaferelen. Huiswerk Konijn begint met een **sneeuwballengevecht**: bij Juist gooit het konijn een sneeuwbal naar de vos, bij Fout gooit de vos terug. Tik op het tafereel voor de **kerstrace**: het konijn met een kerstmuts huppelt door de sneeuw naar de kerstbomen. Na de kerstperiode komt je oude keuze vanzelf terug.',
        'Aan de finish is het feest! Elke ronde die je uitspeelt, geeft **wortels**: 10 voor een ronde van 5 stappen zonder fouten, meer voor een langere ronde. De helft is voor het uitspelen, dus ook met fouten verdien je er veel.',
        'Bovenaan staat wie er speelt en hoeveel wortels er al zijn. Tik op de startpagina op de naam om te kiezen wie speelt, of tik **Nieuwe speler**. Met het potloodje verander of wis je een naam. Elke speler heeft eigen instellingen in elk spel, zoals de letters of het getal van de week.',
        'Kies daar ook **Samen** (één familiepot: bovenaan staan de wortels van iedereen samen) of **Elk apart** (bovenaan staan de wortels van wie speelt). Wisselen verandert niets aan de wortels zelf.',
        'Met de wortels koop je iets leuks in de **Winkel**: tik bovenaan op de wortels.'
      ],
      tip: 'Namen en wortels blijven op dit toestel en gaan nooit mee met een gedeelde link. Wortels van voor er een naam was, gaan naar de eerste speler. Alles blijft op dit toestel. Alleen als je zelf op **Delen** tikt, gaat die oefening versleuteld online (30 dagen), zodat iemand anders ze met de link kan openen.'
    },
    letters: {
      group: 'lezen', tag: 'Letters en klanken',
      href: 'letters.html', klein: 'letters.html?leeftijd=3', color: 'var(--g1)', icon: 'b d',
      name: 'Letters',
      intro: 'Letters en klanken herkennen.',
      steps: [
        'Kies de letters en tik **Start**. De kaart draait en stopt op een letter of klank.',
        'Je kind zegt de klank.',
        'Tik **Juist** of **Fout**. Daarna draait de kaart vanzelf verder.'
      ],
      tip: 'Bij het tandwiel kies je welke letters en klanken meedoen (tik op een letter om ze aan of uit te zetten, of kies een rijtje zoals b d of ij ei), klein of hoofdletter, en hoeveel stappen tot de finish. Elke letter komt eerst één keer voor hij terugkomt. Dezelfde letters gelden ook voor **Woorden maken**: kies je ze bij het ene spel, dan veranderen ze ook bij het andere (niet bij 3–4 jaar en niet in een uitdaging). Met **Bewaren** onderaan hou je deze oefening bij (je vindt ze terug bij Bewaard, met de scores), met **Delen** stuur je ze naar iemand anders.'
    },
    woorden: {
      group: 'lezen', tag: 'Woorden lezen',
      href: 'woorden.html', color: 'var(--yes)', icon: 'aa',
      name: 'Woorden',
      intro: 'Korte woorden lezen.',
      steps: [
        'Kies de letters en tik **Start**. Er verschijnt een woord.',
        'Je kind leest het woord voor.',
        'Tik **Juist** of **Fout**. Daarna komt het volgende woord.',
        'Zin in een wedstrijdje? Kies **1 minuut lezen**: na 3, 2, 1 lees je zoveel woorden als je kan. Juist telt, Fout slaat over. Haal je je record?'
      ],
      tip: 'Standaard staat **Woorden maken** aan: bij het tandwiel duid je de letters en klanken aan die je kind al kent (of tik **alle letters**) en hoe lang de woorden mogen zijn. Huiswerk Konijn zoekt dan echte woorden met alleen die letters. Een ronde begint met makkelijke woorden (vis, maan) en wordt moeilijker (stap, water). Te moeilijk? Kies kortere woorden. Duw lang op een letter die er zeker in moet (★), bv. de nieuwe letter van deze week. Met meer ★-letters heeft elk woord er minstens één, en een paar woorden hebben ze allemaal. Het zijn dezelfde letters als bij **Letters**: kies ze op één plek. Liever je eigen woorden? Kies **Eigen woorden** en typ ze: één per regel, of met komma\'s ertussen. Bij **1 minuut lezen** tik je Juist bij elk goed gelezen woord en Fout om over te slaan; je record op dit toestel staat bij de instellingen. Met **Bewaren** onderaan hou je deze oefening bij (je vindt ze terug bij Bewaard, met de scores), met **Delen** stuur je ze naar iemand anders.'
    },
    rekenen: {
      group: 'lezen', tag: 'Sommen en tafels',
      href: 'rekenen.html', color: 'var(--pur)', icon: '1+2',
      name: 'Rekenen',
      intro: 'Sommen en tafels.',
      steps: [
        'Kies wat je wil oefenen en tik **Start**. Er verschijnt een som.',
        'Je kind tikt het antwoord met de cijfers onder de kaart.',
        'Huiswerk Konijn kijkt zelf na. Is het fout, dan mag je kind nog eens proberen.'
      ],
      tip: 'Bij het tandwiel kies je +, −, × of ÷. Voor + en − kies je één getal, bv. 7, en wat je oefent: **Splitsen** (een splitsbeen zoals op school: 7 bovenaan, 3 in het ene vakje, je kind tikt wat in het andere komt) of **Tot 7** (gewone sommen tot 7: 2 + 3, 6 − 4). Voor × en ÷ typ je de tafels: 6 geeft 1 × 6 tot 10 × 6, meerdere tafels kan ook (2, 5, 10). Na een tweede fout toont Huiswerk Konijn het juiste antwoord. Met **Bewaren** onderaan hou je deze sommen bij (je vindt ze terug bij Bewaard, met de scores), met **Delen** stuur je ze naar iemand anders.'
    },
    /* how long ago was it: big numbers on a time line that zooms out (hoelanggeleden.html, assets/geleden*.js) */
    hoelanggeleden: {
      group: 'demir', tag: 'Van opa en oma tot de oerknal op een tijdlijn',
      href: 'hoelanggeleden.html', color: 'var(--teal)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 17h17"/><path d="M3.500 14v6M20.500 14v6M16.500 15v4"/><circle cx="11" cy="7" r="4.500"/><path d="M11 4.800V7l1.600 1"/></svg>',
      name: 'Hoe lang geleden?',
      intro: 'De eerste mens op de maan, de piramides, de dino’s: hoe lang geleden was dat? Een tijdlijn laat het zien.',
      steps: [
        'Bekijk samen het prentje en lees wat er staat, bv. **De grote piramide**.',
        'Je kind tikt hoe lang geleden het was: kies uit 3 knoppen. Fout? De knop schudt even, probeer nog eens.',
        'Juist: de tijdlijn begint kort, bij je kind, opa en oma. Past het er niet op, dan komt er een veel langere lijn. De vorige lijn is dan nog een klein stukje bij **nu**.',
        'Tik op de knoppen onder de lijn om terug te gaan naar een kortere lijn, en weer verder. Klaar met kijken? Tik **Verder**.',
        'Eén vraag per ronde is een vergelijking, bv. **De T. rex: dichter bij ons of bij de Stegosaurus?** Eerst raden, dan verschijnt de lijn.'
      ],
      tip: 'Huiswerk Konijn kijkt zelf na: jij hoeft alleen voor te lezen. Raden mag, de lijn legt het uit. Elke lijn klopt: twee keer zo ver is twee keer zo lang geleden. Vraag eens: waar zitten wij? Waar zitten opa en oma? Bij de oerknal kun je zo stap voor stap terug tot bij je kind. Eerst liggen de keuzes ver uit elkaar (telkens 10 keer meer), want het gaat om groot en klein, niet om jaartallen. Na 3 juist op een rij komen ze vanzelf dichter bij elkaar, na een foutje weer verder. De getallen zijn afgerond, en van heel lang geleden weten we het maar ongeveer. Elke speler krijgt eerst alle gebeurtenissen één keer; dat onthoudt Huiswerk Konijn alleen op dit toestel.'
    },
    /* for the youngest (3-4) */
    kleuren: {
      group: 'klein', tag: 'Kleuren benoemen',
      href: 'kleuren.html', color: 'var(--pur)', icon: '<svg viewBox="0 0 24 24" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="8" r="5.5" style="fill:var(--no)"/><circle cx="7.5" cy="15.5" r="5.5" style="fill:var(--g1)"/><circle cx="16.5" cy="15.5" r="5.5" style="fill:var(--yes)"/></svg>',
      name: 'Kleuren',
      intro: 'Kleuren herkennen en benoemen.',
      steps: [
        'Kies de kleuren en tik **Start**. De kaart draait en stopt op een kleur.',
        'Je kind zegt welke kleur het is.',
        'Tik **Juist** of **Fout**. Daarna draait de kaart vanzelf verder.'
      ],
      tip: 'Bij het tandwiel kies je welke kleuren meedoen (tik op een kleur om ze aan of uit te zetten): begin met een paar en voeg er later bij. Met **Bewaren** hou je deze oefening bij, met **Delen** stuur je ze naar iemand anders.'
    },
    tellen: {
      group: 'klein', tag: 'Getallen en tellen',
      href: 'tellen.html', color: 'var(--yes)', icon: '123',
      name: 'Tellen',
      intro: 'Getallen herkennen, en wortels en konijnen tellen.',
      steps: [
        'Kies tot hoeveel je wil tellen en tik **Start**.',
        'Staat er een getal? Je kind zegt welk getal het is. Staan er wortels of konijnen? Je kind telt ze.',
        'Tik **Juist** of **Fout**. Daarna draait de kaart vanzelf verder.'
      ],
      tip: 'Laat je kind elk ding aanwijzen bij het tellen. Begin met tot 3 en ga dan naar 5 en 10. Bij het tandwiel kies je ook wat je oefent: **Getallen** (je kind zegt welk getal het is), **Tellen** (wortels of konijnen tellen) of **Allebei** door elkaar. Heel soms heeft het konijn iets anders achtergelaten om te tellen.'
    },
    telverbind: {
      group: 'klein', tag: 'Hoeveel zijn er? Verbind met het getal',
      href: 'telverbind.html', color: 'var(--g2)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="4.500" cy="7" r="1.600" fill="#fff"/><circle cx="4.500" cy="13" r="1.600" fill="#fff"/><path d="M9 10h5M17.500 8.500q.3-2 2.200-2 2 0 2 1.800 0 1.200-4.200 5.200h4.500"/></svg>',
      name: 'Tel en verbind',
      intro: 'Tellen hoeveel er zijn en een lijn trekken naar het juiste getal.',
      steps: [
        'Kies tot hoeveel je wil tellen en tik **Start**.',
        'Links staan wortels en konijnen, rechts getallen. Je kind telt en trekt met de vinger een lijn naar het juiste getal. Eerst op het ene tikken en dan op het andere kan ook.',
        'Juist: de lijn blijft staan en het konijn springt een stap verder. Fout: allebei schudden even, en je kind probeert nog eens.'
      ],
      tip: 'Huiswerk Konijn kijkt zelf na: jij hoeft niet op Juist of Fout te tikken. Het konijn gaat hier nooit een stap terug. Tel samen hardop en laat je kind elk ding aanwijzen.'
    },
    /* French and English: a parent reads a silly sentence, the child taps who and what, and the scene plays (gekkezinnen.html, assets/gekke*.js) */
    gekkezinnen: {
      group: 'lezen', tag: 'Frans en Engels met een ondeugend konijn',
      href: 'gekkezinnen.html', color: 'var(--pink)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.500h16a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-8L7 21v-4.500H4A1.500 1.500 0 0 1 2.500 15V6A1.500 1.500 0 0 1 4 4.500z"/><path d="M8.500 8.500v.6M15.500 8.500v.6"/><path d="M8 11.700q4 3.600 8 0z" fill="#fff"/></svg>',
      name: 'Gekke zinnen',
      intro: 'Frans of Engels leren met gekke zinnen: jij leest voor, je kind tikt de juiste prentjes, en dan gebeurt het echt.',
      steps: [
        'Kies **Frans** of **Engels** en tik **Start**.',
        'Lees de zin bovenaan luid voor. Eronder staat klein wat hij betekent: dat is alleen voor jou.',
        'Je kind tikt **wie** het doet, en daarna **wat**, **waar** of **wie nog**. Soms kiest je kind ook wat er gebeurt.',
        'Juist: het tafereel speelt. Lees de zin gerust nog eens en tik **Volgende zin**. Fout: het prentje schudt even, probeer nog eens.',
        'Een ronde is 5 zinnen: om de beurt een verhaaltje en een gekke mix.'
      ],
      tip: 'Huiswerk Konijn kijkt zelf na: jij hoeft alleen voor te lezen. Wijs niet mee, maar lees de zin gerust nog eens, traag en met veel theater. De eerste rondes gebruiken weinig woorden, daarna komen er hoogstens 3 per ronde bij: eerst dieren en dingen, dan kleuren, dan getallen. Bij een nieuw woord kent je kind de andere prentjes al. Twijfelt je kind lang, dan wiebelt het juiste prentje even. Woorden komen terug, en een woord dat fout ging sneller. Dat onthoudt Huiswerk Konijn per speler en per taal, alleen op dit toestel. Zit je tegenover je kind? Tik op de pijltjes naast het vraagteken: dan staat de zin rechtop voor jou.'
    },
    /* Ontelbaar (ontelbaar.html): 10 of these make 1 of those, from 1 wortel to een miljard and on to a googol (assets/ontelbaar*.js) */
    ontelbaar: {
      group: 'experiment', tag: 'Van 1 wortel naar een miljard en verder',
      href: 'ontelbaar.html', color: 'var(--g2)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12C9.5 8.5 8 7.5 6.300 7.5a4.5 4.5 0 0 0 0 9C8 16.5 9.5 15.5 12 12s4-4.5 5.700-4.5a4.5 4.5 0 0 1 0 9C16 16.5 14.5 15.5 12 12z"/></svg>',
      name: 'Ontelbaar',
      intro: 'Van 1 wortel naar een miljard wortels, en dan nog veel verder. Tien van deze maken één van die.',
      steps: [
        'Tik op de grote knop: er valt een wortel op de hoop. Lees samen het getal bovenaan, in woorden en in cijfers.',
        '10 wortels worden een **bos**, 10 bossen een **kist**, 10 kisten een **kar**. Zo gaat het door tot een reuzenschip. De knop telt mee: eerst +1, dan +10, dan +100.',
        'Bij elke sprong zie je alles kleiner. Zoek de **gele cirkel**: daar zit het vorige.',
        'Bij duizend, een miljoen en een miljard komt er een vraagje: **Wat is het meest?** Fout? De knop schudt even, probeer nog eens.',
        'Na een miljard komt de knop **ONTELBAAR!** Elke tik zet er een nul bij. Hou de knop vast en het gaat steeds sneller, de ruimte in.',
        'Genoeg? Tik **Klaar**.'
      ],
      tip: 'Een miljard is maar 82 keer tikken, want na elke 10 telt de knop tien keer zo veel. Er is geen klok en geen niveau. De **paarse** wortels op de hoop zijn speelwortels: ze komen niet bij de oranje wortels bovenaan. Die verdient je kind één keer per spel, bij een miljard: 10 zonder fouten in de drie vraagjes, iets minder met fouten. Ontelbaar bereik je nooit: elk getal heeft een naam of een aantal nullen, en er is er altijd nog één meer. Let op met Engelse filmpjes: hun „billion” is ons miljard. Stoppen kan altijd, het spel wacht op dit toestel tot je kind **Klaar** tikt. Elke speler heeft een eigen record: het grootste getal ooit.'
    },
    /* a few flash-card rounds after each other, then a fox hunt with the snowballs they earned (uitdaging.html, assets/uitdaging.js, assets/jacht.js) */
    uitdaging: {
      group: 'lezen', tag: 'Rondes spelen, sneeuwballen verdienen en de vos bekogelen',
      href: 'uitdaging.html', klein: 'uitdaging.html?leeftijd=3', color: 'var(--teal)',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#fff" stroke="#0b6f6b" stroke-width="1.3"><circle cx="7.2" cy="16.6" r="4.6"/><circle cx="16.8" cy="16.6" r="4.6"/><circle cx="12" cy="8.6" r="4.6"/></g><g fill="#d6eefc"><circle cx="5.8" cy="15.2" r="1.4"/><circle cx="15.4" cy="15.2" r="1.4"/><circle cx="10.6" cy="7.2" r="1.4"/></g></svg>',
      name: 'Uitdaging',
      intro: 'Een paar rondes na elkaar. Elk goed antwoord is een sneeuwbal, en op het einde gooit je kind ze naar de vos.',
      steps: [
        'Kies 2 tot 5 rondes: per ronde een spel (Letters, Woorden, Rekenen, Kleuren of Tellen; voor 3–4 jaar Letters, Kleuren en Tellen). Hetzelfde spel twee keer kan ook, bv. met andere letters.',
        'Onder elk spel staat wat die ronde vraagt. Tik **Aanpassen** om de letters, sommen of kleuren van die ronde te kiezen. Dat geldt alleen voor de uitdaging: het spel zelf blijft zoals het was.',
        'Kies hoeveel goede antwoorden een ronde duurt (5, 8 of 10) en tik **Start**. De rondes volgen elkaar vanzelf op.',
        'Elke stap verder is een sneeuwbal in de mand. Een stap terug kost niets, en zonder fouten krijg je er 3 bij (1 bij één of twee foutjes).',
        'Dan de **vossenjacht**: de vos piept achter de muurtjes, de boom, het huisje en de schoorsteen, of rent voorbij. Tik waar je wil gooien. Elke worp kost een sneeuwbal; de laatste is een reuzebal met dubbele punten.',
        'Vos 10 punten, rennende vos 20, de gouden vos 50, 3 keer raak op een rij 10 extra. Het konijn raken telt niet: "Hé!"'
      ],
      tip: 'De laatste uitdaging wordt onthouden: de volgende keer is het één tik op **Start**. Per soort uitdaging (aantal rondes en lengte) is er een record op dit toestel. Per ongeluk weggeklikt? Open Uitdaging opnieuw en tik **Verder spelen**: de klare rondes en hun sneeuwballen blijven. De scores staan bij Bewaard. De **wortels** komen op het einde: elke ronde telt zoals een gewone ronde, plus 2 wortels per ster. De punten van de vossenjacht zijn geen wortels.'
    },
    /* the family shop (winkel.html, assets/winkel.js, the shelf in assets/winkel-data.js): not a game and no sign on home: open it with the wortels at the top of home */
    winkel: {
      tag: 'Koop iets leuks met je wortels',
      href: 'winkel.html', color: 'var(--g2)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5V20h15v-8.5"/><path d="M3.5 4h17l1.5 5a2.6 2.6 0 0 1-5 .8 2.6 2.6 0 0 1-5 0 2.6 2.6 0 0 1-5 0A2.6 2.6 0 0 1 2 9z"/><path d="M10 20v-5h4v5"/></svg>',
      name: 'Winkel',
      intro: 'De familiewinkel: koop met je wortels iets leuks thuis, of sneeuwballen voor de vossenjacht.',
      steps: [
        'Tik op de startpagina bovenaan op de **wortels**.',
        'Kies iets uit de rekken. Is het nog te duur, dan staat erbij hoeveel wortels er nog nodig zijn.',
        'Tik **Kopen**. Wat je thuis krijgt, komt bij **Nog te krijgen**, met de naam van wie het kocht. Gegeven? Tik **Gekregen**.',
        'Per ongeluk gekocht? Tik in die lijst op het pijltje terug: de wortels gaan terug naar wie ze betaalde.',
        'Zelf iets verzinnen? Tik onderaan op **Aanpassen**, dan op **Iets toevoegen**: schrijf wat het is en kies de prijs in wortels. Tik je in die stand op iets van het rek, dan pas je de naam of de prijs aan, of haal je het weg.',
        'Sneeuwballen gaan in je zak. Tik **Op vossenjacht!** en gooi ze naar de vos. Elke worp kost een sneeuwbal; wat je over hebt, blijft in je zak, ook als je halverwege stopt.'
      ],
      tip: 'Eén winkel voor de hele familie, met dezelfde rekken en prijzen voor iedereen. Eigen dingen krijgen geen tekening, maar een cadeautje. Met **Samen** betaalt iedereen uit de familiepot: eerst de wortels van wie koopt, dan van wie er het meest heeft. Met **Elk apart** betaalt wie koopt met de eigen wortels. Wie koopt, kies je door bovenaan op de naam te tikken. Sneeuwballen zijn van wie ze kocht. De vossenjacht van de winkel geeft geen wortels en telt niet voor het record van de Uitdaging. Alles blijft op dit toestel (ook je eigen rek).'
    },
    verbinden: {
      group: 'foto', tag: 'Wat hoort bij elkaar?',
      href: 'verbind.html', color: 'var(--g2)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="7" r="3"/><circle cx="18" cy="17" r="3"/><path d="M8.5 9 Q12 16 15.5 15"/></svg>',
      name: 'Verbinden', example: 'verbind',
      intro: 'Op een werkblad zoeken wat bij elkaar hoort, bv. een plaatje en zijn woord.',
      steps: [
        'Kies een foto van het werkblad in Huiswerk Konijn (maak ze eerst met de camera van je toestel). Sleep de hoekjes rond het werkblad om bij te snijden (of tik **Niet bijsnijden**). Met **Foto\'s** voeg je later nog foto\'s toe.',
        '**1 · Aanduiden**: duid alle plaatjes en woorden aan. Met **Raad** toont Huiswerk Konijn de gevonden vakjes: tik ze aan (of **Alle plaatjes** en **Alle vakjes**). Met **Tekenen** trek je zelf een cirkel. Iets verkeerd? Tik erop en dan op het rode kruisje.',
        '**2 · Verbinden**: tik op twee dingen die bij elkaar horen. Huiswerk Konijn trekt er een lijn tussen. Een lijn weg? Tik op het kruisje in het midden. Eén ding mag meer lijnen hebben (bv. één woord voor twee plaatjes), en dingen zonder lijn mogen ook.',
        'Tik **Start**. Je kind tikt op iets op het werkblad en dan op wat erbij hoort. Juist: de lijn verschijnt. Fout: allebei schudden even, en je kind probeert nog eens.',
        'Een ding wordt groen met een vinkje als al zijn lijnen gevonden zijn. Je bent klaar als alle lijnen er staan. Weet je kind het echt niet? Tik **Toon**: Huiswerk Konijn toont één lijn even.'
      ],
      tip: 'Huiswerk Konijn kijkt zelf na: jij hoeft niet op Juist of Fout te tikken. Een oefening van vroeger (met groep 1 en 2) speelt nog zoals vroeger; bij **Cirkels aanpassen** kun je er lijnen voor tekenen. Kleine dingen? Zoom in met twee vingers of met **+**. Een andere ouder of de school wil dezelfde oefening? Tik **Delen** en stuur de link: wie hem opent, kan meteen spelen.'
    },
    benoemen: {
      group: 'foto', tag: 'Hoe heet dit?',
      href: 'verbind.html?m=name', color: 'var(--pink)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H10l-4 4v-4H4z"/><path d="M8 10h8M8 13h5"/></svg>',
      name: 'Benoemen', example: 'prentjes',
      intro: 'Zeggen hoe iets heet.',
      steps: [
        'Kies een foto van het werkblad in Huiswerk Konijn (maak ze eerst met de camera van je toestel). Sleep de hoekjes rond het werkblad om bij te snijden.',
        'Duid de dingen aan die je kind moet benoemen: tik ze aan met **Raad**, of omcirkel ze met **Tekenen**. Iets verkeerd? Tik erop en dan op het rode kruisje.',
        'Tik **Start**. Eén voor één verschijnt een stukje van de foto. Je kind zegt hoe het heet.',
        'Tik **Juist** of **Fout**. Wat fout was, komt later nog eens terug.'
      ],
      tip: 'Kent je kind iets al goed? Tik **Ken ik al, weglaten**: het doet dan niet meer mee. Met **Gekende terugzetten** haal je het terug. Een andere ouder of de school wil dezelfde oefening? Tik **Delen** en stuur de link: wie hem opent, kan meteen spelen.'
    },
    verbergen: {
      group: 'foto', tag: 'Wat zit eronder?',
      href: 'verbind.html?m=hide', color: 'var(--teal)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9.6 9.6a2.4 2.4 0 1 1 3.3 2.2c-.6.3-.9.8-.9 1.4"/><circle cx="12" cy="16.3" r=".4" fill="#fff"/></svg>',
      name: 'Verbergen', example: 'zonnestelsel',
      intro: 'Raden wat er verstopt zit op het werkblad.',
      steps: [
        'Kies een foto van het werkblad in Huiswerk Konijn (maak ze eerst met de camera van je toestel). Sleep de hoekjes rond het werkblad om bij te snijden.',
        'Duid de stukjes aan die verstopt moeten worden, bv. met **Raad** en dan **Alle vakjes** voor alle woorden (nog eens tikken haalt ze weer weg). Iets verkeerd? Tik erop en dan op het rode kruisje.',
        'Tik **Start**. Huiswerk Konijn zoomt in op een verstopt stukje, telkens een ander (paars, met een vraagteken), met de foto eromheen. Je kind zegt wat eronder zit; tik erop om te kijken als je wilt, dat hoeft niet. Tik nog eens om het weer te verstoppen. Met **Hele foto** zie je het hele werkblad.',
        'Tik **Juist**: het stukje gaat open (als het nog dicht was) en Huiswerk Konijn gaat naar het volgende stukje. **Fout**: het gaat weer dicht en komt op het einde nog eens terug.',
        'Sleep met je vinger om de foto te verschuiven, knijp of tik **+** en **−** om te zoomen. Klopt een vakje niet? Tik **Aanpassen**: sleep om een nieuw vakje te tekenen, of tik op een vakje en dan op het rode kruisje.'
      ],
      tip: 'Leuk om woorden te verstoppen onder de plaatjes: je kind kijkt naar het plaatje en zegt het woord. Dezelfde vakjes kun je ook spelen als **Aanwijzen**: kies het onder de foto. Een andere ouder of de school wil dezelfde oefening? Tik **Delen** en stuur de link: wie hem opent, kan meteen spelen.'
    },
    aanwijzen: {
      group: 'foto', tag: 'Waar hoort dit?',
      href: 'verbind.html?m=point', color: 'var(--g1)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
      name: 'Aanwijzen', example: 'zonnestelsel', exampleMode: 'point',
      intro: 'Een stukje van het werkblad zoeken: waar hoort dit woord of plaatje?',
      steps: [
        'Kies een foto van het werkblad in Huiswerk Konijn (maak ze eerst met de camera van je toestel). Sleep de hoekjes rond het werkblad om bij te snijden.',
        'Duid de vakjes aan, net als bij Verbergen: bv. met **Raad** en dan **Alle vakjes**. Iets verkeerd? Tik erop en dan op het rode kruisje.',
        'Tik **Start**. Alle vakjes gaan dicht, allemaal met hetzelfde paarse rondje. Bovenaan staat wat in één vakje hoort.',
        'Je kind tikt op het vakje waar het hoort. Juist: het gaat open en het volgende komt. Fout: het rondje schudt en je kind probeert nog eens.',
        'Weet je kind het echt niet? Tik **Toon**: Huiswerk Konijn wijst het juiste vakje aan, en dat stukje komt later nog eens terug.'
      ],
      tip: 'Huiswerk Konijn kijkt zelf na: je hoeft niet op Juist of Fout te tikken. Een vakje telt één keer als fout, ook als je kind meer keer mis tikt. Dezelfde vakjes kun je ook spelen als **Verbergen**: kies het onder de foto. Sleep om de foto te verschuiven, knijp of tik **+** en **−** om te zoomen.'
    },
    /* Demir de mier: our own sheets for the derde kleuterklas (demir/doelen.md), already marked; they play with the ant */
    wanneer: {
      group: 'demir', tag: 'Wat hoort bij welke tijd?',
      href: 'verbind.html?voorbeeld=wanneer', color: 'var(--pur)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10M7 20h10"/><path d="M8 4c0 5 8 5.5 8 8s-8 3-8 8M16 4c0 5-8 5.5-8 8s8 3 8 8"/></svg>',
      name: 'Wanneer was dat?', example: 'wanneer',
      intro: 'Wat hoort bij welke tijd: de dinosaurussen, de holbewoners, de Egyptenaren, de ridders, toen opa en oma klein waren, of nu? Bij elke tijd staat hoe lang geleden het was.',
      steps: [
        'Het werkblad is al klaar: het spel begint meteen.',
        'Links staan de dingen, rechts de tijden. Je kind tikt op een ding en dan op de tijd waar het bij hoort.',
        'Huiswerk Konijn zegt zelf of het klopt. Juist: er komt een lijn en Demir de mier legt een steen op haar piramide. Bij elke tijd horen twee dingen.'
      ],
      tip: 'Vraag: wat is het oudst? Wat gebruik jij zelf? Wat had opa of oma vroeger thuis? De dinosaurussen leefden lang voor de eerste mensen: holbewoners hebben nooit een dinosaurus gezien. Krokodillen leefden toen al, en ze bestaan nog altijd. Weet je kind het niet? Tik **Toon**: Huiswerk Konijn toont één lijn even.'
    },
    tijdlijn: {
      group: 'demir', tag: 'Waar hoort dit op de tijdlijn?',
      href: 'verbind.html?voorbeeld=tijdlijn', color: 'var(--teal)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17M17 8.5l3.5 3.5-3.5 3.5"/><circle cx="6" cy="12" r="1.6" fill="#fff"/><circle cx="11" cy="12" r="1.6" fill="#fff"/><path d="M6 5v3M11 16v3"/></svg>',
      name: 'Tijdlijn', example: 'tijdlijn',
      intro: 'Een tijdlijn van de dinosaurussen tot nu. Waar hoort de mummie, de mammoet of de draaitelefoon?',
      steps: [
        'Het werkblad is al klaar: het spel begint meteen.',
        'Bovenaan staat een prentje, bv. een mummie. Je kind zoekt op de tijdlijn bij welke tijd het hoort en tikt op het paarse rondje daar.',
        'Juist: het vakje gaat open en Demir de mier legt een steen op haar piramide. Fout: het rondje schudt, probeer nog eens. Weet je kind het echt niet, tik dan **Toon**.'
      ],
      tip: 'Vraag: wat is het oudst? Wat gebruik jij zelf? Wat had opa of oma vroeger thuis? De tijden en hoe lang geleden blijven altijd zichtbaar; het zijn dezelfde als bij **Wanneer was dat?**.'
    },
    wereldkaart: {
      group: 'demir', tag: 'Waar ligt Japan?',
      href: 'verbind.html?voorbeeld=wereldkaart', color: 'var(--g1)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c-3.2 3-3.2 14 0 17M12 3.5c3.2 3 3.2 14 0 17"/></svg>',
      name: 'Wereldkaart', example: 'wereldkaart',
      intro: 'De echte wereldkaart: zoek de werelddelen, de Noordpool en de Zuidpool, de Nijl, de Amazone, de Mount Everest en landen als België, China, Japan, Canada, India, Brazilië, de Verenigde Staten en Rusland.',
      steps: [
        'De kaart is al klaar: het spel begint meteen.',
        'Bovenaan staat wat je kind zoekt, bv. **Waar ligt Japan?** Lees het samen. Op de kaart staan een paar rondjes; een rondje naast een lijntje hoort bij de plek waar het lijntje naartoe wijst.',
        'Je kind tikt op het juiste rondje, of op de plek zelf. Juist: de plek licht op, de naam verschijnt en Demir de mier legt een steen op haar piramide. Fout: het rondje schudt, probeer nog eens.',
        'Weet je kind het echt niet? Tik **Toon**: Huiswerk Konijn wijst het aan, en die vraag komt later nog eens terug.'
      ],
      tip: 'Huiswerk Konijn kijkt zelf na. Een ronde is 5 vragen (kies onder de piramide 5, 8, 10 of 15); **Nog eens!** vraagt andere plekken. Elk werelddeel heeft zijn eigen kleur; de landen hebben een iets andere tint. Een werelddeel en een land erin vraagt Huiswerk Konijn nooit samen. België is heel klein: volg het lijntje. Heb je thuis een wereldbol? Zoek er dezelfde plekken op.'
    },
    /* Landen (landen.html): the same pointing as the Wereldkaart, in levels; its maps are drawn by voorbeelden/bron/landen.py */
    landen: {
      group: 'demir', tag: 'Waar ligt Spanje?',
      href: 'landen.html', color: 'var(--yes)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
      name: 'Landen',
      intro: 'Landen zoeken op de kaart: eerst de landen waar we vaak op vakantie gaan, dan heel Europa en de wereld.',
      steps: [
        'Kies een **niveau** (1 tot 5) en tik **Start**.',
        'Bovenaan staat welk land je kind zoekt, bv. **Waar ligt Spanje?** Lees het samen. Op de kaart staan een paar rondjes; een rondje aan een lijntje hoort bij het land waar het lijntje naartoe wijst.',
        'Je kind tikt op het juiste rondje, of op het land zelf. Huiswerk Konijn kijkt zelf na. Juist: het land licht op en de naam verschijnt. Fout: het rondje schudt even, probeer nog eens.',
        'Weet je kind het echt niet? Tik **Toon**: Huiswerk Konijn wijst het land aan, en het komt straks nog eens terug.'
      ],
      tip: 'Elk niveau brengt nieuwe landen en neemt de landen van de vorige mee: ongeveer 3 op de 5 vragen gaan over de nieuwe landen, de rest is herhaling. **1**: België, Nederland, Frankrijk, Duitsland, Spanje en Italië (een kaart van West-Europa). **2**: het Verenigd Koninkrijk, Portugal, Oostenrijk, Griekenland, Zwitserland, Turkije en Luxemburg (vanaf hier de kaart van Europa). **3**: Ierland, Denemarken, Noorwegen, Zweden, Finland, IJsland, Polen, Tsjechië en Kroatië. **4**: de andere landen van Europa, zonder de dwergstaten. **5**: de wereld: de landen van de Wereldkaart (België, China, Japan, Canada, India, Brazilië, de Verenigde Staten en Rusland) en Marokko, Egypte, Zuid-Afrika, Mexico, Argentinië en Australië (de herhaling speelt op de kaart van Europa). Het niveau verandert nooit vanzelf: kies zelf een hoger niveau bij het tandwiel. Een ronde is 5 landen (of 8, 10, 15: Stappen tot de finish). Op niveau 1 staan er hoogstens 6 rondjes, daarna 8; landen die heel dicht bij elkaar liggen, komen soms niet samen op de kaart.'
    },
    /* Pi (pi.html): the digits of pi in pairs, an endless path (assets/pi.js, assets/pi-cijfers.js) */
    pi: {
      group: 'demir', tag: 'Hoe ver raak jij?',
      href: 'pi.html', color: 'var(--pur)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5Q5 6 8 6h12"/><path d="M9.5 6Q9.5 14 6.5 18.5"/><path d="M15.5 6v9.5Q15.5 18.5 18.5 18"/></svg>',
      name: 'Pi',
      intro: 'Hoeveel cijfers van pi ken jij? Pi begint met 3,14 en stopt nooit.',
      steps: [
        'Je start bij **3,** en je kind tikt welke twee cijfers er nu komen: kies uit 4 knoppen.',
        'Juist: het konijn springt een steen verder, en op de steen staan de twee cijfers.',
        'Fout: een grappige vos springt uit het water en knabbelt aan het konijn (au!). Je ziet de volgende 3 stukjes van pi. Zeg ze samen hardop en tik **Verder**. Ze gaan weer weg, het konijn gaat 3 stenen terug, en je speelt gewoon door.',
        'Weet je het niet? Tik **Hint**: het goede antwoord licht op. Het konijn springt gewoon verder, maar die steen krijgt een lampje en telt nog niet mee. Kom je er later zonder hint langs, dan telt hij wel.',
        'De **vlag** staat op de verste steen waar deze speler ooit was. Raak je erover?',
        'Genoeg gespeeld? Tik **Klaar**: dan zie je hoeveel cijfers je kent.'
      ],
      tip: 'Er is geen klok en geen finish. De eerste keer is het gokken: door elke fout leer je de volgende 3 stukjes, en door de stap terug oefen je ze meteen. Een hint mag zo vaak je wil, maar alleen stenen zonder hint tellen mee voor het aantal cijfers, het record en de wortels. **Klaar** geeft wortels vanaf 5 stenen: 5 stenen zonder fouten geven er 10, 15 stenen 20, en vanaf 35 stenen 30 (het meeste). Met **Terug** krijg je geen wortels, maar het record blijft. Elke speler heeft een eigen record, alleen op dit toestel. Huiswerk Konijn kent 1000 cijfers.'
    },
    /* Planeten (planeten.html): the pointing of Landen in three pictures of space, drawn by voorbeelden/bron/planeten.py */
    planeten: {
      group: 'demir', tag: 'Waar is Saturnus?',
      href: 'planeten.html', color: 'var(--pink)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M3 15c0-3 4-4.500 9-4.500s9 1.500 9 4.500c0 1.800-3 3-6.500 3.300"/></svg>',
      name: 'Planeten',
      intro: 'Zoek de planeten in de ruimte, en later ook satellieten, het ISS en de Marsrover.',
      steps: [
        'Het spel begint meteen, de eerste keer op niveau 1. Een ander **niveau** (1 tot 4) kies je bij het tandwiel.',
        'Bovenaan staat wat je kind zoekt, bv. **Waar is Saturnus?** Lees het samen.',
        'Je kind tikt erop in de tekening. Wat een witte cirkel heeft, kun je kiezen; bij de planetoïdengordel is dat een rondje. Huiswerk Konijn kijkt zelf na. Juist: het licht op, de naam verschijnt en Demir de mier legt een steen op haar piramide. Fout: het schudt even, probeer nog eens.',
        'Weet je kind het echt niet? Tik **Toon**: Huiswerk Konijn wijst het aan, en het komt straks nog eens terug.'
      ],
      tip: 'Elk niveau brengt nieuwe dingen en herhaalt die van de vorige: ongeveer 3 op de 5 vragen gaan over de nieuwe. **1**: de Zon, de Aarde, de Maan, Mars, Jupiter en Saturnus. **2**: Mercurius, Venus, Uranus en Neptunus. **3**, rond de aarde: het ISS, een Starlink-satelliet (van SpaceX), de Hubble-telescoop, een gps-satelliet en een weersatelliet. **4**, de verre ruimte: de James Webb-telescoop, de Marsrover, Voyager 1, Pluto, een komeet en de planetoïdengordel. De volgorde in de tekeningen klopt, maar de afstanden en de groottes niet: in het echt is alles veel verder uit elkaar. Het niveau verandert nooit vanzelf. Een ronde is 5 vragen (of 8, 10, 15: Stappen tot de finish).'
    },
    vlaggen: {
      group: 'demir', tag: 'Welke vlag hoort bij welk land?',
      href: 'verbind.html?voorbeeld=vlaggen', color: 'var(--no)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4.5c4-2 7 2 14 0v9c-7 2-10-2-14 0"/></svg>',
      name: 'Vlaggen van Europa', example: 'vlaggen',
      intro: 'De vlaggen van 38 landen van Europa. Links staan de vlaggen, rechts de namen van de landen.',
      steps: [
        'Het werkblad is al klaar: het spel begint meteen.',
        'Lees de namen samen. Je kind tikt op een vlag en dan op de naam van het land.',
        'Huiswerk Konijn zegt zelf of het klopt. Juist: er komt een lijn en Demir de mier legt een steen op haar piramide. Weet je kind het echt niet, tik dan **Toon**.',
        'Een ronde is 5 vlaggen (kies onder de piramide 5, 8, 10 of 15). **Nog eens!** geeft andere vlaggen, tot ze allemaal aan de beurt waren.'
      ],
      tip: 'Begin bij België en de buren: Nederland, Frankrijk, Duitsland, Luxemburg. Welke kleuren zie je? Ken je de vlag van een land waar je op vakantie was? Sommige vlaggen lijken op elkaar (Nederland en Luxemburg, Ierland en Italië): kijk goed naar de kleuren.'
    }
  };

  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const rich = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const body = g => `<p class="hIntro">${rich(g.intro)}</p>
    <ol class="hSteps">${g.steps.map(s => `<li><span>${rich(s)}</span></li>`).join('')}</ol>
    ${g.example ? `<a class="hEx" href="verbind?voorbeeld=${g.example}${g.exampleMode ? '&amp;m=' + g.exampleMode : ''}"><img src="voorbeelden/${g.example}-klein.jpg" alt="" loading="lazy" width="66" height="93"><span><b>Probeer dit voorbeeld</b>Een werkblad om te testen, alles is al aangeduid.</span></a>` : ''}
    ${g.tip ? `<p class="hTip"><b>Tip voor de ouder</b>${rich(g.tip)}</p>` : ''}`;

  /* The pop-up never leaves the page: a game page may hold work that only lives in memory
     (photos and circles in Verbinden, a round half done), so "all games" is a list inside the sheet. */
  let sheet = null, back = null;
  const $s = sel => sheet.querySelector(sel);
  function build() {
    sheet = document.createElement('div');
    sheet.className = 'sheet'; sheet.id = 'helpSheet';
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'helpTitle');
    sheet.innerHTML = `<div class="panel help"><button class="hBack" data-all hidden>‹ Alle spelletjes</button>
      <h2 id="helpTitle" tabindex="-1"></h2><div id="helpBody"></div>
      <button class="done" data-close>Ik snap het</button>
      <button class="hAll" data-all>Alle spelletjes uitgelegd</button></div>`;
    sheet.addEventListener('click', e => {
      if (e.target === sheet || e.target.closest('[data-close]')) close();
      else if (e.target.closest('[data-all]')) list();
      else { const b = e.target.closest('[data-game]'); if (b) show(b.dataset.game, true) }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) close() });
    document.body.appendChild(sheet);
  }
  /* fromList: opened from the list, so offer a way back to it */
  function show(id, fromList) {
    const g = GAMES[id] || GAMES.klimslim;
    $s('#helpTitle').textContent = g.name;
    $s('#helpBody').innerHTML = body(g);
    $s('.hBack').hidden = !fromList; $s('.hAll').hidden = fromList;
    $s('.panel').scrollTop = 0;
    (fromList ? $s('#helpTitle') : $s('[data-close]')).focus();
  }
  function list() {
    $s('#helpTitle').textContent = 'Alle spelletjes';
    $s('#helpBody').innerHTML = `<div class="hList">${Object.entries(GAMES).filter(([, g]) => g.group !== 'experiment').map(([id, g]) =>
      `<button class="hRow" data-game="${id}"><span class="ic" style="background:${g.color || 'var(--g1)'}">${g.icon || '?'}</span>
        <span class="t"><b>${esc(g.name)}</b><span>${rich(g.intro)}</span></span></button>`).join('')}</div>`;
    $s('.hBack').hidden = true; $s('.hAll').hidden = true;
    $s('.panel').scrollTop = 0;
    $s('#helpTitle').focus();
  }
  function open(id) {
    if (!sheet) build();
    if (!sheet.classList.contains('on')) back = document.activeElement;
    sheet.classList.add('on');
    show(id, false);
  }
  function close() { sheet.classList.remove('on'); if (back && back.focus) back.focus() }
  /* the home page: one wooden sign per game in a group (its help is behind the "?" inside the game) */
  function tiles(el, group) {
    const small = group === 'klein';
    el.innerHTML = Object.entries(GAMES).filter(([, g]) => g.group === group || (small && g.klein)).map(([id, g]) =>
      `<a class="sign" href="${small && g.klein || g.href}" title="${esc(g.tag)}"><span class="board"><span class="ic" style="background:${g.color}">${g.icon}</span><b>${esc(g.name)}</b></span><span class="post"></span></a>`).join('');
  }
  /* the help page, part 1: every game in one line, with a button to play it. Both parts give the HTML; tests/hulp-lijst.js writes it into hulp.html */
  function overview() {
    return Object.entries(GAMES).filter(([, g]) => g.href && g.group !== 'experiment').map(([id, g]) =>
      `<div class="card ovRow"><span class="ovIc" style="background:${g.color}">${g.icon}</span>
        <span class="ovTxt"><b>${esc(g.name)}</b><span>${rich(g.intro)}</span><a href="#${id}">Hoe werkt het?</a></span>
        <a class="ovGo" href="${g.href.replace(/\.html(?=$|\?)/, '')}">Spelen</a></div>`).join('');
  }
  /* the help page: every game, in the order above */
  function page() {
    return Object.entries(GAMES).filter(([, g]) => g.group !== 'experiment').map(([id, g]) =>
      `<section class="card hCard" id="${id}"><h2>${esc(g.name)}</h2>${body(g)}</section>`).join('');
  }
  /* any element with data-help="id" opens that help */
  document.addEventListener('click', e => { const b = e.target.closest('[data-help]'); if (b) { e.preventDefault(); open(b.dataset.help) } });
  /* The top bar of every page but home, built here so it is the same everywhere (one place to add something next to the "?").
     A page writes only its own part: <div class="bar" data-q="letters" data-end="gear"><h1>Letters</h1></div>.
     What is inside stays (the title); around it come the back link (Terug, to home),
     the parent's turn button (#across, on a page with Juist and Fout), the player and their wortels (.wb, from assets/spelers.js), the "?" (#helpBtn, data-q: an id in GAMES; no "?" without it; not data-help, which makes the whole element open the help)
     and at the end the settings button #gear (data-end="gear"), nothing (data-end="none") or, by default, a space as wide as
     a button, so the title stays in the middle.
     The settings screen (.sheet.full) has its own bar: <div class="sTop" data-q="letters"><div class="sCol"><h2 id="st" ...>
     gets the "?" and the close button #sClose from top() (by itself for one in the page, flash.js calls Help.top for the one it builds). */
  const ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    turn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4"/></svg>'
  };
  const q = id => `<button class="icon q" data-help="${esc(id)}" aria-label="Uitleg">?</button>`;
  const built = new WeakSet();
  function bar(el) {
    if (built.has(el)) return; built.add(el);
    el.insertAdjacentHTML('afterbegin', `<a class="icon" href="./" aria-label="Terug">${ICON.back}</a>`);
    if (el.dataset.q) { el.insertAdjacentHTML('beforeend', q(el.dataset.q)); el.lastElementChild.id = 'helpBtn' }
    const end = el.dataset.end;
    if (end === 'gear') el.insertAdjacentHTML('beforeend', `<button class="icon" id="gear" aria-label="Instellingen">${ICON.gear}</button>`);
    else if (end !== 'none') el.insertAdjacentHTML('beforeend', '<span class="end"></span>');
    const help = el.querySelector('.q');
    /* who plays and their wortels, right next to the "?" (assets/spelers.js; only on a page that loads it, and here it only shows) */
    const wb = help && window.Spelers ? Spelers.badge({ pick: 'pick' in el.dataset }) : null; // data-pick (the winkel): the name opens the list
    if (wb) help.before(wb);
    if (help && document.getElementById('yes') && !document.getElementById('across')) (wb || help).before(across());
    else if (help && 'turn' in el.dataset) (wb || help).before(across(el.dataset.turn));
  }
  function top(el) {
    if (built.has(el)) return; built.add(el);
    (el.querySelector('.sCol') || el).insertAdjacentHTML('beforeend', q(el.dataset.q || 'klimslim') + `<button class="icon" id="sClose" aria-label="Sluiten">${ICON.close}</button>`);
    /* small under the title: whose settings these are (assets/instel.js); nobody added yet: nothing */
    const p = window.Instel && Instel.player(), h = p && el.querySelector('h2');
    if (h) { const s = document.createElement('small'); s.id = 'sWie'; s.textContent = `Instellingen van ${p.name}`; h.append(' ', s) }
  }
  /* whose(false): hide that line, for a shared or saved exercise (those settings are nobody's own) */
  function whose(on) { const s = document.getElementById('sWie'); if (s) s.hidden = !on }
  /* Ouder aan de overkant: on a page with Juist and Fout (#yes), a button left of "?" moves them to the top edge, turned 180°,
     for a parent sitting across the table; the card and the scene keep facing the child (CSS: .across in base.css).
     One choice for every game on this device ('klimslim-overkant'); a page hides #across where its game checks itself.
     A page without Juist and Fout but with something else for the parent (the sentence of Gekke zinnen) asks for the same button with
     data-turn="<what it turns, for the label>" on its bar, and turns that part itself with .across in its own CSS. */
  function across(what = 'Juist en Fout omdraaien') {
    const b = document.createElement('button'), KEY = 'klimslim-overkant';
    let on = false; try { on = localStorage.getItem(KEY) === '1' } catch (x) {}
    const set = () => { document.documentElement.classList.toggle('across', on); b.setAttribute('aria-pressed', on) };
    b.className = 'icon'; b.id = 'across'; b.setAttribute('aria-label', 'Ouder aan de overkant: ' + what);
    b.innerHTML = ICON.turn;
    b.addEventListener('click', () => { on = !on; set(); try { localStorage.setItem(KEY, on ? '1' : '0') } catch (x) {} });
    set(); return b;
  }
  document.querySelectorAll('.bar').forEach(bar);
  document.querySelectorAll('.sTop[data-q]').forEach(top);
  /* "Terug" (href="./"): when we came from home, go back in history instead of loading home again,
     so the browser shows the page it kept (no reload, no flash, the scene where it was). */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="./"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    let ref; try { ref = new URL(document.referrer) } catch (x) { return }
    const home = new URL('./', location.href);
    if (ref.origin !== home.origin || ref.pathname !== home.pathname || history.length < 2) return;
    e.preventDefault(); history.back();
  });
  /* The full-screen settings (.sheet.full): one helper for every page that has one (flash.js, telverbind.html, landen.html).
     const S = Help.sheet($('sheet'), {hist, cancel, onClose}) gives {open, close, isOpen, setUrl}.
     open(): shows it, scrolls it to the top, adds a history step ({ksSheet:1}) and focuses the title #st, not Start (no focus ring after a touch).
     close(): hides it, takes the history step away and focuses #gear. The X (#sClose), Escape and the Android back button (popstate) all call close(),
     and none of them changes any setting. The page binds #gear to its own open function. Options (all optional):
       hist()    false = no history step (a challenge round's options page: its back goes to the challenge)
       cancel()  returns true when it handled the close itself (then nothing else happens)
       onClose() runs after the screen is hidden
     setUrl(u): a new address goes on the game's own step, after the settings' step is gone (else straight away). */
  /* Back to a game the browser kept (bfcache) while somebody else was chosen on home: open it again, with that player's settings */
  function settingsSheet(el, o = {}) {
    addEventListener('pageshow', e => { if (e.persisted && window.Instel && Instel.fresh()) location.reload() });
    let up = false, pop = false, url = null;
    if (history.state && history.state.ksSheet) history.replaceState(null, ''); // reloaded with the settings open
    const isOpen = () => el.classList.contains('on');
    function open() {
      el.classList.add('on');
      const b = el.querySelector('.sBody'); if (b) b.scrollTop = 0;
      if (!up && (!o.hist || o.hist())) { try { history.pushState({ ksSheet: 1 }, ''); up = true } catch (x) {} }
      const t = el.querySelector('#st'); if (t) t.focus({ preventScroll: true });
    }
    function close() {
      if (o.cancel && o.cancel()) return;
      el.classList.remove('on');
      if (up) { up = false; pop = true; history.back() }
      const g = document.getElementById('gear'); if (g) g.focus({ preventScroll: true });
      if (o.onClose) o.onClose();
    }
    el.addEventListener('click', e => { if (e.target.closest('#sClose')) close() });
    addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) close() });
    addEventListener('popstate', () => {
      if (pop) { pop = false; if (url != null) { history.replaceState(null, '', url); url = null } return }
      if (up) { up = false; if (isOpen()) close() }
    });
    const setUrl = u => { if (up || pop) url = u; else history.replaceState(null, '', u) };
    return { open, close, isOpen, setUrl };
  }
  return { open, page, overview, tiles, bar, top, whose, sheet: settingsSheet, GAMES };
})();
