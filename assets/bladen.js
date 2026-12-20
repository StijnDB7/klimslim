/* Bladen: the example sheets of the photo games (verbind.html), kept apart from the game code.
   No DOM of the page and no game state: verbind.html reads the sheets from here and does the rest.
   - EXAMPLES: every ?voorbeeld= sheet with its boxes and lines (format below)
   - DEMIR: the ids of the Demir sheets (voorbeelden/bron/demir.py), which always play with Demir the ant (the hidden scene in demir.js);
     their "?" shows the sheet's own help (an entry in Help.GAMES with the same id)
   - LANDEN: the flags of the Vlaggen sheet, code to Dutch name
   - flags(pick, names): draws one Vlaggen sheet on a canvas (the flags of pick on the left, their names in the order of names on the right)
     and returns {url, img, boxes: [{c, side, r: {x, y, w, h, kind}}]}, r from 0 to 1 on the sheet; side 0 = flag, 1 = name.
   Loaded by verbind.html only, after kaart.js and before the page's own script. */
(()=>{
/* examples (voorbeelden/): our own sheets, opened with everything already marked so a new visitor sees the game at once.
   Boxes as [type, x, y, w, h], from 0 to 1 on the sheet; made with the sheets (voorbeelden/bron). Nothing is saved unless the parent saves it.
   type: 2 is a word box in Verbinden (for Alle vakjes; p:1 makes it a picture too), else 1. Verbinden has l: the lines, as [index in s, index in s].
   n: "Stappen tot de finish" this sheet opens with (one of N_OK), instead of the number kept on the device; only the parent's own choice is stored. */
const EXAMPLES={
  // two bands of five (voorbeelden/bron/sheets.py): the pictures (0-9: vis beer schoen vos peer, boot lepel boom strik konijn)
  // to their words (10-19: peer vos beer vis schoen, boom strik konijn lepel boot); look-alike words in the same band
  verbind:{k:'connect',n:10,l:[[0,13],[1,12],[2,14],[3,11],[4,10],[5,19],[6,18],[7,15],[8,16],[9,17]],s:[[1,.022,.171,.189,.171],[1,.214,.171,.189,.171],[1,.406,.171,.189,.171],[1,.597,.171,.189,.171],[1,.789,.171,.189,.171],[1,.022,.574,.189,.171],[1,.214,.574,.189,.171],[1,.406,.574,.189,.171],[1,.597,.574,.189,.171],[1,.789,.574,.189,.171],[2,.022,.403,.189,.130],[2,.214,.403,.189,.130],[2,.406,.403,.189,.130],[2,.597,.403,.189,.130],[2,.789,.403,.189,.130],[2,.022,.806,.189,.130],[2,.214,.806,.189,.130],[2,.406,.806,.189,.130],[2,.597,.806,.189,.130],[2,.789,.806,.189,.130]]},
  // muis sneeuwpop slang / trein sleutel huis / spin paraplu slak / eekhoorn wortel schaar
  prentjes:{k:'name',s:[[1,.059,.143,.261,.163],[1,.369,.143,.261,.163],[1,.680,.143,.261,.163],[1,.059,.331,.261,.163],[1,.369,.331,.261,.163],[1,.680,.331,.261,.163],[1,.059,.519,.261,.163],[1,.369,.519,.261,.163],[1,.680,.519,.261,.163],[1,.059,.707,.261,.163],[1,.369,.707,.261,.163],[1,.680,.707,.261,.163]]},
  zonnestelsel:{k:'hide',s:[[1,.131,.346,.142,.04],[1,.28,.217,.215,.04],[1,.558,.305,.142,.04],[1,.76,.438,.142,.04],[1,.494,.501,.142,.04],[1,.178,.648,.176,.04],
    [1,.596,.738,.195,.04],[1,.269,.842,.156,.04],[1,.628,.909,.195,.04]]},
  // Demir (derde kleuterklas): also listed in DEMIR below. p:1 = the times are pictures too
  // l: each thing (0-11) to its time (12 dinosaurussen, 13 holbewoners, 14 Egyptenaren, 15 ridders, 16 opa en oma, 17 nu); every time gets two lines
  wanneer:{k:'connect',p:1,l:[[0,12],[1,16],[2,15],[3,14],[4,17],[5,13],[6,12],[7,15],[8,13],[9,17],[10,14],[11,16]],
    s:[[1,.061,.150,.221,.117],[1,.285,.150,.221,.117],[1,.061,.282,.221,.117],[1,.285,.282,.221,.117],[1,.061,.414,.221,.117],[1,.285,.414,.221,.117],[1,.061,.545,.221,.117],[1,.285,.545,.221,.117],[1,.061,.677,.221,.117],[1,.285,.677,.221,.117],[1,.061,.809,.221,.117],[1,.285,.809,.221,.117],
    [2,.677,.140,.261,.129],[2,.677,.269,.261,.129],[2,.677,.398,.261,.129],[2,.677,.526,.261,.129],[2,.677,.655,.261,.147],[2,.677,.802,.261,.129]]},
  // the Wereldkaart: no photo but a map to point at (map: voorbeelden/wereldkaart.svg, drawn by voorbeelden/bron/kaart.py; startMap).
  // Older links with &m=hide or &m=point open it too.
  wereldkaart:{k:'point',map:'wereldkaart',title:'Wereldkaart'},
  // Aanwijzen (same: boxes of the same time, all interchangeable): the times stay visible on the line, the 10 pictures above and below them (all the same size) are the boxes (voorbeelden/bron/tijdlijn.py)
  tijdlijn:{k:'point',s:[[1,.039,.118,.149,.166],[1,.194,.118,.149,.166],[1,.194,.627,.149,.166],[1,.348,.118,.149,.166],[1,.348,.627,.149,.166],
    [1,.503,.118,.149,.166],[1,.503,.627,.149,.166],[1,.657,.627,.149,.166],[1,.812,.118,.149,.166],[1,.812,.627,.149,.166]],
    same:[[1,2],[3,4],[5,6],[8,9]]}, // the boxes above and below the line at the same time: either one is right
  // Verbinden: flags to their country's name. No fixed sheet: each round draws its own (flags below, flagSheet in verbind.html), N flags of the 38
  vlaggen:{k:'connect',gen:1}};
// Planeten (Demir): the zonnestelsel photo and boxes again, played with Demir; the normal Verbergen example above stays as it is
EXAMPLES.planeten={...EXAMPLES.zonnestelsel,img:'zonnestelsel'};
/* Vlaggen van Europa: a Verbinden sheet drawn on this phone for every round, so the flags stay big: N flags on the left (the next ones of
   the cycle, pickRound in verbind.html), their names on the right in another order. The flags are our own drawings (voorbeelden/vlaggen/<code>.svg,
   made by voorbeelden/bron/vlaggen.py). */
const LANDEN={be:'België',nl:'Nederland',lu:'Luxemburg',fr:'Frankrijk',de:'Duitsland',gb:'Verenigd Koninkrijk',ie:'Ierland',is:'IJsland',
  pt:'Portugal',es:'Spanje',it:'Italië',ch:'Zwitserland',at:'Oostenrijk',dk:'Denemarken',no:'Noorwegen',se:'Zweden',fi:'Finland',
  ee:'Estland',lv:'Letland',lt:'Litouwen',pl:'Polen',cz:'Tsjechië',sk:'Slowakije',hu:'Hongarije',si:'Slovenië',hr:'Kroatië',
  ba:'Bosnië en Herzegovina',rs:'Servië',me:'Montenegro',mk:'Noord-Macedonië',al:'Albanië',gr:'Griekenland',bg:'Bulgarije',
  ro:'Roemenië',md:'Moldavië',ua:'Oekraïne',by:'Wit-Rusland',ru:'Rusland'};
const flagImg={};
const loadImg=src=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=src});
const DEMIR=['wereldkaart','wanneer','tijdlijn','vlaggen','planeten'];
async function flags(pick,names){
  const n=pick.length,W=1000,RH=172,TOP=24,H=TOP+n*RH+20;
  await Promise.all(pick.map(async c=>{flagImg[c]=flagImg[c]||await loadImg('voorbeelden/vlaggen/'+c+'.svg')}));
  try{await document.fonts.load('700 48px Andika')}catch(e){}
  const cv2=document.createElement('canvas');cv2.width=W;cv2.height=H;const g=cv2.getContext('2d');
  g.fillStyle='#fffdf8';g.fillRect(0,0,W,H);
  const BX=[40,580],BW=380,BH=148,sh=[],box=(x,y)=>{g.beginPath();g.roundRect?g.roundRect(x,y,BW,BH,22):g.rect(x,y,BW,BH);g.fillStyle='#fff';g.fill();g.lineWidth=4;g.strokeStyle='#1d2b3a';g.stroke()};
  pick.forEach((c,i)=>{ // a flag on the left
    const y=TOP+i*RH;box(BX[0],y);const f=flagImg[c],k=Math.min(220/f.naturalWidth,116/f.naturalHeight),w=f.naturalWidth*k,h=f.naturalHeight*k;
    g.drawImage(f,BX[0]+(BW-w)/2,y+(BH-h)/2,w,h);sh.push({c,x:BX[0],y,side:0});
  });
  names.forEach((c,i)=>{ // a name on the right, made smaller until it fits
    const y=TOP+i*RH;box(BX[1],y);let fs=50;g.font=`700 ${fs}px Andika, sans-serif`;
    while(fs>24&&g.measureText(LANDEN[c]).width>BW-36){fs-=2;g.font=`700 ${fs}px Andika, sans-serif`}
    g.fillStyle='#1d2b3a';g.textAlign='center';g.textBaseline='middle';
    const words=fs<=30&&LANDEN[c].includes(' ')?LANDEN[c].split(/ (?=[^ ]+$)/):[LANDEN[c]]; // a long name on two lines
    if(words.length>1){fs=40;g.font=`700 ${fs}px Andika, sans-serif`;while(fs>24&&Math.max(...words.map(t=>g.measureText(t).width))>BW-36){fs-=2;g.font=`700 ${fs}px Andika, sans-serif`}}
    words.forEach((t,j)=>g.fillText(t,BX[1]+BW/2,y+BH/2+(j-(words.length-1)/2)*fs*1.1));
    sh.push({c,x:BX[1],y,side:1});
  });
  const url=cv2.toDataURL('image/png'),img=await loadImg(url);
  return {url,img,boxes:sh.map(o=>({c:o.c,side:o.side,r:{x:o.x/W,y:o.y/H,w:BW/W,h:BH/H,kind:o.side?'box':'pic'}}))};
}
window.Bladen={EXAMPLES,DEMIR,LANDEN,flags};
})();
