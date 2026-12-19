# The map of the Wereldkaart game (Aanwijzen on a map: "Waar ligt Japan?"), served as voorbeelden/wereldkaart.svg and read by assets/kaart.js.
# The land comes from the old Wereldkaart sheet (voorbeelden/bron/wereldkaart.svg, drawn by wereldkaart.py from Natural Earth,
# public domain): the Natural Earth files are not kept in the repo, so this script reads the shapes back from that sheet
# (path order = the order of the countries in ne_110m_admin_0_countries) and draws them again in another projection and style.
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/kaart.py voorbeelden/bron/wereldkaart.svg voorbeelden/wereldkaart.svg
# then the small picture for the help (serve the repo on port 8765 first, see sheets.py):
#   node voorbeelden/bron/render.js <path to playwright> voorbeelden/wereldkaart.svg voorbeelden/wereldkaart-klein.jpg 486   (300 high, like the other small pictures)
#
# What a map file for kaart.js holds (so another map, e.g. a later "Landen" game, can be drawn the same way):
#   - a viewBox; every region of a place has the class k-<id> (a country also has its continent's class: "k-azi k-cn")
#   - <metadata id="k-places">: a JSON list of places, in a fixed order (the index is the key of the weetjes in assets/weetjes.js):
#       {id, name, q (the question), at: [x, y] (the spot the line points to), dot: [x, y] (where the dot sits),
#        in: [ids of places that contain it], no: [ids it may not be asked with], ring: r (a ring around a tiny place when it lights up)}
#     Two places are never shown together when one is in the other or they are in each other's "no".
#   - an empty <g id="k-lines"> on top, where kaart.js draws the lines from the dots to their places
# The dots are placed so that two dots that can be shown together are at least GAP apart: 46 px tap areas that do not overlap
# on a map 340 px wide (kaart.js checks it again for the real width, and leaves out a dot that would overlap).
# A dot stays at least 40 units inside the map, so it is seen whole; its tap area may reach a little past the edge.
# The script stops with an error when a dot breaks one of these rules.
import sys,re,json,math
src,out=sys.argv[1],sys.argv[2]

# the old sheet: equirectangular, x = 57 + (lon + 180) * K, y = 232 + (84 - lat) * K
K0=1640/360
LON=lambda x:(x-57)/K0-180
LAT=lambda y:84-(y-232)/K0
# the new map: Miller cylindrical (a world map that is a little taller, so Europe and Asia get more room), 85° N to 80° S
W=1000;KD=W/360
def ym(lat):return math.degrees(1.25*math.log(math.tan(math.pi/4+.4*math.radians(max(-81,min(89,lat))))))
TOP,BOT=85,-80
H=round((ym(TOP)-ym(BOT))*KD)
X=lambda lon:(lon+180)*KD
Y=lambda lat:(ym(TOP)-ym(lat))*KD
P=lambda lon,lat:(round(X(lon),1),round(Y(lat),1))
REFW,TAP=340,46;GAP=TAP*W/REFW   # the map width the layout is made for (about a 390 px phone), the tap area of a dot (CSS px)

svg=open(src).read()
raw=re.findall(r'<path d="([^"]+)"([^/]*)/>',svg)
def pts(d):return [tuple(p.split()) for p in re.findall(r'-?[\d.]+ -?[\d.]+',d)]
def fill(a):m=re.search(r'fill="([^"]+)"',a);return m.group(1) if m else None
CONT={'#f4a259':'nam','#8bc34a':'zam','#a594f0':'eur','#f7d154':'afr','#4fb6a8':'azi','#ec8fc3':'oce','#f4f8fb':'ant'}
# countries, by the index of their paths in the old sheet (checked by hand: bounding box and middle of each path)
COUNTRY={'ca':range(5,35),'us':range(35,45),'ru':range(75,103),'cn':[241,242],'jp':[270,271,272],'in':[192],'br':[117],'be':[225]}
OF={i:c for c,r in COUNTRY.items() for i in r}
land=[]   # (continent, country or None, clip 'eu'/'as'/None, ring of old points)
lakes=[];rivers={'nil':[],'ama':[]}
for i,(d,a) in enumerate(raw):
    f=fill(a)
    if 'stroke="#1b6fd8"' in a:rivers['ama' if i==326 else 'nil'].append(pts(d));continue
    if f=='#a9d8f5':lakes.append(pts(d));continue
    if f not in CONT or i>=329:continue   # the old Belgium overlay and Mount Everest are drawn again below
    clip='eu' if 'url(#eu)' in a else 'as' if 'url(#as)' in a else None
    land.append((CONT[f],OF.get(i),clip,pts(d)))
