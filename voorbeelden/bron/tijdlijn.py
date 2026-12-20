# Demir sheet "Tijdlijn" (Aanwijzen, derde kleuterklas, tijd: demir/doelen.md 5.1): where does this thing go on the time line?
# Landscape A4 at 150 dpi. A ribbon from long ago (left) to now (right) with the same six times as "Wanneer was dat?"
# (wanneer.py: the drawings, the names and how long ago), always visible as the hints. Above and below the times, 10 boxes
# with a small picture (the answers, covered in play), all the same size and on the same paper, so a cover gives nothing away.
# Pictures only, no words in the boxes. Our own drawings.
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/tijdlijn.py voorbeelden/bron   -> tijdlijn.svg and tijdlijn.json (boxes for EXAMPLES)
# Then render with render.js (see sheets.py) to voorbeelden/tijdlijn.jpg and tijdlijn-klein.jpg (width 424, like the world map),
# and copy the boxes (the .json, divided by the page size) into EXAMPLES in assets/bladen.js.
import sys,json
sys.path.insert(0,sys.argv[1])
import demir,wanneer   # wanneer adds its drawings (the things and the times) to demir.D
from demir import O,F,ANT,tile
from wanneer import TIMES

W,H=1754,1240
# the answers per time (index in TIMES), above or below it; one or two per time, 10 in all
THINGS=[('dino-ei',0,'up'),
        ('mammoet',1,'up'),('grotschildering',1,'down'),
        ('mummie',2,'up'),('hieroglief',2,'down'),
        ('zwaard',3,'up'),('kroon',3,'down'),
        ('draaitelefoon',4,'down'),
        ('smartphone',5,'up'),('step',5,'down')]

def tijdlijn(svg,js):
    o=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',f'<rect width="{W}" height="{H}" fill="#fffdf8"/>',
       f'<text x="{W/2}" y="82" text-anchor="middle" {F} font-size="58" font-weight="bold" fill="{O}">De tijdlijn</text>',
       f'<text x="{W/2}" y="128" text-anchor="middle" {F} font-size="30" fill="#5a6b7d">Waar hoort dit?</text>']
    X0,X1=64,W-64;n=len(TIMES);colw=(X1-X0)/n;cx=lambda i:X0+colw*(i+.5)
    tw,th=250,168          # a time: its picture
    bw,bh=238,182          # an answer box: all the same
    UP,TY,RY,DN=158,404,716,790   # top of the upper boxes, the times, the ribbon, top of the lower boxes
    # the ribbon: long ago on the left, now on the right
    o.append(f'<path d="M{X0} {RY} L{X1-34} {RY}" stroke="#e7d3ae" stroke-width="34" stroke-linecap="round"/>')
    o.append(f'<path d="M{X1-48} {RY-40} L{X1} {RY} L{X1-48} {RY+40} Z" fill="#e7d3ae" stroke="#e7d3ae" stroke-width="10" stroke-linejoin="round"/>')
    for i in range(n):o.append(f'<circle cx="{cx(i):.1f}" cy="{RY}" r="11" fill="#b08e5a"/>')
    o.append(f'<text x="{X0+6}" y="{RY+68}" {F} font-size="27" fill="#8a7a66">lang geleden</text>')
    o.append(f'<text x="{X1-6}" y="{RY+68}" text-anchor="end" {F} font-size="27" fill="#8a7a66">nu</text>')
    # dotted lines from each box to its time (drawn first, under the tiles)
    for nm,t,side in THINGS:
        x=cx(t)
        if side=='up':o.append(f'<path d="M{x:.1f} {UP+bh} L{x:.1f} {TY}" stroke="#c9b48f" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>')
        else:o.append(f'<path d="M{x:.1f} {RY} L{x:.1f} {DN}" stroke="#c9b48f" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>')
    # the times on the line: picture, name, how long ago (the hints, never covered)
    for i,(nm,lab,ago,col) in enumerate(TIMES):
        x=cx(i)-tw/2;tile(o,x,TY,tw,th,nm,col,(1,-1,.8,-.8,1,-1)[i])
        y=TY+th+40
        if len(lab)>1:y-=10
        for j,l in enumerate(lab):
            o.append(f'<text x="{cx(i):.1f}" y="{y+j*30:.0f}" text-anchor="middle" {F} font-size="{29 if len(lab)==1 else 25}" font-weight="bold" fill="{O}">{l}</text>')
        o.append(f'<text x="{cx(i):.1f}" y="{y+30*len(lab)+(0 if len(lab)==1 else -2):.0f}" text-anchor="middle" {F} font-size="{20 if len(ago)>20 else 23}" fill="#7a5a3a">{ago}</text>')
    # the answers
    B=[];rots=(-1.4,1.2,-1,1.3,-.8,1.1,-1.2,.9,-1.1,1.4)
    for k,(nm,t,side) in enumerate(THINGS):
        x=cx(t)-bw/2;y=UP if side=='up' else DN
        tile(o,x,y,bw,bh,nm,'#fff7e8',rots[k]);B.append([1,round(x-12,1),y-12,bw+24,bh+24])
    o.append(f'<g transform="translate(110 {H-44}) scale(3)">{ANT}</g>')
    o.append(f'<text x="{W/2}" y="{H-26}" text-anchor="middle" {F} font-size="22" fill="#9aa3ad">Huiswerk Konijn · Demir · tekeningen vrij te gebruiken</text></svg>')
    open(svg,'w').write('\n'.join(o))
    json.dump({'k':'point','w':W,'h':H,'s':B},open(js,'w'))

if __name__=='__main__':
    d=sys.argv[1];tijdlijn(d+'/tijdlijn.svg',d+'/tijdlijn.json')
