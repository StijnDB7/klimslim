/* Weetjes: a fun fact ("Wist je dat?") after a right answer on a ready-made sheet (voorbeelden/, the Demir sheets).
   Only verbind.html loads this file. It is just data, so anyone can add facts here and nothing else has to change.

   window.WEETJES = { <sheet id>: { <number of the box>: ['fact', 'fact', ...] } }

   - <sheet id> is the name in EXAMPLES in verbind.html (the ?voorbeeld= name).
   - <number of the box> counts the boxes of that sheet from 0, in the order of its `s` list in EXAMPLES
     (the same order as the sheet's THINGS or labels in voorbeelden/bron). The name is in a comment next to each number.
     The Wereldkaart has no boxes: its numbers are the places in its map file (the list PL in voorbeelden/bron/kaart.py).
   - Several facts for one box: one is picked at random, preferring one not shown yet this round.
   - A box without facts shows nothing. Own photos and shared exercises never get facts.

   Facts must be true, short and simple (about one short line, read aloud by the parent). Round numbers with "ongeveer".
   Check every fact before you add it. */
(()=>{
// things that come back on more than one sheet (tijdlijn and wanneer)
const F={
  dinoei:['Dinosaurussen kwamen uit een ei.','Vogels stammen af van dinosaurussen.'],
  mammoet:['Mammoeten leefden in de ijstijd en hadden een dikke, harige vacht.'],
  grot:['Holbewoners tekenden dieren op de muur van hun grot.'],
  mummie:['Een mummie is een overleden mens die in doeken is gewikkeld. Zo bleef het lichaam bewaard.','De oude Egyptenaren maakten mummies.'],
  hieroglief:['Hiërogliefen zijn de letters van de oude Egyptenaren: ze schreven met plaatjes.'],
  zwaard:['Ridders vochten met een zwaard en droegen een harnas.'],
  kroon:['Een koning of een koningin draagt een kroon.'],
  draai:['Vroeger draaide je aan een schijf om een nummer te kiezen.'],
  smartphone:['Met een smartphone kun je bellen, foto’s maken en spelletjes spelen.'],
  step:['Op een step sta je met één voet en duw je jezelf vooruit met de andere.'],
  rex:['Een Tyrannosaurus rex had ongeveer zestig scherpe tanden.'],
  tv:['De eerste televisies waren zwart-wit.']
};
window.WEETJES={
  zonnestelsel:{
    0:['In de zon passen meer dan een miljoen aardes.','De zon is een enorme bol van heet gas.'], // Zon
    1:['Mercurius is de kleinste planeet.','Een jaar op Mercurius duurt maar 88 dagen.'], // Mercurius
    2:['Venus is de heetste planeet: ongeveer 460 graden.','Venus draait de andere kant op dan de meeste planeten.'], // Venus
    3:['De aarde is de enige planeet waarvan we weten dat er leven is.','Het grootste deel van de aarde is water.'], // Aarde
    4:['Mars is rood door roest in de grond.','Op Mars is het meestal heel koud: ongeveer min 60 graden.'], // Mars
    5:['In Jupiter passen meer dan duizend aardes.','De rode vlek op Jupiter is een storm, groter dan de aarde.'], // Jupiter
    6:['De ringen van Saturnus zijn van ijs en stenen.'], // Saturnus
    7:['Uranus draait op zijn kant, alsof hij rolt.'], // Uranus
    8:['Op Neptunus waait het harder dan op elke andere planeet.'] // Neptunus
  },
  wereldkaart:{
    0:['Bij de Noordpool is geen land: het is ijs op de zee.'], // Noordpool
    1:['Rond de Zuidpool leven pinguïns.','Aan de Zuidpool ligt een dikke laag ijs op het land.'], // Zuidpool
    2:['In Noord-Amerika ligt de Grand Canyon, een enorme diepe kloof.'], // Noord-Amerika
    3:['In Zuid-Amerika ligt het grootste regenwoud van de wereld.'], // Zuid-Amerika
    4:['Europa is een van de kleinste werelddelen.','Wij wonen in Europa.'], // Europa
    5:['Afrika is het tweede grootste werelddeel.','In Afrika leven leeuwen, olifanten en giraffen.'], // Afrika
    6:['Azië is het grootste werelddeel.','In Azië wonen de meeste mensen.'], // Azië
    7:['In Oceanië leven kangoeroes.'], // Oceanië
    8:['Antarctica is de koudste plek op aarde.','Op Antarctica wonen alleen onderzoekers, en dan nog maar een tijdje.'], // Antarctica
    9:['België is een klein land.','In België maken ze beroemde chocolade en wafels.'], // België
    10:['De Nijl is een van de langste rivieren van de wereld.'], // de Nijl
    11:['De Amazone is de rivier met het meeste water van de wereld.'], // de Amazone
    12:['Mount Everest is de hoogste berg van de wereld.','De top van Mount Everest ligt bijna negen kilometer hoog.'], // Mount Everest
    13:['In China leven reuzenpanda\'s. Ze eten bijna alleen bamboe.','De Chinese Muur is een heel lange muur, duizenden kilometers lang.'], // China
    14:['Japan bestaat uit duizenden eilanden.','In Japan eten veel mensen met stokjes.'], // Japan
    15:['Canada is het op een na grootste land van de wereld.','Op de vlag van Canada staat een rood esdoornblad.'], // Canada
    16:['In India leven tijgers en olifanten.','In India wonen meer mensen dan in elk ander land.'], // India
    17:['In Brazilië ligt het grootste deel van het Amazonewoud.','In Brazilië is voetbal heel populair.'], // Brazilië
    18:['De Verenigde Staten bestaan uit vijftig staten.','In de Verenigde Staten staat het Vrijheidsbeeld.'], // de Verenigde Staten
    19:['Rusland is het grootste land van de wereld.','Rusland ligt in Europa én in Azië.'] // Rusland
  },
  tijdlijn:{
    0:F.dinoei, // dino-ei
    1:F.mammoet, // mammoet
    2:F.grot, // grotschildering
    3:F.mummie, // mummie
    4:F.hieroglief, // hiëroglief
    5:F.zwaard, // zwaard
    6:F.kroon, // kroon
    7:F.draai, // draaitelefoon
    8:F.smartphone, // smartphone
    9:F.step // step
  },
  wanneer:{
    0:F.rex, // tyrannosaurus
    1:F.tv, // tv
    2:F.kroon, // kroon
    3:F.mummie, // mummie
    4:F.smartphone, // smartphone
    5:F.grot, // grotschildering
    6:F.dinoei, // dino-ei
    7:F.zwaard, // zwaard
    8:F.mammoet, // mammoet
    9:F.step, // step
    10:F.hieroglief, // hiëroglief
    11:F.draai // draaitelefoon
  }
};
window.WEETJES.planeten=window.WEETJES.zonnestelsel; // Demir's Planeten: the same sheet and boxes
})();