assert len(land)==301,len(land)

def xy(p):return P(LON(float(p[0])),LAT(float(p[1])))
def thin(r,closed):
    # drop points closer than about half a pixel to the one before (the map is at most about 500 px wide)
    q=[xy(p) for p in r];o=[q[0]]
    for v in q[1:-1]:
        if abs(v[0]-o[-1][0])+abs(v[1]-o[-1][1])>=1.5:o.append(v)
    o.append(q[-1])
    return o if len(o)>=(3 if closed else 2) else q
def pd(q):   # whole units are fine: one is half a pixel or less
    o=[];last=None
    for x,y in q:
        v=(round(x),round(y))
        if v!=last:o.append('%d %d'%v);last=v
    return 'M'+'L'.join(o)
def ring(r):return pd(thin(r,True))+'Z'
def line(r):return pd(thin(r,False))

# coasts and borders: an edge that only one shape has is coast, an edge two shapes share is a border.
# The two halves of Russia (Europe and Asia) are the same shape twice: count it once.
edges={}
for c,k,clip,r in land:
    if clip=='as':continue
    for a,b in zip(r,r[1:]+r[:1]):
        if a==b:continue
        e=(a,b) if a<b else (b,a);edges.setdefault(e,[]).append(k)
for r in lakes:
    for a,b in zip(r,r[1:]+r[:1]):
        e=(a,b) if a<b else (b,a);edges.setdefault(e,[]).append('lake')
def chain(segs):
    # join edges into as few lines as possible
    nxt={}
    for a,b in segs:nxt.setdefault(a,[]).append(b);nxt.setdefault(b,[]).append(a)
    used=set();out=[]
    for a,b in segs:
        if (a,b) in used:continue
        used.add((a,b));used.add((b,a));l=[a,b]
        while True:
            c=[n for n in nxt[l[-1]] if (l[-1],n) not in used]
            if not c:break
            used.add((l[-1],c[0]));used.add((c[0],l[-1]));l.append(c[0])
        out.append(l)
    return out
def far(e):   # an edge on the map's own edge (the date line, the bottom of Antarctica) is no coast
    (x1,y1),(x2,y2)=xy(e[0]),xy(e[1])
    return (abs(x1-x2)<.01 and (x1<.5 or x1>W-.5)) or (y1>H-1 and y2>H-1)
coast=[e for e,ks in edges.items() if len(ks)==1 and not far(e)]
MARK={'ca','us','ru','cn','jp','in','br','be'}
border=[e for e,ks in edges.items() if len(ks)>=2 and 'lake' not in ks and set(ks)&MARK and len(set(ks))>1]
def lines(segs):return ''.join(line(l) for l in chain(segs))

