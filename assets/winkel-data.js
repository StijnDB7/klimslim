/* The shelf of the Familiewinkel (winkel.html, assets/winkel.js): one line per thing.
     id      a short name, a-z only; never give an old id to another thing (a bought one on the list 'Nog te krijgen' keeps it)
     name    what the shelf says, short
     rondes  the price in rounds: the winkel asks rondes × Wortels.RONDE wortels (10 per round, assets/wortels.js)
     pic     (no longer shown: the shop has no drawings, name and price only; the field stays so stored shelves keep working)
     balls   only for snowballs: how many go into the bag for the fox hunt (they never go on 'Nog te krijgen')
   The same shelf for the whole family. To add a thing or change a price, change one line here. */
(function () {
  const WAREN = [
    { id: 'knuffel', name: 'Knuffel van papa', rondes: 2, pic: 'hart' },
    { id: 'sneeuwballen', name: 'Zak met 10 sneeuwballen', rondes: 4, pic: 'sneeuw', balls: 10 },
    { id: 'boek', name: 'Boek kiezen om te lezen', rondes: 6, pic: 'boek' },
    { id: 'dansje', name: 'Gek dansje van papa', rondes: 8, pic: 'dans' },
    { id: 'koekje', name: 'Koekje', rondes: 10, pic: 'koekje' },
    { id: 'spel', name: 'Samen een gezelschapsspel spelen', rondes: 12, pic: 'spel' },
    { id: 'bedtijd', name: 'Kwartier later naar bed', rondes: 20, pic: 'maan' },
    { id: 'film', name: 'Film kiezen', rondes: 30, pic: 'film' },
    { id: 'frietjes', name: 'Frietjes op vrijdag', rondes: 40, pic: 'friet' },
    { id: 'ijsjes', name: 'IJsjes als ontbijt', rondes: 60, pic: 'ijs' }
  ];
  if (typeof window !== 'undefined') window.WINKEL_WAREN = WAREN;
  if (typeof module !== 'undefined') module.exports = WAREN;
})();