# ---------- the places (index = weetjes key; 0-12 are the boxes of the old sheet, in the same order) ----------
# at and dot in degrees (lon, lat); without dot the dot sits on the place itself (at). Checked with the rules above.
PL=[
 dict(id='np',name='de Noordpool',q='Waar is de Noordpool?',at=(-6,85),dot=(-6,79)),
 dict(id='zp',name='de Zuidpool',q='Waar is de Zuidpool?',at=(0,-80),dot=(0,-73),in_=['ant']),
 dict(id='nam',name='Noord-Amerika',q='Waar ligt Noord-Amerika?',at=(-102,46)),
 dict(id='zam',name='Zuid-Amerika',q='Waar ligt Zuid-Amerika?',at=(-61,-14)),
 dict(id='eur',name='Europa',q='Waar ligt Europa?',at=(26,55)),
 dict(id='afr',name='Afrika',q='Waar ligt Afrika?',at=(20,6)),
 dict(id='azi',name='Azië',q='Waar ligt Azië?',at=(100,48)),
 dict(id='oce',name='Oceanië',q='Waar ligt Oceanië?',at=(134,-25)),
 dict(id='ant',name='Antarctica',q='Waar ligt Antarctica?',at=(60,-73)),
 dict(id='be',name='België',q='Waar ligt België?',at=(4.6,50.6),dot=(-30,53),in_=['eur'],ring=14),
 dict(id='nil',name='de Nijl',q='Waar is de Nijl?',at=(31.5,22),dot=(2,17),in_=['afr']),
 dict(id='ama',name='de Amazone',q='Waar is de Amazone?',at=(-56,-2.6),dot=(-48,10),in_=['zam'],no=['br']),
 dict(id='eve',name='de Mount Everest',q='Waar is de Mount Everest?',at=(86.9,28),dot=(74,47),in_=['azi'],no=['cn']),
 dict(id='cn',name='China',q='Waar ligt China?',at=(106,33),in_=['azi']),
 dict(id='jp',name='Japan',q='Waar ligt Japan?',at=(139,36.5),dot=(160,24),in_=['azi'],ring=30),
 dict(id='ca',name='Canada',q='Waar ligt Canada?',at=(-100,72),in_=['nam']),
 dict(id='in',name='India',q='Waar ligt India?',at=(78.5,20),dot=(72,-5),in_=['azi']),
 dict(id='br',name='Brazilië',q='Waar ligt Brazilië?',at=(-50,-9),in_=['zam'],no=['ama']),
 dict(id='us',name='de Verenigde Staten',q='Waar liggen de Verenigde Staten?',at=(-98,36),in_=['nam']),
 dict(id='ru',name='Rusland',q='Waar ligt Rusland?',at=(112,71),in_=['eur','azi']),
]
for p in PL:
    p['in']=p.pop('in_',[]);p['no']=p.get('no',[])
    p['at']=list(P(*p['at']));p['dot']=list(P(*p['dot'])) if p.get('dot') else list(p['at'])
ok=lambda a,b:not(a['id'] in b['in'] or b['id'] in a['in'] or a['id'] in b['no'] or b['id'] in a['no'])
bad=[]
for i,a in enumerate(PL):
    x,y=a['dot']
    if not(40<=x<=W-40 and 40<=y<=H-40):bad.append(f"{a['id']} dot too close to the edge")
    for b in PL[i+1:]:
        dd=math.dist(a['dot'],b['dot'])
        if ok(a,b) and dd<GAP:bad.append(f"{a['id']}-{b['id']} {dd:.0f} < {GAP:.0f}")
if bad and '--loose' not in sys.argv:sys.exit('dots too close:\n'+'\n'.join(bad))
elif bad:print('\n'.join(bad),file=sys.stderr)

# ---------- drawing ----------
o=[f'<svg xmlns="http://www.w3.org/2000/svg" class="k-map" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
'''<style>
.k-map{--k-sea:light-dark(#bfe6f8,#24466f);--k-wave:light-dark(#d9f1fc,#2f5785);--k-ice:light-dark(#f7fcff,#c4d6ea);--k-coast:light-dark(#4a7a99,#0c1a30);
 --k-nam:light-dark(#f6a85e,#d08a49);--k-zam:light-dark(#9fd067,#7aa94c);--k-eur:light-dark(#c3a5ee,#9d82cc);--k-afr:light-dark(#f8d15a,#cfac42);
 --k-azi:light-dark(#69c6a7,#4fa086);--k-oce:light-dark(#f39bc3,#c97a9f);--k-ant:light-dark(#f8fbfe,#cad8e6);
 --k-dark:light-dark(#5b3a1c,#1b1020);--k-lit:light-dark(#fff07a,#ffe45c);--k-ink:light-dark(#1d2b3a,#0b1424);--k-river:light-dark(#2f7fd6,#8cc8ff)}
.k-map .k-sea{fill:var(--k-sea)}.k-map .k-wave{fill:none;stroke:var(--k-wave);stroke-width:2.2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.k-map .k-ice{fill:var(--k-ice)}
.k-map .c-nam{fill:var(--k-nam)}.k-map .c-zam{fill:var(--k-zam)}.k-map .c-eur{fill:var(--k-eur)}.k-map .c-afr{fill:var(--k-afr)}
.k-map .c-azi{fill:var(--k-azi)}.k-map .c-oce{fill:var(--k-oce)}.k-map .c-ant{fill:var(--k-ant)}
.k-map .k-land path{stroke:currentColor;stroke-width:.8;stroke-linejoin:round;transition:fill .2s}
.k-map .k-land .k-c{fill:color-mix(in srgb,var(--c) 80%,var(--k-dark))}
.k-map .k-land .k-c.k-c2{fill:color-mix(in srgb,var(--c) 90%,#fff)}
.k-map .k-lake{fill:var(--k-sea);pointer-events:none}
.k-map .k-coast{fill:none;stroke:var(--k-coast);stroke-width:1.1;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
.k-map .k-border{fill:none;stroke:color-mix(in srgb,var(--k-coast) 70%,transparent);stroke-width:.9;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
.k-map .k-river{fill:none;stroke:var(--k-river);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
.k-map .k-hit{fill:none;stroke:transparent;stroke-width:26;stroke-linecap:round;pointer-events:stroke}
.k-map .k-band,.k-map .k-zone{fill:transparent}
.k-map .k-art{pointer-events:none}
.k-map .k-land .k-lit,.k-map .k-land .k-lit path,.k-map .k-band.k-lit,.k-map .k-ice.k-lit,.k-map .k-mt.k-lit{fill:var(--k-lit)!important}
.k-map .k-river.k-lit{stroke:var(--k-lit);stroke-width:5}
.k-map .k-mt{fill:light-dark(#9a8a7a,#a99a8a);stroke:var(--k-ink);stroke-width:1.2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
</style>''',
'<defs><clipPath id="k-clip"><rect width="%d" height="%d"/></clipPath><clipPath id="k-eu"><rect width="%.1f" height="%d"/></clipPath><clipPath id="k-as"><rect x="%.1f" width="%.1f" height="%d"/></clipPath></defs>'%(W,H,X(60),H,X(60),W-X(60),H),
'<g clip-path="url(#k-clip)">',f'<rect class="k-sea" width="{W}" height="{H}"/>']
# a few soft waves in the oceans (drawn, not places)
for lon,lat in [(-150,10),(-140,-20),(-35,15),(-25,-30),(75,-30),(-165,45),(160,-50),(-45,-55),(65,-55),(-120,-55)]:
    x,y=P(lon,lat);o.append(f'<path class="k-wave" d="M{x-14:.0f} {y:.0f}q7 -6 14 0t14 0"/>')
# the Noordpool: the sea ice at the top of the map, with a wavy edge
y0=Y(81.5);d=f'M0 0H{W}V{y0:.1f}'
for i in range(40,-1,-1):d+=f'L{i*W/40:.1f} {y0+(5 if i%2 else -1):.1f}'
o.append(f'<path class="k-ice k-np" d="{d}Z"/>')
# the land: one group per continent; the marked countries are a little darker (Canada lighter, next to the Verenigde Staten)
o.append('<g class="k-land">')
for c in ['nam','zam','eur','afr','azi','oce','ant']:
    o.append(f'<g class="c-{c} k-{c}" style="--c:var(--k-{c});color:var(--k-{c})">')
    for cc,k,clip,r in land:
        if cc!=c:continue
        cls=('k-c k-c2 ' if k=='ca' else 'k-c ' if k else '')+(f'k-{k}' if k else '')
        o.append(f'<path{f" class=\"{cls.strip()}\"" if cls.strip() else ""} d="{ring(r)}"'+(f' clip-path="url(#k-{clip})"' if clip else '')+'/>')
    o.append('</g>')
o.append('</g>')
for r in lakes:o.append(f'<path class="k-lake" d="{ring(r)}"/>')
o.append(f'<path class="k-border" d="{lines(border)}"/>')
o.append(f'<path class="k-coast" d="{lines(coast)}"/>')
# the Zuidpool: the far south of Antarctica (also a tap on Antarctica)
y1=Y(-77);d=f'M0 {H}V{y1:.1f}'
for i in range(41):d+=f'L{i*W/40:.1f} {y1+(4 if i%2 else 0):.1f}'
o.append(f'<path class="k-band k-zp k-ant" d="{d}V{H}Z"/>')
# rivers: a line to see, and a wide line that is not seen, for the finger
for k,cl in [('nil','k-nil k-afr'),('ama','k-ama k-zam')]:
    d=''.join(line(r) for r in rivers[k])
    o.append(f'<path class="k-river {cl}" d="{d}"/><path class="k-hit {cl}" d="{d}"/>')
# tiny places get a larger area for the finger that is not seen (they are never shown with the continent around them)
bx,by=P(4.6,50.6);o.append(f'<circle class="k-zone k-be k-eur" cx="{bx}" cy="{by}" r="9"/>')
jx,jy=P(138,37.5);o.append(f'<ellipse class="k-zone k-jp k-azi" cx="{jx}" cy="{jy}" rx="22" ry="30" transform="rotate(35 {jx} {jy})"/>')
# Mount Everest: a small mountain with snow on top
ex,ey=P(86.9,28)
o.append(f'<path class="k-mt k-eve k-azi k-cn" d="M{ex-13:.1f} {ey+9:.1f}L{ex:.1f} {ey-13:.1f}L{ex+13:.1f} {ey+9:.1f}Z"/>'
         f'<path class="k-art" fill="#fff" d="M{ex-5:.1f} {ey-4.5:.1f}L{ex:.1f} {ey-13:.1f}L{ex+5:.1f} {ey-4.5:.1f}L{ex+2:.1f} {ey-6.5:.1f}L{ex:.1f} {ey-3.5:.1f}L{ex-2:.1f} {ey-6.5:.1f}Z"/>')
# a few drawings of our own, in the sea, too small and too flat to look like a button
def at(lon,lat,s,body):x,y=P(lon,lat);return f'<g class="k-art" transform="translate({x:.1f} {y:.1f}) scale({s})">{body}</g>'
WHALE=('<path d="M-22 2C-22 -10 -8 -14 4 -12C14 -10 20 -4 22 2C24 -2 28 -6 32 -5C30 0 28 4 30 9C26 8 23 6 21 4C16 10 6 12 -4 11C-14 10 -22 8 -22 2Z" fill="#4f7fae"/>'
       '<path d="M-20 5C-12 10 6 11 18 5C12 9 -8 11 -20 5Z" fill="#dbe9f5"/><circle cx="-13" cy="-2" r="1.6" fill="#1d2b3a"/>'
       '<path d="M-6 -13C-7 -19 -10 -21 -13 -22M-6 -13C-5 -19 -2 -21 1 -22" fill="none" stroke="#7fc0ee" stroke-width="1.8" stroke-linecap="round"/>')
BOAT=('<path d="M-18 4L18 4L13 12L-13 12Z" fill="#c9733f"/><path d="M0 4V-20" stroke="#5b3a1c" stroke-width="1.8"/><path d="M1.5 -19L15 1L1.5 1Z" fill="#fffdf8"/>'
      '<path d="M-1.5 -16L-12 1L-1.5 1Z" fill="#ffd23f"/>'
      # a panda on board: round white head, black ears and eye patches
      '<circle cx="-9" cy="-1" r="2.6" fill="#1d2b3a"/><circle cx="-3" cy="-1" r="2.6" fill="#1d2b3a"/><circle cx="-6" cy="1.5" r="4.8" fill="#fff" stroke="#1d2b3a" stroke-width=".8"/>'
      '<ellipse cx="-7.8" cy="1.2" rx="1.3" ry="1.6" fill="#1d2b3a"/><ellipse cx="-4.2" cy="1.2" rx="1.3" ry="1.6" fill="#1d2b3a"/><circle cx="-6" cy="3.3" r=".8" fill="#1d2b3a"/>'
      '<path d="M-21 14Q-15 11 -9 14T3 14T15 14T21 13" fill="none" stroke="#fffdf8" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>')
PENGUIN=('<ellipse cx="0" cy="0" rx="6" ry="9" fill="#1d2b3a"/><ellipse cx="0" cy="2" rx="4" ry="6.5" fill="#fff"/><circle cx="0" cy="-8" r="4.5" fill="#1d2b3a"/>'
         '<circle cx="-1.5" cy="-8.5" r="1" fill="#fff"/><circle cx="1.5" cy="-8.5" r="1" fill="#fff"/><path d="M-1.5 -6.5L1.5 -6.5L0 -4.5Z" fill="#f6a024"/>'
         '<path d="M-4 9L-1 9M1 9L4 9" stroke="#f6a024" stroke-width="2" stroke-linecap="round"/>')
o.append(at(-128,-38,1.15,WHALE));o.append(at(-150,31,1.2,BOAT));o.append(at(-120,-74.5,1.1,PENGUIN))
o.append('</g>')
o.append('<g id="k-lines"></g>')
meta=[{k:v for k,v in p.items() if v or k in('dot','at')} for p in PL]
o.append('<metadata id="k-places">'+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+'</metadata>')
o.append('</svg>')
open(out,'w').write('\n'.join(o))
print(f'{out}: {W}x{H}, {len(open(out).read())//1024} kB, gap {GAP:.0f}')
